/** Host half of spark-viewer-to-dsh: fetch, decode, cache, and publish spark reports. */
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, extname, isAbsolute, resolve as resolvePath } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { parseSparkPayload, SparkPayloadError, summarizeSparkReport } from './spark.js'

export const inject = ['tools', 'webServer']

const PACKAGE = 'spark-viewer-to-dsh'
const ROUTE_PREFIX = '/spark-viewer'
const DEFAULT_HOST = 'spark.lucko.me'
const DEFAULT_BYTEBIN = 'https://spark-usercontent.lucko.me'
const DEFAULT_MAX_REPORT_BYTES = 64 * 1024 * 1024
const DEFAULT_CACHE_BYTES = 96 * 1024 * 1024
const MAX_CACHED_REPORTS = 8
const DEFAULT_TIMEOUT_MS = 30_000
const PENDING_EVENT_TTL_MS = 10 * 60 * 1000
const SPARK_CODE = /^[A-Za-z0-9_-]{4,64}$/
const SESSION_ID = /^[A-Za-z0-9._:-]{1,200}$/
const SPARK_MEDIA_TYPES = [
  'application/x-spark-sampler',
  'application/x-spark-heap',
  'application/x-spark-health',
]
const LOCAL_REPORT_MEDIA_TYPES = {
  '.sparkprofile': 'application/x-spark-sampler',
  '.sparkheap': 'application/x-spark-heap',
  '.sparkhealth': 'application/x-spark-health',
}
const SKILL_PATH = fileURLToPath(new URL('./skills/spark-report-viewer/SKILL.md', import.meta.url))
const SKILL_DIR = fileURLToPath(new URL('./skills/spark-report-viewer/', import.meta.url))

class SparkViewerError extends Error {
  constructor(code, message, options = {}) {
    super(message)
    this.name = 'SparkViewerError'
    this.code = code
    this.retryable = options.retryable === true
  }
}

/**
 * Read the packaged skill's minimal frontmatter without adding a YAML dependency.
 * The file remains a normal SKILL.md, so it can also be copied into a local skill root.
 */
function parseSkillDocument(raw, path) {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw)
  if (frontmatter === null) {
    throw new SparkViewerError('SKILL_INVALID', `spark viewer skill is missing frontmatter: ${path}`)
  }
  const fields = {}
  for (const line of frontmatter[1].split(/\r?\n/)) {
    const separator = line.indexOf(':')
    if (separator <= 0) continue
    const key = line.slice(0, separator).trim()
    let value = line.slice(separator + 1).trim()
    if (value.startsWith('"') && value.endsWith('"')) {
      try { value = JSON.parse(value) } catch {}
    } else if (value.startsWith("'") && value.endsWith("'")) {
      value = value.slice(1, -1).replace(/''/g, "'")
    }
    if (key !== '') fields[key] = value
  }
  const name = typeof fields.name === 'string' ? fields.name.trim() : ''
  const description = typeof fields.description === 'string' ? fields.description.trim() : ''
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || description === '') {
    throw new SparkViewerError('SKILL_INVALID', `spark viewer skill has no valid name or description: ${path}`)
  }
  const content = raw.slice(frontmatter[0].length).trim()
  if (content === '') {
    throw new SparkViewerError('SKILL_INVALID', `spark viewer skill is empty: ${path}`)
  }
  const whenToUse = typeof fields.whenToUse === 'string' && fields.whenToUse.trim() !== ''
    ? fields.whenToUse.trim()
    : undefined
  return { name, description, whenToUse, content }
}

function normalizeBase(value, fallback) {
  const text = typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
  let url
  try {
    url = new URL(text)
  } catch {
    throw new SparkViewerError('BAD_CONFIG', `invalid URL in spark viewer config: ${text}`)
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new SparkViewerError('BAD_CONFIG', 'spark viewer URLs must use http or https')
  }
  return url.href.replace(/\/+$/, '')
}

