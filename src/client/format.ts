import type { MethodAggregate, ReportType, SparkMetadata, SparkNode, SparkThread, ViewError } from './types'
import type { Translate } from './copy'

export function formatMs(ms: number | undefined): string {
  if (ms === undefined || !Number.isFinite(ms)) return '—'
  if (Math.abs(ms) >= 1000) {
    const seconds = ms / 1000
    return `${seconds.toFixed(seconds >= 10 ? 1 : 2)} s`
  }
  if (Math.abs(ms) >= 100) return `${Math.round(ms)} ms`
  if (Math.abs(ms) >= 10) return `${Number(ms.toFixed(1))} ms`
  return `${Number(ms.toFixed(2))} ms`
}

/** Spark sampler mode 1 is allocation profiling; 0 is execution and 2 is lock contention. */
export function isAllocationMode(mode: number): boolean {
  return mode === 1
}

/** Spark sampler values are milliseconds for time profiles and bytes for allocation profiles. */
export function formatSampleValue(value: number | undefined, mode: number): string {
  return isAllocationMode(mode) ? formatBytes(value) : formatMs(value)
}

/** Spark stores the sampling interval in microseconds for time profiles, and bytes for allocation profiles. */
export function formatSamplingInterval(interval: number | undefined, mode: number): string {
  if (interval === undefined || !Number.isFinite(interval)) return '—'
  return isAllocationMode(mode) ? formatBytes(interval) : formatMs(interval / 1000)
}

export function formatPercent(value: number | undefined, digits = 2): string {
  if (value === undefined || !Number.isFinite(value)) return '—'
  return `${value.toFixed(digits)}%`
}

export function formatBytes(bytes: number | undefined): string {
  if (bytes === undefined || !Number.isFinite(bytes)) return '—'
  if (Math.abs(bytes) < 1024) return `${Math.round(bytes)} B`
  const units = ['KB', 'MB', 'GB', 'TB', 'PB']
  let value = bytes
  let index = -1
  do {
    value /= 1024
    index += 1
  } while (Math.abs(value) >= 1024 && index < units.length - 1)
  return `${value.toFixed(value >= 100 ? 0 : value >= 10 ? 1 : 2)} ${units[index]}`
}

export function formatNumber(value: number | undefined, digits = 2): string {
  if (value === undefined || !Number.isFinite(value)) return '—'
  return Number(value.toFixed(digits)).toLocaleString()
}

export function formatDuration(ms: number | undefined): string {
  if (ms === undefined || !Number.isFinite(ms) || ms <= 0) return '—'
  const seconds = ms / 1000
  if (seconds < 60) return `${seconds.toFixed(seconds < 10 ? 2 : 1)} s`
  const minutes = Math.floor(seconds / 60)
  const rest = Math.round(seconds % 60)
  if (minutes < 60) return `${minutes} min ${rest} s`
  const hours = Math.floor(minutes / 60)
  return `${hours} h ${minutes % 60} min`
}