function normalizeHost(value, fallback) {
  const text = typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
  let url
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`)
  } catch {
    throw new SparkViewerError('BAD_CONFIG', `invalid spark host in spark viewer config: ${text}`)
  }
  if (url.hostname === '') {
    throw new SparkViewerError('BAD_CONFIG', `invalid spark host in spark viewer config: ${text}`)
  }
  return url.hostname.toLowerCase()
}

/**
 * Extract a report code from a spark page link. Only the configured Spark host
 * is accepted so a model-supplied URL cannot make the Host fetch arbitrary targets.
 */
function extractSparkLink(input, config) {
  const raw = String(input ?? '').trim()
  if (raw === '') throw new SparkViewerError('INVALID_URL', 'Provide a spark report link, for example https://spark.lucko.me/lkGF2fRkGj.')
  if (raw.length > 2048) throw new SparkViewerError('INVALID_URL', 'That spark report link is too long.')
  if (SPARK_CODE.test(raw)) {
    return { code: raw, pageUrl: `https://${config.sparkHost}/${raw}` }
  }
  let url
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`)
  } catch {
    throw new SparkViewerError('INVALID_URL', 'That is not a valid spark report link.')
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new SparkViewerError('INVALID_URL', 'Spark report links must use http or https.')
  }
  if (url.username !== '' || url.password !== '') {
    throw new SparkViewerError('INVALID_URL', 'Spark report links must not contain credentials.')
  }
  const host = url.hostname.toLowerCase()
  const pageHosts = new Set([config.sparkHost.toLowerCase(), `www.${config.sparkHost.toLowerCase()}`])
  const bytebinHosts = new Set([config.bytebinUrlHost.toLowerCase()])
  if (!pageHosts.has(host) && !bytebinHosts.has(host)) {
    throw new SparkViewerError('UNSUPPORTED_HOST', `Only ${config.sparkHost} spark links are supported (or this plugin's configured bytebin host).`)
  }
  const segments = url.pathname.split('/').filter(Boolean)
  if (segments.length !== 1) {
    throw new SparkViewerError('INVALID_URL', `Expected a single report code in the link, not "${url.pathname}".`)
  }
  let code
  try {
    code = decodeURIComponent(segments[0])
  } catch {
    throw new SparkViewerError('INVALID_URL', 'The report code in that link is not valid.')
  }
  if (!SPARK_CODE.test(code)) {
    throw new SparkViewerError('INVALID_URL', 'The report code in that link is not valid.')
  }
  return { code, pageUrl: `https://${config.sparkHost}/${encodeURIComponent(code)}` }
}

/**
 * Return a local report target when the input names a local report path.
 * The extension selects the payload type; other path-like inputs are rejected
 * as local files. Ordinary http(s) links and bare report codes stay remote.
 */
function localSparkReportTarget(input, cwd, forceLocal = false) {
  const raw = String(input ?? '').trim()
  if (raw === '') return undefined
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) && !/^file:\/\//i.test(raw)) {
    if (forceLocal) {
      throw new SparkViewerError('INVALID_FILE', 'The file parameter must be a local path or file:// URL, not a web link.')
    }
    return undefined
  }
  const extension = extname(raw).toLowerCase()
  const pathLike = raw.startsWith('/') ||
    raw.startsWith('./') ||
    raw.startsWith('../') ||
    raw.startsWith('~') ||
    /^[A-Za-z]:[\\/]/.test(raw) ||
    extension !== ''
  let pathText
  if (/^file:\/\//i.test(raw)) {
    try {
      pathText = fileURLToPath(raw)
    } catch {
      throw new SparkViewerError('INVALID_FILE', 'That file URL is not valid.')
    }
  } else if (raw === '~' || raw.startsWith('~/')) {
    pathText = raw === '~' ? homedir() : resolvePath(homedir(), raw.slice(2))
  } else if (forceLocal || pathLike) {
    pathText = raw
  } else {
    return undefined
  }
  const pathExtension = extname(pathText).toLowerCase()
  const mediaType = LOCAL_REPORT_MEDIA_TYPES[pathExtension]
  if (mediaType === undefined) {
    throw new SparkViewerError('INVALID_FILE', 'Local spark reports must end in .sparkprofile, .sparkheap, or .sparkhealth.')
  }
  const base = typeof cwd === 'string' && cwd !== '' ? cwd : process.cwd()
  return {
    path: isAbsolute(pathText) ? resolvePath(pathText) : resolvePath(base, pathText),
    mediaType,
    extension: pathExtension,
  }
}

function abortedError(signal) {
  if (signal?.aborted === true) {
    const reason = signal.reason
    if (reason instanceof Error) return reason
    const error = new Error('Aborted')
    error.name = 'AbortError'
    return error
  }
  return undefined
}

async function readBodyLimited(response, limit) {
  if (response.body === null) return new Uint8Array(0)
  const reader = response.body.getReader()
  const chunks = []
  let total = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > limit) {
        await reader.cancel()
        throw new SparkViewerError('REPORT_TOO_LARGE', `The spark report is larger than the ${Math.round(limit / 1024 / 1024)} MiB import limit.`)
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  const out = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    out.set(chunk, offset)
    offset += chunk.byteLength
  }
  return out
}

async function readJsonBody(req, limit = 64 * 1024) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.byteLength
    if (total > limit) throw new SparkViewerError('REQUEST_TOO_LARGE', 'The request body is too large.')
    chunks.push(chunk)
  }
  if (total === 0) return {}
  let value
  try {
    value = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new SparkViewerError('BAD_REQUEST', 'The request body must be JSON.')
  }
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new SparkViewerError('BAD_REQUEST', 'The request body must be a JSON object.')
  }
  return value
}