export function formatDate(timestamp: number | undefined): string {
  if (timestamp === undefined || !Number.isFinite(timestamp) || timestamp <= 0) return '—'
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export function formatValue(value: unknown): string {
  if (value === undefined || value === null || value === '') return '—'
  if (typeof value === 'number') return formatNumber(value, 2)
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  const text = String(value)
  return text.length > 600 ? `${text.slice(0, 600)}…` : text
}

export function shortClassName(className: string): string {
  if (className === '') return ''
  const index = className.lastIndexOf('.')
  return index === -1 ? className : className.slice(index + 1)
}

export function fileName(path: string | undefined): string {
  if (path === undefined || path === '') return ''
  const parts = path.split(/[\\/]/).filter(Boolean)
  return parts[parts.length - 1] ?? path
}

export function methodTitle(node: { className: string; methodName: string; methodDesc?: string; lineNumber?: number }): string {
  const name = node.methodName || 'unknown'
  const desc = node.methodDesc ? node.methodDesc : ''
  const where = node.className ? `${node.className}.${name}${desc}` : `${name}${desc}`
  return node.lineNumber ? `${where} (line ${node.lineNumber})` : where
}

export function reportTypeLabel(type: ReportType, t: Translate): string {
  return t(`type.${type}`)
}

export function platformLabel(platform: SparkMetadata['platform'] | undefined): string {
  if (platform === undefined) return '—'
  const parts: string[] = []
  if (platform.name) parts.push(platform.name)
  if (platform.version) parts.push(platform.version)
  if (platform.minecraftVersion) parts.push(`Minecraft ${platform.minecraftVersion}`)
  return parts.join(' · ') || '—'
}

export function indexedSignature(node: { className: string; methodName: string; methodDesc?: string }): string {
  return `${node.className}\u0000${node.methodName}\u0000${node.methodDesc ?? ''}`
}

/**
 * Aggregate self and total time by method for one thread.
 * Self time is inclusive time minus the inclusive time of direct children.
 */
export function aggregateMethods(nodes: SparkNode[], thread: SparkThread | undefined): MethodAggregate[] {
  if (thread === undefined || thread.time <= 0) return []
  const reachable = new Set<number>()
  const visit = (id: number): void => {
    if (reachable.has(id)) return
    reachable.add(id)
    const node = nodes[id]
    if (node === undefined) return
    for (const child of node.children) visit(child)
  }
  for (const root of thread.children) visit(root)
  const aggregates = new Map<string, Omit<MethodAggregate, 'selfPercent' | 'totalPercent'>>()
  let totalSelf = 0
  for (const id of reachable) {
    const node = nodes[id]
    if (node === undefined) continue
    let childTime = 0
    for (const child of node.children) childTime += nodes[child]?.time ?? 0
    const selfTime = Math.max(0, node.time - childTime)
    totalSelf += selfTime
    const key = indexedSignature(node)
    let aggregate = aggregates.get(key)
    if (aggregate === undefined) {
      aggregate = {
        key,
        className: node.className,
        methodName: node.methodName,
        methodDesc: node.methodDesc,
        lineNumber: node.lineNumber,
        selfTimeMs: 0,
        totalTimeMs: 0,
      }
      aggregates.set(key, aggregate)
    }
    aggregate.selfTimeMs += selfTime
    aggregate.totalTimeMs += node.time
  }
  // The thread total is the authority for percentages; it also accounts for
  // any root time the thread reports outside its nodes.
  const denominator = thread.time > 0 ? thread.time : totalSelf
  return [...aggregates.values()]
    .filter(method => method.selfTimeMs > 0)
    .map(method => ({
      ...method,
      selfPercent: denominator > 0 ? method.selfTimeMs / denominator * 100 : 0,
      totalPercent: denominator > 0 ? method.totalTimeMs / denominator * 100 : 0,
    }))
}

export function errorText(t: Translate, error: ViewError | null): string {
  if (error === null) return ''
  let base: string
  switch (error.code) {
    case 'NOT_FOUND':
      base = t('error.notFound')
      break
    case 'UNSUPPORTED_TYPE':
      base = t('error.unsupportedType')
      break
    case 'INVALID_URL':
      base = t('error.invalidUrl')
      break
    case 'UNSUPPORTED_HOST':
      base = t('error.unsupportedHost')
      break
    case 'TIMEOUT':
      base = t('error.timeout')
      break
    case 'FETCH_FAILED':
      base = t('error.fetchFailed')
      break
    case 'INVALID_REPORT':
      base = t('error.invalidReport')
      break
    case 'REPORT_TOO_LARGE':
      base = t('error.tooLarge')
      break
    case 'INVALID_FILE':
      base = t('error.invalidFile')
      break
    case 'CACHE_LOST':
      base = t('error.cacheLost')
      break
    default:
      base = error.message || t('error.other')
      break
  }
  const detail = error.message?.trim() ?? ''
  const canAddDetail = ['INVALID_URL', 'UNSUPPORTED_HOST', 'UNSUPPORTED_TYPE', 'FETCH_FAILED', 'INVALID_REPORT', 'INVALID_FILE', 'BAD_REQUEST', 'BAD_CONFIG'].includes(error.code)
  if (canAddDetail && detail !== '' && !base.includes(detail)) return `${base} ${detail}`
  return base
}

export function extractErrorCode(body: unknown): ViewError {
  if (typeof body === 'object' && body !== null && 'error' in body) {
    const error = (body as { error?: unknown }).error
    if (typeof error === 'object' && error !== null) {
      const entry = error as { code?: unknown; message?: unknown }
      return {
        code: typeof entry.code === 'string' ? entry.code : 'INTERNAL',
        message: typeof entry.message === 'string' ? entry.message : undefined,
      }
    }
  }
  return { code: 'INTERNAL' }
}