function writeJson(res, status, value, { cacheControl = 'no-store', compress = false } = {}) {
  const text = JSON.stringify(value)
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': cacheControl,
    'x-content-type-options': 'nosniff',
    vary: 'accept-encoding',
  }
  if (compress && text.length > 32 * 1024 && String(res.req?.headers['accept-encoding'] ?? '').includes('gzip')) {
    const compressed = gzipSync(Buffer.from(text))
    res.writeHead(status, { ...headers, 'content-encoding': 'gzip', 'content-length': compressed.byteLength })
    res.end(compressed)
    return
  }
  res.writeHead(status, { ...headers, 'content-length': Buffer.byteLength(text) })
  res.end(text)
}

function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return '—'
  const seconds = ms / 1000
  if (seconds < 60) return `${seconds.toFixed(seconds < 10 ? 2 : 1)}s`
  const minutes = Math.floor(seconds / 60)
  const rest = Math.round(seconds % 60)
  if (minutes < 60) return `${minutes}m ${rest}s`
  const hours = Math.floor(minutes / 60)
  return `${hours}h ${minutes % 60}m`
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return '—'
  if (Math.abs(bytes) < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB', 'TB']
  let value = bytes
  let unit = -1
  do {
    value /= 1024
    unit += 1
  } while (Math.abs(value) >= 1024 && unit < units.length - 1)
  return `${value.toFixed(value >= 100 ? 0 : value >= 10 ? 1 : 2)} ${units[unit]}`
}

function formatNumber(value, digits = 2) {
  if (!Number.isFinite(value)) return '—'
  return Number(value.toFixed(digits)).toLocaleString('en-US')
}

function fetchFailure(error) {
  const code = error?.cause?.code ?? error?.cause?.errno
  const detail = error?.cause?.message ?? error?.message ?? String(error)
  return code !== undefined && !String(detail).includes(String(code)) ? `${detail} (${code})` : String(detail)
}

function methodLabel(method) {
  return `${method.className}.${method.methodName}${method.methodDesc ?? ''}`
}

function reportText(value) {
  const summary = value?.summary ?? {}
  const lines = []
  const platform = summary.platform
  const platformLabel = platform
    ? [platform.name, platform.version].filter(Boolean).join(' ') +
      (platform.minecraftVersion ? ` · Minecraft ${platform.minecraftVersion}` : '')
    : 'unknown platform'
  const reportLabel = summary.type === 'sampler' ? 'profiler report' : summary.type === 'heap' ? 'heap dump' : 'health report'
  const local = value?.sourceKind === 'local'
  const reportName = local
    ? basename(String(value?.file ?? '')) || String(value?.reportId ?? '')
    : String(value?.reportId ?? '')
  if (value?.live === true) {
    lines.push(`Opened spark ${reportLabel} ${reportName} in the DSH right sidebar.`)
    lines.push('Sidebar: opened in the connected Session viewer.')
  } else {
    lines.push(`Loaded spark ${reportLabel} ${reportName}. It opens in the DSH right sidebar when this Session's Web page is connected.`)
    lines.push('Sidebar: not opened yet; the report is cached until this Session\'s viewer connects.')
  }
  lines.push(`Source: ${local ? `local file ${value?.file ?? '—'}` : (value?.url ?? '—')}`)
  lines.push(`Platform: ${platformLabel}`)
  const stats = summary.platformStatistics ?? {}
  if (summary.type === 'sampler') {
    const allocation = summary.samplerMode === 1
    const interval = summary.intervalBytes !== undefined
      ? formatBytes(summary.intervalBytes)
      : summary.intervalMs !== undefined
        ? `${formatNumber(summary.intervalMs, 2)} ms`
        : '—'
    lines.push(`Profile: ${summary.threadCount ?? 0} thread(s), ${summary.nodeCount ?? 0} stack nodes, ${formatDuration(summary.durationMs)} elapsed, sampling interval ${interval}`)
    const tps = stats.tps
    const mspt = stats.mspt?.last1m
    const metrics = []
    if (tps) metrics.push(`TPS ${formatNumber(tps.last1m)} / ${formatNumber(tps.last5m)} / ${formatNumber(tps.last15m)} (1m / 5m / 15m)`)
    if (mspt) metrics.push(`MSPT mean ${formatNumber(mspt.mean)} ms, p95 ${formatNumber(mspt.percentile95)} ms (1m)`)
    const heap = stats.memory?.heap
    if (heap) metrics.push(`heap ${formatBytes(heap.used)} used${heap.max > 0 ? ` of ${formatBytes(heap.max)}` : ''}`)
    if (metrics.length > 0) lines.push(`Live metrics: ${metrics.join('; ')}`)
    if (Array.isArray(summary.topMethods) && summary.topMethods.length > 0) {
      lines.push(allocation ? 'Top self-allocated methods:' : 'Top self-time methods:')
      summary.topMethods.forEach((method, index) => {
        const selfValue = allocation ? formatBytes(method.selfTimeMs) : `${formatNumber(method.selfTimeMs, 1)} ms`
        lines.push(`${index + 1}. ${methodLabel(method)} — ${selfValue} self (${formatNumber(method.selfPercent)}% of sampled ${allocation ? 'allocation' : 'time'})`)
      })
    }
  } else if (summary.type === 'heap') {
    lines.push(`Heap dump: ${summary.entryCount ?? 0} types, ${formatBytes(summary.heapBytes ?? 0)} total`)
    if (Array.isArray(summary.topEntries)) {
      summary.topEntries.forEach((entry, index) => {
        lines.push(`${index + 1}. ${entry.type} — ${formatBytes(entry.size)}, ${entry.instances} instance(s)`)
      })
    }
  } else if (summary.type === 'health') {
    lines.push(`Health report: ${summary.windowCount ?? 0} statistics window(s)`)
    if (stats.tps) lines.push(`TPS ${formatNumber(stats.tps.last1m)} / ${formatNumber(stats.tps.last5m)} / ${formatNumber(stats.tps.last15m)} (1m / 5m / 15m)`)
  }
  const interactive = summary.type === 'sampler'
    ? 'call tree, hot methods, mods, flame graph, and metadata'
    : summary.type === 'heap'
      ? 'heap types and metadata'
      : 'statistics windows and metadata'
  lines.push(`Use the report tab to inspect the ${interactive} interactively.`)
  return lines.join('\n')
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {Record<string, unknown>} rawConfig
 */
export function apply(ctx, rawConfig = {}) {
  const config = {
    sparkHost: DEFAULT_HOST,
    bytebinUrl: normalizeBase(rawConfig.bytebinUrl, DEFAULT_BYTEBIN),
    maxReportBytes: Number.isFinite(Number(rawConfig.maxReportBytes)) && Number(rawConfig.maxReportBytes) > 0
      ? Math.min(Number(rawConfig.maxReportBytes), 256 * 1024 * 1024)
      : DEFAULT_MAX_REPORT_BYTES,
    cacheBytes: Number.isFinite(Number(rawConfig.cacheBytes)) && Number(rawConfig.cacheBytes) > 0
      ? Number(rawConfig.cacheBytes)
      : DEFAULT_CACHE_BYTES,
    timeoutMs: Number.isFinite(Number(rawConfig.timeoutMs)) && Number(rawConfig.timeoutMs) > 0
      ? Number(rawConfig.timeoutMs)
      : DEFAULT_TIMEOUT_MS,
  }
  config.sparkHost = normalizeHost(rawConfig.sparkHost, DEFAULT_HOST)
  config.bytebinUrlHost = new URL(config.bytebinUrl).hostname

  /** @type {Map<string, { report: any, summary: any, pageUrl?: string, file?: string, sourceKind: 'remote' | 'local', fetchedAt: number, bytes: number }>} */
  const cache = new Map()
  /** @type {Map<string, string>} */
  const latestBySession = new Map()
  /** @type {Map<string, { reportId: string, at: number }>} */
  const pendingOpen = new Map()
  /** @type {Map<string, Set<import('node:http').ServerResponse>>} */
  const subscribers = new Map()
  let cacheBytes = 0
  let active = true
  const lifetime = new AbortController()

  const touch = (code) => {
    const entry = cache.get(code)
    if (entry === undefined) return undefined
    cache.delete(code)
    cache.set(code, entry)
    return entry
  }

  const evict = () => {
    while (cache.size > MAX_CACHED_REPORTS || (cacheBytes > config.cacheBytes && cache.size > 1)) {
      const oldest = cache.keys().next().value
      const entry = cache.get(oldest)
      cache.delete(oldest)
      cacheBytes -= entry?.bytes ?? 0
    }
  }

  const storeReport = (code, report, source) => {
    const summary = summarizeSparkReport(report)
    const modelBytes = Buffer.byteLength(JSON.stringify(report))
    const previous = cache.get(code)
    if (previous !== undefined) {
      cache.delete(code)
      cacheBytes -= previous.bytes
    }
    cache.set(code, {
      report,
      summary,
      ...source,
      fetchedAt: Date.now(),
      bytes: modelBytes,
    })
    cacheBytes += modelBytes
    evict()
    return summary
  }

  const sessionCwdOf = (sessionId) => {
    if (typeof ctx.get !== 'function' || sessionId === '') return undefined
    const agents = ctx.get('agents')
    const agent = agents?.get?.(sessionId)
    return typeof agent?.session?.header?.cwd === 'string' ? agent.session.header.cwd : undefined
  }

  const broadcastOpen = (sessionId, payload) => {
    const message = `event: spark-open\ndata: ${JSON.stringify(payload)}\n\n`
    const set = subscribers.get(sessionId)
    if (set === undefined || set.size === 0) {
      pendingOpen.set(sessionId, { reportId: payload.reportId, at: Date.now() })
      return false
    }
    let delivered = 0
    for (const response of [...set]) {
      try {
        response.write(message)
        delivered += 1
      } catch {
        set.delete(response)
      }
    }
    if (delivered === 0) {
      pendingOpen.set(sessionId, { reportId: payload.reportId, at: Date.now() })
      return false
    }
    return true
  }

  const noteOpen = (sessionId, code) => {
    latestBySession.set(sessionId, code)
    return active ? broadcastOpen(sessionId, { reportId: code }) : false
  }

  /**
   * A delegated Agent's own Session is normally not the user's visible
   * conversation. Follow the durable subagent lineage to the root Session so
   * the report reaches the sidebar the person is actually looking at.
   */
  const visibleSessionIdOf = (agent) => {
    let session = agent?.session
    if (session === undefined) return ''
    const agents = typeof ctx.get === 'function' ? ctx.get('agents') : undefined
    const seen = new Set()
    for (let depth = 0; depth < 16; depth += 1) {
      const header = session?.header
      if (header?.origin !== 'subagent' || header.parentSession === undefined) break
      const parentId = String(header.parentSession)
      if (parentId === '' || seen.has(parentId)) return parentId
      seen.add(parentId)
      const parent = agents?.get?.(parentId)
      if (parent?.session === undefined) return parentId
      session = parent.session
    }
    return String(session?.id ?? session?.header?.id ?? '')
  }

  /** Load or refresh one report. The returned summary and model are stable JSON values. */
  const loadReport = async (input, { signal, cwd, forceLocal = false } = {}) => {
    if (!active) throw new SparkViewerError('UNAVAILABLE', 'The spark viewer plugin is not active.')
    const local = localSparkReportTarget(input, cwd, forceLocal)
    if (local !== undefined) {
      const aborted = abortedError(signal)
      if (aborted !== undefined) throw aborted
      let info
      try {
        info = await stat(local.path)
      } catch (error) {
        if (error?.code === 'ENOENT') {
          throw new SparkViewerError('INVALID_FILE', `Local spark report file not found: ${local.path}`)
        }
        if (error?.code === 'EACCES' || error?.code === 'EPERM') {
          throw new SparkViewerError('INVALID_FILE', `Local spark report file is not readable: ${local.path}`)
        }
        throw new SparkViewerError('INVALID_FILE', `Could not inspect local spark report file ${local.path}: ${error?.message ?? error}`)
      }
      if (!info.isFile()) {
        throw new SparkViewerError('INVALID_FILE', `Local spark report path is not a regular file: ${local.path}`)
      }
      if (info.size > config.maxReportBytes) {
        throw new SparkViewerError('REPORT_TOO_LARGE', `The local spark report file is larger than the ${Math.round(config.maxReportBytes / 1024 / 1024)} MiB import limit.`)
      }
      let bytes
      try {
        bytes = await readFile(local.path)
      } catch (error) {
        throw new SparkViewerError('INVALID_FILE', `Could not read local spark report file ${local.path}: ${error?.message ?? error}`)
      }
      const abortedAfterRead = abortedError(signal)
      if (abortedAfterRead !== undefined) throw abortedAfterRead
      const code = `local-${createHash('sha256').update(bytes).digest('hex').slice(0, 24)}`
      const expectedType = local.extension === '.sparkprofile'
        ? 'sampler'
        : local.extension === '.sparkheap'
          ? 'heap'
          : 'health'
      const cached = touch(code)
      if (cached !== undefined && cached.sourceKind === 'local' && cached.report.type === expectedType) {
        if (cached.file !== local.path) cached.file = local.path
        return {
          code,
          pageUrl: cached.pageUrl,
          file: cached.file,
          sourceKind: cached.sourceKind,
          summary: cached.summary,
          report: cached.report,
          cached: true,
        }
      }
      let report
      try {
        report = parseSparkPayload(local.mediaType, bytes)
      } catch (error) {
        throw new SparkViewerError('INVALID_REPORT', `The local spark report could not be decoded: ${error?.message ?? error}`)
      }
      const source = { pageUrl: undefined, file: local.path, sourceKind: 'local' }
      const summary = storeReport(code, report, source)
      return { code, ...source, summary, report, cached: false }
    }
    const { code, pageUrl } = extractSparkLink(input, config)
    const cached = touch(code)
    if (cached !== undefined) {
      return {
        code,
        pageUrl: cached.pageUrl,
        file: cached.file,
        sourceKind: cached.sourceKind,
        summary: cached.summary,
        report: cached.report,
        cached: true,
      }
    }
    const attemptDownload = async () => {
      const timeout = new AbortController()
      const timer = setTimeout(() => timeout.abort(), config.timeoutMs)
      timer.unref?.()
      const combined = signal === undefined
        ? AbortSignal.any([timeout.signal, lifetime.signal])
        : AbortSignal.any([signal, timeout.signal, lifetime.signal])
      try {
        let response
        try {
          response = await fetch(`${config.bytebinUrl}/${encodeURIComponent(code)}`, {
            headers: {
              accept: `${SPARK_MEDIA_TYPES.join(', ')}, */*;q=0.1`,
              'user-agent': `${PACKAGE}/0.1.0`,
            },
            redirect: 'error',
            signal: combined,
          })
        } catch (error) {
          if (signal?.aborted) throw error
          if (timeout.signal.aborted || error?.name === 'AbortError' || error?.name === 'TimeoutError') {
            throw new SparkViewerError('TIMEOUT', `Fetching the spark report timed out after ${config.timeoutMs} ms.`)
          }
          throw new SparkViewerError('FETCH_FAILED', `Could not reach the spark content store: ${fetchFailure(error)}`, { retryable: true })
        }
        if (!response.ok) {
          try { await response.body?.cancel() } catch {}
          if (response.status === 404 || response.status === 410) {
            throw new SparkViewerError('NOT_FOUND', 'That spark report could not be found. The report may have expired or the link may be wrong.')
          }
          throw new SparkViewerError(
            'FETCH_FAILED',
            `The spark content store returned HTTP ${response.status}.`,
            { retryable: response.status >= 500 },
          )
        }
        const mediaType = String(response.headers.get('content-type') ?? '').split(';', 1)[0].trim().toLowerCase()
        if (!SPARK_MEDIA_TYPES.includes(mediaType)) {
          try { await response.body?.cancel() } catch {}
          if (mediaType === 'application/json') {
            throw new SparkViewerError('INVALID_REPORT', 'This link returned spark\'s JSON summary, not a profile payload. Use the normal spark report link, not its raw JSON endpoint.')
          }
          throw new SparkViewerError('UNSUPPORTED_TYPE', `The link returned "${mediaType || 'unknown content'}", which is not a spark profiler, heap, or health payload.`)
        }
        const declaredLength = Number(response.headers.get('content-length') ?? 0)
        // content-length names the encoded length; only reject clearly oversized bodies here.
        if (declaredLength > config.maxReportBytes * 8 && declaredLength > 0) {
          try { await response.body?.cancel() } catch {}
          throw new SparkViewerError('REPORT_TOO_LARGE', 'The spark report is too large to import.')
        }
        let bytes
        try {
          bytes = await readBodyLimited(response, config.maxReportBytes)
        } catch (error) {
          if (error instanceof SparkViewerError) throw error
          if (signal?.aborted) throw error
          if (timeout.signal.aborted || error?.name === 'AbortError' || error?.name === 'TimeoutError') {
            throw new SparkViewerError('TIMEOUT', `Fetching the spark report timed out after ${config.timeoutMs} ms.`)
          }
          throw new SparkViewerError('FETCH_FAILED', `The spark report download failed: ${fetchFailure(error)}`, { retryable: true })
        }
        return { mediaType, bytes }
      } finally {
        clearTimeout(timer)
      }
    }
    let download
    for (let attempt = 0; ; attempt += 1) {
      try {
        download = await attemptDownload()
        break
      } catch (error) {
        if (attempt === 0 && error?.retryable === true && !signal?.aborted) {
          await new Promise(resolve => setTimeout(resolve, 350))
          if (!signal?.aborted) continue
        }
        throw error
      }
    }
    const { mediaType, bytes } = download
    let report
    try {
      report = parseSparkPayload(mediaType, bytes)
    } catch (error) {
      throw new SparkViewerError('INVALID_REPORT', `The spark payload could not be decoded: ${error?.message ?? error}`)
    }
    const source = { pageUrl, file: undefined, sourceKind: 'remote' }
    const summary = storeReport(code, report, source)
    return { code, ...source, summary, report, cached: false }
  }

  ctx.effect(() => () => {
    active = false
    lifetime.abort()
    for (const set of subscribers.values()) {
      for (const response of set) {
        try { response.end() } catch {}
      }
    }
    subscribers.clear()
    pendingOpen.clear()
    cache.clear()
  }, 'spark-viewer-to-dsh: lifetime')

  // The agent tool and the sidebar form share the same loader above.
  ctx.effect(() => ctx.tools.register({
    name: 'spark_report_open',
    description: 'Fetch a spark Minecraft profiler report from a spark.lucko.me link or read a local .sparkprofile, .sparkheap, or .sparkhealth file, then open it in the DSH right sidebar. Use this when the user shares a spark report link or asks to inspect, analyze, or view a spark profile or local spark report file. Returns a short summary and report id; the report itself is interactive in the sidebar.',
    parameters: {
      type: 'object',
      properties: {
        url: {
          type: 'string',
          description: 'Spark report link or bare report code, for example https://spark.lucko.me/lkGF2fRkGj. A local report file path is also accepted here when no file parameter is used.',
        },
        file: {
          type: 'string',
          description: 'Path to a local spark report file ending in .sparkprofile, .sparkheap, or .sparkhealth. Relative paths resolve from the session working directory.',
        },
      },
      additionalProperties: false,
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          ok: { type: 'boolean' },
          live: { type: 'boolean' },
          reportId: { type: 'string' },
          type: { type: 'string' },
          sourceKind: { type: 'string', enum: ['remote', 'local'] },
          url: { type: 'string' },
          file: { type: 'string' },
          summary: { type: 'object' },
        },
        required: ['ok', 'live', 'reportId', 'type', 'sourceKind', 'summary'],
      },
      render(_args, value) {
        return [{ type: 'text', text: reportText(value) }]
      },
    },
    host: 'independent',
    async execute(args, exec) {
      const urlInput = typeof args?.url === 'string' ? args.url.trim() : ''
      const fileInput = typeof args?.file === 'string' ? args.file.trim() : ''
      if (urlInput !== '' && fileInput !== '') {
        throw new SparkViewerError('INVALID_URL', 'Pass either a spark link in url or a local report path in file, not both.')
      }
      const input = urlInput !== '' ? urlInput : fileInput
      if (input === '') {
        throw new SparkViewerError('INVALID_URL', 'Pass a spark report link, report code, or local spark report file path.')
      }
      const sessionId = visibleSessionIdOf(exec.agent)
      const cwd = typeof exec.agent?.session?.header?.cwd === 'string'
        ? exec.agent.session.header.cwd
        : undefined
      const loaded = await loadReport(input, { signal: exec.signal, cwd, forceLocal: fileInput !== '' })
      const live = sessionId !== '' ? noteOpen(sessionId, loaded.code) : false
      return {
        ok: true,
        live,
        reportId: loaded.code,
        type: loaded.report.type,
        sourceKind: loaded.sourceKind,
        ...(loaded.sourceKind === 'remote' ? { url: loaded.pageUrl } : { file: loaded.file }),
        summary: loaded.summary,
      }
    },
  }), 'spark-viewer-to-dsh: agent tool')

  const handleRequest = async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const route = url.pathname.startsWith(ROUTE_PREFIX) ? url.pathname.slice(ROUTE_PREFIX.length) : url.pathname

    if (req.method === 'GET' && route === '/api/events') {
      const sessionId = url.searchParams.get('sessionId') ?? ''
      if (!SESSION_ID.test(sessionId)) throw new SparkViewerError('BAD_REQUEST', 'sessionId is required.')
      res.writeHead(200, {
        'content-type': 'text/event-stream; charset=utf-8',
        'cache-control': 'no-cache, no-store, no-transform',
        connection: 'keep-alive',
        'x-accel-buffering': 'no',
        'x-content-type-options': 'nosniff',
      })
      res.write(': connected\n\n')
      let set = subscribers.get(sessionId)
      if (set === undefined) {
        set = new Set()
        subscribers.set(sessionId, set)
      }
      set.add(res)
      const pending = pendingOpen.get(sessionId)
      if (pending !== undefined) {
        pendingOpen.delete(sessionId)
        if (Date.now() - pending.at <= PENDING_EVENT_TTL_MS) {
          res.write(`event: spark-open\ndata: ${JSON.stringify({ reportId: pending.reportId })}\n\n`)
        }
      }
      const keepalive = setInterval(() => {
        try { res.write(': ping\n\n') } catch {}
      }, 20_000)
      keepalive.unref?.()
      const cleanup = () => {
        clearInterval(keepalive)
        const current = subscribers.get(sessionId)
        current?.delete(res)
        if (current !== undefined && current.size === 0) subscribers.delete(sessionId)
      }
      req.on('close', cleanup)
      res.on('error', cleanup)
      return
    }

    if (req.method === 'GET' && route === '/api/latest') {
      const sessionId = url.searchParams.get('sessionId') ?? ''
      if (!SESSION_ID.test(sessionId)) throw new SparkViewerError('BAD_REQUEST', 'sessionId is required.')
      const code = latestBySession.get(sessionId)
      const entry = code === undefined ? undefined : touch(code)
      if (entry === undefined) {
        writeJson(res, 200, {
          ok: true,
          latest: code === undefined ? null : { reportId: code, cached: false },
        })
      } else {
        writeJson(res, 200, {
          ok: true,
          latest: {
            reportId: code,
            cached: true,
            sourceKind: entry.sourceKind,
            ...(entry.pageUrl === undefined ? {} : { url: entry.pageUrl }),
            ...(entry.file === undefined ? {} : { file: entry.file }),
            summary: entry.summary,
          },
        }, { compress: true })
      }
      return
    }

    if (req.method === 'GET' && route === '/api/report') {
      const code = url.searchParams.get('id') ?? ''
      if (!SPARK_CODE.test(code)) throw new SparkViewerError('BAD_REQUEST', 'A report id is required.')
      const entry = touch(code)
      if (entry === undefined) throw new SparkViewerError('NOT_FOUND', 'That report is no longer in the viewer cache. Open the link again to reload it.')
      writeJson(res, 200, {
        ok: true,
        reportId: code,
        sourceKind: entry.sourceKind,
        ...(entry.pageUrl === undefined ? {} : { url: entry.pageUrl }),
        ...(entry.file === undefined ? {} : { file: entry.file }),
        summary: entry.summary,
        report: entry.report,
      }, { compress: true })
      return
    }

    if (req.method === 'POST' && route === '/api/fetch') {
      const body = await readJsonBody(req)
      const sessionId = typeof body.sessionId === 'string' ? body.sessionId : ''
      if (sessionId !== '' && !SESSION_ID.test(sessionId)) throw new SparkViewerError('BAD_REQUEST', 'sessionId is not valid.')
      const urlInput = typeof body.url === 'string' ? body.url.trim() : ''
      const fileInput = typeof body.file === 'string' ? body.file.trim() : ''
      if (urlInput !== '' && fileInput !== '') {
        throw new SparkViewerError('INVALID_URL', 'Pass either a spark link in url or a local report path in file, not both.')
      }
      const input = urlInput !== '' ? urlInput : fileInput
      if (input === '') throw new SparkViewerError('INVALID_URL', 'Pass a spark report link, report code, or local spark report file path.')
      const loaded = await loadReport(input, {
        signal: req.signal,
        cwd: sessionId !== '' ? sessionCwdOf(sessionId) : undefined,
        forceLocal: fileInput !== '',
      })
      if (sessionId !== '') {
        latestBySession.set(sessionId, loaded.code)
      }
      writeJson(res, 200, {
        ok: true,
        reportId: loaded.code,
        type: loaded.report.type,
        sourceKind: loaded.sourceKind,
        ...(loaded.sourceKind === 'remote' ? { url: loaded.pageUrl } : { file: loaded.file }),
        summary: loaded.summary,
      }, { compress: true })
      return
    }

    throw new SparkViewerError('NOT_FOUND', 'Unknown spark viewer endpoint.')
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: ROUTE_PREFIX,
    handler: async (req, res) => {
      try {
        await handleRequest(req, res)
      } catch (error) {
        if (!res.headersSent && (res.writableEnded === false)) {
          const known = error instanceof SparkViewerError || error instanceof SparkPayloadError
          const status = known ? (error.code === 'NOT_FOUND' ? 404 : 400) : 500
          const code = error instanceof SparkViewerError ? error.code : error instanceof SparkPayloadError ? 'INVALID_REPORT' : 'INTERNAL'
          writeJson(res, status, { ok: false, error: { code, message: error instanceof Error ? error.message : String(error) } })
        } else {
          try { res.destroy() } catch {}
        }
      }
    },
  }), 'spark-viewer-to-dsh: http routes')

  // The skill registry is optional: profiles without it still get the tool and viewer.
  if (typeof ctx.inject === 'function') {
    ctx.inject(['skills'], (skillCtx) => {
      try {
        const skill = parseSkillDocument(readFileSync(SKILL_PATH, 'utf8'), SKILL_PATH)
        skillCtx.skills.register({
          name: skill.name,
          description: skill.description,
          ...(skill.whenToUse === undefined ? {} : { whenToUse: skill.whenToUse }),
          source: 'bundled',
          provider: PACKAGE,
          path: SKILL_PATH,
          resourceBase: { kind: 'directory', path: SKILL_DIR },
          content: skill.content,
        })
      } catch (error) {
        console.warn(`[${PACKAGE}] could not register the spark-report-viewer skill: ${error?.message ?? error}`)
      }
    })
  }
}
