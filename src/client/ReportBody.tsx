import * as React from 'react'
import { SparkApiError, apiFetchUrl, apiLatest, apiReport } from './api'
import { collectModStacks, buildMergedStackTree, layoutFlameGraph } from './analysis'
import type { MergedStackNode } from './analysis'
import { SPARK_TAB_KIND } from './constants'
import type { Translate } from './copy'
import {
  aggregateMethods,
  errorText,
  fileName,
  formatBytes,
  formatDate,
  formatDuration,
  formatNumber,
  formatPercent,
  formatSampleValue,
  formatSamplingInterval,
  formatValue,
  isAllocationMode,
  methodTitle,
  platformLabel,
  reportTypeLabel,
  shortClassName,
} from './format'
import type {
  LoadedReport,
  MethodAggregate,
  SparkHeapEntry,
  SparkMetadata,
  SparkNode,
  SparkThread,
  SparkWindowStatistics,
  TopMethod,
  ViewError,
} from './types'

type Phase = 'booting' | 'idle' | 'loading' | 'ready' | 'error'
type PaneTab = 'overview' | 'analysis' | 'mods' | 'metadata'

function asViewError(error: unknown): ViewError {
  if (error instanceof SparkApiError) return { code: error.code, message: error.message }
  if (error instanceof Error) return { code: 'INTERNAL', message: error.message }
  return { code: 'INTERNAL' }
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
    || error instanceof Error && error.name === 'AbortError'
}

export function SparkMark({ size = 18, className, muted = false }: { size?: number; className?: string; muted?: boolean }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={muted ? { color: 'var(--dsw-alias-label-tertiary)' } : undefined}
    >
      <rect x="2.2" y="4.2" width="9.2" height="3.2" rx="1.1" fill="currentColor" opacity="0.95" />
      <rect x="7.2" y="9.1" width="12.6" height="3.2" rx="1.1" fill="currentColor" opacity="0.78" />
      <rect x="4.6" y="14" width="14.2" height="3.2" rx="1.1" fill="currentColor" opacity="0.58" />
      <rect x="13.4" y="18.9" width="7.8" height="1.9" rx="0.95" fill="currentColor" opacity="0.36" />
    </svg>
  )
}

export function SparkGuideIcon({ size = 16, className }: { size?: number; className?: string }) {
  return <SparkMark size={size} className={className} />
}

function RefreshIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19.5 8.5A8.2 8.2 0 1 0 20 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M19.7 4.8v4.2h-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ExternalIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13.5 5H19v5.5M19 5l-8.2 8.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 14.2v3.6a1.2 1.2 0 0 1-1.2 1.2H6.7a1.2 1.2 0 0 1-1.2-1.2V7.2A1.2 1.2 0 0 1 6.7 6h3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

function SearchIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="5.8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15 15l4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function ChevronIcon({ open, size = 14 }: { open: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: open ? 'rotate(90deg)' : undefined }}>
      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Spinner() {
  return <span className="spk-spinner" aria-hidden="true" />
}

function ErrorBanner({ text, t, onRetry }: { text: string; t: Translate; onRetry?: () => void }) {
  return (
    <div className="spk-errorBanner" role="alert">
      <span>{text}</span>
      {onRetry !== undefined && (
        <button type="button" className="spk-linkBtn" onClick={onRetry}>{t('header.reload')}</button>
      )}
    </div>
  )
}

interface UrlFormProps {
  t: Translate
  value: string
  onChange: (value: string) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  busy: boolean
  error: ViewError | null
  autoFocus?: boolean
}

function UrlForm({ t, value, onChange, onSubmit, busy, error, autoFocus }: UrlFormProps) {
  const id = React.useId()
  return (
    <form className="spk-form" onSubmit={onSubmit}>
      <label className="spk-formLabel" htmlFor={id}>{t('form.label')}</label>
      <div className="spk-inputRow">
        <input
          id={id}
          className="spk-input"
          type="text"
          inputMode="url"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder={t('form.placeholder')}
          value={value}
          onChange={event => onChange(event.currentTarget.value)}
          disabled={busy}
          autoFocus={autoFocus}
        />
        <button className="spk-primary" type="submit" disabled={busy || value.trim() === ''}>
          {busy ? t('form.loading') : t('form.submit')}
        </button>
      </div>
      <p className="spk-formHint">{t('form.hint')}</p>
      {error !== null && <div className="spk-formError" role="alert">{errorText(t, error)}</div>}
    </form>
  )
}

function Header({
  t,
  report,
  busy,
  formOpen,
  onToggleForm,
  onReload,
}: {
  t: Translate
  report: LoadedReport | null
  busy: boolean
  formOpen: boolean
  onToggleForm: () => void
  onReload: () => void
}) {
  return (
    <header className="spk-header">
      <div className="spk-brand">
        <span className="spk-brandMark"><SparkMark size={18} /></span>
        <span className="spk-brandText">{t('tab.title')}</span>
      </div>
      <div className="spk-headerActions">
        {report !== null && report.url !== undefined && (
          <button
            type="button"
            className="spk-headerBtn"
            onClick={onToggleForm}
            title={formOpen ? t('header.closeForm') : t('header.openLink')}
            aria-expanded={formOpen}
          >
            {formOpen ? <CloseIcon /> : <PlusIcon />}
            <span>{formOpen ? t('header.closeForm') : t('header.openLink')}</span>
          </button>
        )}
        {report !== null && (
          <a
            className="spk-iconBtn"
            href={report.url}
            target="_blank"
            rel="noreferrer"
            title={t('header.openOriginal')}
            aria-label={t('a11y.openOriginal')}
          >
            <ExternalIcon />
          </a>
        )}
        {report !== null && (
          <button
            type="button"
            className="spk-iconBtn"
            onClick={onReload}
            disabled={busy}
            title={t('header.reload')}
            aria-label={t('header.reload')}
          >
            {busy ? <Spinner /> : <RefreshIcon />}
          </button>
        )}
      </div>
    </header>
  )
}

function LoadingState({ t }: { t: Translate }) {
  return (
    <div className="spk-center" role="status" aria-label={t('a11y.loading')}>
      <Spinner />
      <span>{t('form.loading')}</span>
    </div>
  )
}

function EmptyState({
  t,
  error,
  url,
  setUrl,
  onSubmit,
  busy,
  formError,
}: {
  t: Translate
  error: ViewError | null
  url: string
  setUrl: (value: string) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  busy: boolean
  formError: ViewError | null
}) {
  return (
    <div className="spk-empty">
      <div className="spk-emptyArt"><SparkMark size={38} /></div>
      <h2 className="spk-emptyTitle">{error === null ? t('empty.title') : t('error.title')}</h2>
      <p className="spk-emptyBody">
        {error === null ? t('empty.body') : errorText(t, error)}
      </p>
      <UrlForm
        t={t}
        value={url}
        onChange={setUrl}
        onSubmit={onSubmit}
        busy={busy}
        error={formError}
        autoFocus
      />
    </div>
  )
}

function StatCard({
  label,
  value,
  caption,
  tone,
  children,
}: {
  label: string
  value: string
  caption?: string
  tone?: 'good' | 'warn' | 'bad'
  children?: React.ReactNode
}) {
  return (
    <div className="spk-stat">
      <div className="spk-statLabel">{label}</div>
      <div className={`spk-statValue${tone === undefined ? '' : ` spk-tone-${tone}`}`}>{value}</div>
      {caption !== undefined && <div className="spk-statCaption">{caption}</div>}
      {children}
    </div>
  )
}

function Meter({ ratio, tone, label }: { ratio: number; tone?: 'good' | 'warn' | 'bad'; label: string }) {
  const percent = Math.max(0, Math.min(100, ratio * 100))
  return (
    <div className="spk-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percent)}>
      <div className={`spk-meterFill${tone === undefined ? '' : ` spk-meter-${tone}`}`} style={{ width: `${percent}%` }} />
    </div>
  )
}

function tpsTone(value: number | undefined, target: number): 'good' | 'warn' | 'bad' | undefined {
  if (value === undefined || !Number.isFinite(value) || value <= 0) return undefined
  if (value >= target * 0.95) return 'good'
  if (value >= target * 0.9) return 'warn'
  return 'bad'
}

function msptTone(p95: number | undefined, maxIdeal: number): 'good' | 'warn' | 'bad' | undefined {
  if (p95 === undefined || !Number.isFinite(p95) || p95 <= 0) return undefined
  if (p95 <= maxIdeal * 0.5) return 'good'
  if (p95 <= maxIdeal) return 'warn'
  return 'bad'
}

function heapTone(used: number | undefined, max: number | undefined): 'good' | 'warn' | 'bad' | undefined {
  if (used === undefined || max === undefined || !Number.isFinite(used) || !Number.isFinite(max) || max <= 0) return undefined
  const ratio = used / max
  if (ratio >= 0.9) return 'bad'
  if (ratio >= 0.65) return 'warn'
  return 'good'
}

function MethodLabel({ method, showLine = false }: { method: { className: string; methodName: string; methodDesc?: string; lineNumber?: number }; showLine?: boolean }) {
  return (
    <span className="spk-methodLabel" title={methodTitle(method)}>
      <span className="spk-methodClass">{showLine && method.className ? `${method.className}` : shortClassName(method.className)}</span>
      {method.className !== '' && <span className="spk-methodDot">.</span>}
      <span className="spk-methodName">{method.methodName || 'unknown'}</span>
      {method.methodDesc && <span className="spk-methodDesc">{method.methodDesc}</span>}
      {showLine && method.lineNumber !== undefined && method.lineNumber > 0 && (
        <span className="spk-methodLine">:{method.lineNumber}</span>
      )}
    </span>
  )
}

function HotMethodRow({
  index,
  method,
  ratio,
  mode,
  t,
}: {
  index: number
  method: TopMethod | MethodAggregate
  ratio: number
  mode: number
  t: Translate
}) {
  return (
    <div className="spk-hotRow">
      <span className="spk-rank">{index + 1}</span>
      <div className="spk-hotBody">
        <div className="spk-hotBar" style={{ width: `${Math.max(1, Math.min(100, ratio))}%` }} />
        <div className="spk-hotText">
          <MethodLabel method={method} showLine />
        </div>
        <div className="spk-hotValue">
          <strong>{formatSampleValue(method.selfTimeMs, mode)}</strong>
          <span>{formatPercent(method.selfPercent)}</span>
        </div>
      </div>
    </div>
  )
}

function Facts({ items }: { items: Array<{ label: string; value: string }> }) {
  return (
    <div className="spk-facts">
      {items.map(item => (
        <div className="spk-fact" key={item.label}>
          <span className="spk-factLabel">{item.label}</span>
          <span className="spk-factValue" title={item.value}>{item.value}</span>
        </div>
      ))}
    </div>
  )
}

function OverviewTab({ loaded, t }: { loaded: LoadedReport; t: Translate }) {
  const model = loaded.report
  const metadata = model.metadata ?? {}
  const stats = metadata.platformStatistics ?? {}
  const tps = stats.tps
  const mspt = stats.mspt
  const heap = stats.memory?.heap
  const mode = metadata.samplerMode ?? 0
  const targetTps = tps?.gameTargetTps !== undefined && tps.gameTargetTps > 0 ? tps.gameTargetTps : 20
  const maxIdeal = mspt?.gameMaxIdealMspt !== undefined && mspt.gameMaxIdealMspt > 0 ? mspt.gameMaxIdealMspt : 50
  const heapRatio = heap?.used !== undefined && heap?.max !== undefined && heap.max > 0 ? heap.used / heap.max : 0
  const captured = formatDate(model.metadata.startTime ?? model.metadata.generatedTime)
  const facts: Array<{ label: string; value: string }> = []
  if (metadata.user?.name) facts.push({ label: t('metadata.user'), value: metadata.user.name })
  facts.push({ label: t('overview.captured'), value: captured })
  facts.push({ label: t('overview.sources'), value: String(loaded.summary.sourceCount ?? metadata.sources?.length ?? 0) })
  if (model.type === 'sampler') {
    facts.push({ label: t('overview.threads'), value: String(loaded.summary.threadCount ?? model.threads?.length ?? 0) })
    facts.push({ label: t('overview.nodes'), value: formatNumber(loaded.summary.nodeCount ?? model.nodes?.length ?? 0, 0) })
  } else if (model.type === 'heap') {
    facts.push({ label: t('heap.types'), value: formatNumber(loaded.summary.entryCount ?? model.entries?.length ?? 0, 0) })
  } else {
    facts.push({ label: t('overview.windows'), value: String(loaded.summary.windowCount ?? model.timeWindowStatistics?.length ?? 0) })
  }
  return (
    <div className="spk-overview">
      <div className="spk-overviewHead">
        <div className="spk-overviewTitle">{platformLabel(metadata.platform)}</div>
        <div className="spk-overviewSub">
          {reportTypeLabel(model.type, t)} · {loaded.sourceKind === 'local' && loaded.file !== undefined ? fileName(loaded.file) : loaded.reportId}
        </div>
      </div>
      <Facts items={facts} />
      <div className="spk-statsGrid">
        {tps !== undefined && (
          <StatCard
            label={t('overview.tps')}
            value={formatNumber(tps.last1m, 2)}
            caption={t('overview.tpsCaption', {
              first: t('overview.last5m'),
              a: formatNumber(tps.last5m, 2),
              second: t('overview.last15m'),
              b: formatNumber(tps.last15m, 2),
            })}
            tone={tpsTone(tps.last1m, targetTps)}
          />
        )}
        {mspt?.last1m !== undefined && (
          <StatCard
            label={t('overview.mspt')}
            value={`${formatNumber(mspt.last1m.mean, 2)} ms`}
            caption={t('overview.msptCaption', {
              window: t('overview.last1m'),
              p95: formatNumber(mspt.last1m.percentile95, 2),
            })}
            tone={msptTone(mspt.last1m.percentile95, maxIdeal)}
          />
        )}
        {heap !== undefined && (
          <StatCard
            label={t('overview.heap')}
            value={formatBytes(heap.used)}
            caption={
              heap.max !== undefined && heap.max > 0
                ? t('overview.heapCaptionMax', {
                    percent: formatPercent(heapRatio * 100, 1),
                    max: formatBytes(heap.max),
                  })
                : t('overview.heapCaptionCommitted', { size: formatBytes(heap.committed) })
            }
            tone={heapTone(heap.used, heap.max)}
          >
            {heap.max !== undefined && heap.max > 0 && <Meter ratio={heapRatio} tone={heapTone(heap.used, heap.max)} label={t('overview.heap')} />}
          </StatCard>
        )}
        {model.type === 'sampler' && (
          <StatCard
            label={t('overview.sampled')}
            value={formatDuration(loaded.summary.durationMs)}
            caption={t('overview.sampledCaption', {
              interval: formatSamplingInterval(metadata.interval, mode),
              ticks: formatNumber(metadata.numberOfTicks ?? 0, 0),
            })}
          />
        )}
        {model.type === 'heap' && (
          <>
            <StatCard label={t('heap.totalSize')} value={formatBytes(loaded.summary.heapBytes)} />
            <StatCard label={t('heap.instancesTotal')} value={formatNumber((model.entries ?? []).reduce((total, entry) => total + entry.instances, 0), 0)} />
          </>
        )}
        {model.type === 'health' && (
          <StatCard label={t('overview.windows')} value={String(loaded.summary.windowCount ?? model.timeWindowStatistics?.length ?? 0)} />
        )}
      </div>
      {model.type === 'sampler' && Array.isArray(loaded.summary.topMethods) && loaded.summary.topMethods.length > 0 && (
        <section className="spk-section">
          <h3 className="spk-sectionTitle">{t('overview.hotspots')}</h3>
          <div className="spk-hotList">
            {loaded.summary.topMethods.slice(0, 6).map((method, index) => (
              <HotMethodRow
                key={`${method.className}:${method.methodName}:${index}`}
                index={index}
                method={method}
                ratio={method.selfPercent / (loaded.summary.topMethods?.[0]?.selfPercent || 1) * 100}
                mode={mode}
                t={t}
              />
            ))}
          </div>
        </section>
      )}
      {model.type === 'heap' && Array.isArray(loaded.summary.topEntries) && loaded.summary.topEntries.length > 0 && (
        <section className="spk-section">
          <h3 className="spk-sectionTitle">{t('overview.heapTop')}</h3>
          <div className="spk-heapList">
            {loaded.summary.topEntries.slice(0, 5).map((entry, index) => (
              <div className="spk-heapRow" key={`${entry.type}:${index}`}>
                <span className="spk-rank">{index + 1}</span>
                <div className="spk-heapBody">
                  <div className="spk-heapBar" style={{ width: `${Math.max(1, Math.min(100, (entry.size / (loaded.summary.topEntries?.[0]?.size || 1)) * 100))}%` }} />
                  <div className="spk-heapName" title={entry.type}>{entry.type}</div>
                  <div className="spk-heapValue">
                    <strong>{formatBytes(entry.size)}</strong>
                    <span>{formatNumber(entry.instances, 0)}×</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function sortedNodes(nodes: SparkNode[], node: SparkNode): SparkNode[] {
  return node.children
    .map(id => nodes[id])
    .filter((child): child is SparkNode => child !== undefined)
    .sort((a, b) => b.time - a.time)
}

function initialExpanded(nodes: SparkNode[], thread: SparkThread): Set<number> {
  const expanded = new Set<number>()
  const roots = thread.children
    .map(id => nodes[id])
    .filter((node): node is SparkNode => node !== undefined)
    .sort((a, b) => b.time - a.time)
    .slice(0, 3)
  for (const root of roots) {
    expanded.add(root.id)
    const heavy = sortedNodes(nodes, root)[0]
    if (heavy !== undefined) expanded.add(heavy.id)
  }
  return expanded
}

function topLevels(nodes: SparkNode[], thread: SparkThread, levels: number): Set<number> {
  const ids = new Set<number>()
  const visit = (id: number, depth: number): void => {
    if (depth >= levels || ids.has(id)) return
    ids.add(id)
    const node = nodes[id]
    if (node === undefined) return
    for (const child of node.children) visit(child, depth + 1)
  }
  for (const root of thread.children) visit(root, 0)
  return ids
}

const MAX_VISIBLE_TREE_ROWS = 2500

function CallTree({
  nodes,
  thread,
  expanded,
  setExpanded,
  query,
  mode,
  t,
}: {
  nodes: SparkNode[]
  thread: SparkThread
  expanded: Set<number>
  setExpanded: React.Dispatch<React.SetStateAction<Set<number>>>
  query: string
  mode: number
  t: Translate
}) {
  const filter = query.trim().toLowerCase()
  const search = React.useMemo(() => {
    const ancestors = new Set<number>()
    const matches = new Set<number>()
    const onPath = new Set<number>()
    if (filter === '') return { ancestors, matches, onPath, hasMatches: true }
    const memo = new Map<number, boolean>()
    const hasMatch = (id: number): boolean => {
      const known = memo.get(id)
      if (known !== undefined) return known
      const node = nodes[id]
      if (node === undefined) {
        memo.set(id, false)
        return false
      }
      let found = methodTitle(node).toLowerCase().includes(filter)
      for (const child of node.children) {
        if (hasMatch(child)) found = true
      }
      memo.set(id, found)
      return found
    }
    for (const root of thread.children) hasMatch(root)
    const visited = new Set<number>()
    const collect = (id: number): void => {
      if (visited.has(id) || !hasMatch(id)) return
      visited.add(id)
      const node = nodes[id]
      if (node === undefined) return
      if (methodTitle(node).toLowerCase().includes(filter)) matches.add(id)
      for (const child of node.children) {
        if (hasMatch(child)) {
          ancestors.add(id)
          collect(child)
        }
      }
    }
    for (const root of thread.children) if (hasMatch(root)) collect(root)
    for (const id of ancestors) onPath.add(id)
    for (const id of matches) onPath.add(id)
    return { ancestors, matches, onPath, hasMatches: matches.size > 0 }
  }, [nodes, thread, filter])

  React.useEffect(() => {
    if (filter === '' || search.ancestors.size === 0) return
    setExpanded(current => {
      let next: Set<number> | undefined
      for (const id of search.ancestors) {
        if (current.has(id)) continue
        next ??= new Set(current)
        next.add(id)
      }
      return next ?? current
    })
  }, [filter, search, setExpanded])

  const result = React.useMemo(() => {
    const out: Array<{ node: SparkNode; depth: number; hasChildren: boolean; open: boolean; path: string; matched: boolean }> = []
    let truncated = false
    const visit = (id: number, depth: number, path: string): void => {
      const node = nodes[id]
      if (node === undefined) return
      if (out.length >= MAX_VISIBLE_TREE_ROWS) {
        truncated = true
        return
      }
      const hasChildren = node.children.length > 0
      const open = expanded.has(id)
      out.push({ node, depth, hasChildren, open, path, matched: filter !== '' && search.matches.has(id) })
      if (hasChildren && open) {
        for (const child of sortedNodes(nodes, node)) {
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true
            break
          }
          visit(child.id, depth + 1, `${path}/${child.id}`)
        }
      }
    }
    if (filter !== '') {
      const visitFiltered = (id: number, depth: number, path: string): void => {
        const node = nodes[id]
        if (node === undefined || !search.onPath.has(id)) return
        if (out.length >= MAX_VISIBLE_TREE_ROWS) {
          truncated = true
          return
        }
        out.push({ node, depth, hasChildren: false, open: true, path, matched: search.matches.has(id) })
        for (const child of sortedNodes(nodes, node)) {
          if (!search.onPath.has(child.id)) continue
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true
            break
          }
          visitFiltered(child.id, depth + 1, `${path}/${child.id}`)
        }
      }
      for (const rootId of thread.children) visitFiltered(rootId, 0, String(rootId))
    } else {
      for (const rootId of thread.children) visit(rootId, 0, String(rootId))
    }
    return { rows: out, truncated }
  }, [nodes, thread, expanded, filter, search.matches, search.onPath])

  if (filter !== '' && !search.hasMatches) return <p className="spk-emptyLine">{t('profiler.noMatches')}</p>
  if (result.rows.length === 0) return <p className="spk-emptyLine">{t('profiler.noData')}</p>
  const toggle = (id: number): void => {
    const next = new Set(expanded)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setExpanded(next)
  }
  return (
    <>
      <div className="spk-tree">
        {result.rows.map(({ node, depth, hasChildren, open, path, matched }) => {
          const percent = thread.time > 0 ? node.time / thread.time * 100 : 0
          return (
            <div className="spk-treeRow" key={path}>
              <span className="spk-treeIndent" style={{ width: `${Math.min(depth, 10) * 10}px` }} />
              {hasChildren ? (
                <button
                  type="button"
                  className="spk-treeToggle"
                  aria-expanded={open}
                  aria-label={`${open ? t('a11y.collapse') : t('a11y.expand')}: ${methodTitle(node)}`}
                  onClick={() => toggle(node.id)}
                >
                  <ChevronIcon open={open} size={13} />
                </button>
              ) : (
                <span className="spk-treeToggle spk-treeToggleSpacer" aria-hidden="true" />
              )}
              <div
                className={`spk-treeBody${hasChildren ? ' spk-treeBodyClickable' : ''}${matched ? ' spk-treeMatch' : ''}`}
                title={hasChildren && !open ? `${methodTitle(node)} — ${t('a11y.children', { count: node.children.length })}` : methodTitle(node)}
                onClick={hasChildren ? () => toggle(node.id) : undefined}
              >
                <div className="spk-treeBar" style={{ width: `${Math.max(0.6, Math.min(100, percent))}%` }} />
                <div className="spk-treeText">
                  <MethodLabel method={node} showLine />
                </div>
                <div className="spk-treeValue">
                  <strong>{formatSampleValue(node.time, mode)}</strong>
                  <span className="spk-muted">{formatPercent(percent)}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {result.truncated && <p className="spk-formHint">{t('profiler.treeTruncated')}</p>}
    </>
  )
}

function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  return (
    <div className="spk-search">
      <SearchIcon />
      <input
        className="spk-searchInput"
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={event => onChange(event.currentTarget.value)}
      />
    </div>
  )
}

function ProfilerTab({ loaded, t }: { loaded: LoadedReport; t: Translate }) {
  const nodes = loaded.report.nodes ?? []
  const threads = loaded.report.threads ?? []
  const [threadIndex, setThreadIndex] = React.useState(0)
  const [mode, setMode] = React.useState<'tree' | 'hot' | 'flame'>('tree')
  const [order, setOrder] = React.useState<'self' | 'total'>('self')
  const [query, setQuery] = React.useState('')
  const [expanded, setExpanded] = React.useState<Set<number>>(() => new Set())
  const threadSelectId = React.useId()
  const thread = threads[Math.min(threadIndex, Math.max(0, threads.length - 1))]
  const methods = React.useMemo(() => aggregateMethods(nodes, thread), [nodes, thread])
  const samplerMode = loaded.report.metadata.samplerMode ?? 0
  const allocation = isAllocationMode(samplerMode)

  React.useEffect(() => {
    setThreadIndex(0)
  }, [loaded.reportId])

  React.useEffect(() => {
    setMode('tree')
    setOrder('self')
    setQuery('')
  }, [loaded.reportId])

  React.useEffect(() => {
    setExpanded(thread === undefined ? new Set() : initialExpanded(nodes, thread))
  }, [loaded.reportId, threadIndex, nodes, thread])

  if (thread === undefined) {
    return <p className="spk-emptyLine">{t('profiler.noData')}</p>
  }
  const normalizedQuery = query.trim().toLowerCase()
  const filtered = normalizedQuery === ''
    ? methods
    : methods.filter(method =>
      `${method.className}.${method.methodName}${method.methodDesc}`.toLowerCase().includes(normalizedQuery),
    )
  const sorted = [...filtered].sort((a, b) =>
    order === 'self' ? b.selfTimeMs - a.selfTimeMs : b.totalTimeMs - a.totalTimeMs,
  )
  const maxValue = sorted[0]?.[order === 'self' ? 'selfTimeMs' : 'totalTimeMs'] || 1
  const expandTop = (): void => {
    setExpanded(current => {
      const next = new Set(current)
      for (const id of topLevels(nodes, thread, 2)) next.add(id)
      return next
    })
  }
  const collapseAll = (): void => {
    setExpanded(new Set())
    if (query !== '') setQuery('')
  }

  return (
    <div className="spk-profiler">
      <div className="spk-threadBar">
        {threads.length > 1 ? (
          <>
            <label className="spk-threadLabel" htmlFor={threadSelectId}>{t('profiler.thread')}</label>
            <select
              id={threadSelectId}
              className="spk-select"
              value={threadIndex}
              onChange={event => setThreadIndex(Number(event.currentTarget.value))}
            >
              {threads.map((item, index) => (
                <option key={`${item.name}:${index}`} value={index}>{item.name} · {formatSampleValue(item.time, samplerMode)}</option>
              ))}
            </select>
          </>
        ) : (
          <div className="spk-threadOnly">
            <span className="spk-threadLabel">{t('profiler.thread')}</span>
            <span className="spk-threadName" title={thread.name}>{thread.name}</span>
            <span className="spk-muted">{formatSampleValue(thread.time, samplerMode)}</span>
          </div>
        )}
      </div>
      <div className="spk-toolbar">
        <div className="spk-segment" role="group" aria-label={t('profiler.viewMode')}>
          <button
            type="button"
            className="spk-segBtn"
            data-active={mode === 'tree' ? 'true' : undefined}
            aria-pressed={mode === 'tree'}
            onClick={() => setMode('tree')}
          >
            {t('profiler.callTree')}
          </button>
          <button
            type="button"
            className="spk-segBtn"
            data-active={mode === 'hot' ? 'true' : undefined}
            aria-pressed={mode === 'hot'}
            onClick={() => setMode('hot')}
          >
            {t('profiler.hotMethods')}
          </button>
          <button
            type="button"
            className="spk-segBtn"
            data-active={mode === 'flame' ? 'true' : undefined}
            aria-pressed={mode === 'flame'}
            onClick={() => setMode('flame')}
          >
            {t('profiler.flameGraph')}
          </button>
        </div>
        {mode === 'hot' && (
          <div className="spk-segment" role="group" aria-label={t('profiler.sortBy')}>
            <button
              type="button"
            className="spk-segBtn"
              title={allocation ? t('profiler.selfAllocatedHint') : t('profiler.selfTimeHint')}
            data-active={order === 'self' ? 'true' : undefined}
            aria-pressed={order === 'self'}
            onClick={() => setOrder('self')}
          >
            {allocation ? t('profiler.selfAllocated') : t('profiler.selfTime')}
            </button>
            <button
              type="button"
            className="spk-segBtn"
              title={allocation ? t('profiler.totalAllocatedHint') : t('profiler.totalTimeHint')}
            data-active={order === 'total' ? 'true' : undefined}
            aria-pressed={order === 'total'}
            onClick={() => setOrder('total')}
          >
            {allocation ? t('profiler.totalAllocated') : t('profiler.totalTime')}
            </button>
          </div>
        )}
        {mode === 'tree' && <SearchInput value={query} onChange={setQuery} placeholder={t('profiler.searchPlaceholder')} />}
        {mode === 'hot' && (
          <SearchInput value={query} onChange={setQuery} placeholder={t('profiler.searchPlaceholder')} />
        )}
        {mode === 'tree' && (
          <span className="spk-treeActions">
            <button type="button" className="spk-textBtn" onClick={expandTop}>
              {t('profiler.expandTop')}
            </button>
            <button type="button" className="spk-textBtn" onClick={collapseAll} disabled={expanded.size === 0 && query === ''}>
              {t('profiler.collapseAll')}
            </button>
          </span>
        )}
      </div>
      {mode === 'tree' ? (
        <CallTree nodes={nodes} thread={thread} expanded={expanded} setExpanded={setExpanded} query={query} mode={samplerMode} t={t} />
      ) : mode === 'flame' ? (
        <FlameGraphView key={`${loaded.reportId}:${threadIndex}`} nodes={nodes} thread={thread} mode={samplerMode} t={t} />
      ) : (
        <div className="spk-methodList">
          {sorted.length === 0 && (
            <p className="spk-emptyLine">{methods.length === 0 ? t('profiler.noData') : t('profiler.noMatches')}</p>
          )}
          {sorted.slice(0, 250).map((method, index) => {
            const value = order === 'self' ? method.selfTimeMs : method.totalTimeMs
            const percent = order === 'self' ? method.selfPercent : method.totalPercent
            return (
              <div className="spk-methodRow" key={method.key}>
                <span className="spk-rank">{index + 1}</span>
                <div className="spk-methodBody">
                  <div
                    className="spk-methodBar"
                    style={{ width: `${Math.max(1, Math.min(100, (value / maxValue) * 100))}%` }}
                  />
                  <div className="spk-methodText">
                    <div className="spk-methodNameRow">
                      <span className="spk-methodName">{method.methodName || 'unknown'}</span>
                      {method.methodDesc && <span className="spk-methodDesc">{method.methodDesc}</span>}
                    </div>
                    <div className="spk-methodClass" title={methodTitle(method)}>
                      {method.className}{method.lineNumber > 0 ? `:${method.lineNumber}` : ''}
                    </div>
                  </div>
                  <div className="spk-methodValue">
                    <strong>{formatSampleValue(value, samplerMode)}</strong>
                    <span>{formatPercent(percent)}</span>
                  </div>
                </div>
              </div>
            )
          })}
          {sorted.length > 250 && <p className="spk-formHint">{t('profiler.truncatedMethods')}</p>}
        </div>
      )}
    </div>
  )
}

const FLAME_ROW_HEIGHT = 20
const FLAME_RECT_HEIGHT = 18

function useElementWidth<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState(0)
  React.useEffect(() => {
    const element = ref.current
    if (element === null) return
    const measure = (): void => {
      setWidth(Math.max(0, Math.floor(element.getBoundingClientRect().width)))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [ref, width]
}

function FlameGraphView({
  nodes,
  thread,
  mode,
  t,
}: {
  nodes: SparkNode[]
  thread: SparkThread
  mode: number
  t: Translate
}) {
  const [zoomPath, setZoomPath] = React.useState<number[]>([])
  const [selectedId, setSelectedId] = React.useState<number | null>(null)
  const [boxRef, width] = useElementWidth<HTMLDivElement>()
  const zoomNode = zoomPath.length > 0 ? zoomPath[zoomPath.length - 1] : undefined
  const zoomTotalTime = zoomNode === undefined ? thread.time : (nodes[zoomNode]?.time ?? 0)

  const layout = React.useMemo(() => {
    const rootIds = zoomNode === undefined ? thread.children : [zoomNode]
    return layoutFlameGraph(nodes, rootIds, zoomTotalTime, width)
  }, [nodes, thread, zoomNode, zoomTotalTime, width])

  const selected = selectedId !== null ? nodes[selectedId] : undefined
  const selectedSelf = selected === undefined
    ? 0
    : Math.max(0, selected.time - selected.children.reduce((total, id) => total + (nodes[id]?.time ?? 0), 0))
  const svgHeight = Math.max(FLAME_ROW_HEIGHT, (layout.maxDepth + 1) * FLAME_ROW_HEIGHT + 2)

  return (
    <div className="spk-flame">
      <div className="spk-flameCrumbs" aria-label={t('profiler.flameGraph')}>
        <button
          type="button"
          className="spk-crumb"
          data-current={zoomPath.length === 0 ? 'true' : undefined}
          aria-current={zoomPath.length === 0 ? 'true' : undefined}
          onClick={() => setZoomPath([])}
        >
          {t('profiler.flameAll')}
        </button>
        {zoomPath.map((id, index) => (
          <React.Fragment key={`${id}:${index}`}>
            <span className="spk-crumbSep" aria-hidden="true">/</span>
            <button
              type="button"
              className="spk-crumb"
              title={nodes[id] === undefined ? undefined : methodTitle(nodes[id])}
              aria-current={index === zoomPath.length - 1 ? 'true' : undefined}
              onClick={() => setZoomPath(zoomPath.slice(0, index + 1))}
            >
              {nodes[id]?.methodName || 'unknown'}
            </button>
          </React.Fragment>
        ))}
      </div>
      <div className="spk-flameBox" ref={boxRef}>
        {width > 0 && layout.frames.length > 0 && (
          <svg
            className="spk-flameSvg"
            width={width}
            height={svgHeight}
            viewBox={`0 0 ${width} ${svgHeight}`}
            role="group"
            aria-label={t('profiler.flameGraph')}
          >
            {layout.frames.map(frame => {
              const node = nodes[frame.nodeId]
              if (node === undefined) return null
              const isZoomRoot = zoomNode !== undefined && frame.nodeId === zoomNode
              const canZoom = node.children.length > 0 && !isZoomRoot
              let label = node.methodName || 'unknown'
              if (frame.width > 150 && node.className !== '') label = `${shortClassName(node.className)}.${label}`
              const maxChars = Math.floor((frame.width - 7) / 5.5)
              if (maxChars < 2) label = ''
              else if (label.length > maxChars) label = `${label.slice(0, Math.max(1, maxChars - 1))}…`
              const y = frame.depth * FLAME_ROW_HEIGHT
              const activate = (): void => {
                setSelectedId(node.id)
                if (canZoom) setZoomPath(current => [...current, node.id])
              }
              const frameValue = formatSampleValue(frame.timeMs, mode)
              const framePercent = formatPercent(frame.percent)
              return (
                <g
                  key={frame.key}
                  className="spk-flameFrame"
                  transform={`translate(${frame.x} ${y})`}
                  data-zoom={canZoom ? 'true' : undefined}
                  data-root={isZoomRoot ? 'true' : undefined}
                  role="button"
                  tabIndex={frame.width >= 36 ? 0 : -1}
                  aria-label={`${methodTitle(node)} — ${frameValue} (${framePercent})`}
                  onClick={activate}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      activate()
                    }
                  }}
                >
                  <title>{`${methodTitle(node)} — ${frameValue} (${framePercent})`}</title>
                  <rect
                    className={`spk-flameRect spk-flameTone${frame.depth % 4}`}
                    width={Math.max(0, frame.width)}
                    height={FLAME_RECT_HEIGHT}
                    rx={2}
                  />
                  {label !== '' && (
                    <text className="spk-flameText" x={4} y={FLAME_RECT_HEIGHT - 5}>
                      {label}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        )}
        {width > 0 && layout.frames.length === 0 && <p className="spk-emptyLine">{t('profiler.noData')}</p>}
      </div>
      {layout.truncated && <p className="spk-formHint">{t('profiler.flameTruncated')}</p>}
      {selected !== undefined ? (
        <div className="spk-frameInfo">
          <div className="spk-sectionTitle">{t('profiler.selectedFrame')}</div>
          <div className="spk-frameMethod">
            <MethodLabel method={selected} showLine />
          </div>
          <div className="spk-frameStats">
            {t('profiler.frameStats', {
              total: formatSampleValue(selected.time, mode),
              percent: formatPercent(zoomTotalTime > 0 ? selected.time / zoomTotalTime * 100 : 0),
              self: formatSampleValue(selectedSelf, mode),
            })}
          </div>
        </div>
      ) : (
        <p className="spk-formHint">{t('profiler.flameHint')}</p>
      )}
    </div>
  )
}

function HeapTab({ loaded, t }: { loaded: LoadedReport; t: Translate }) {
  const entries = loaded.report.entries ?? []
  const [query, setQuery] = React.useState('')
  React.useEffect(() => {
    setQuery('')
  }, [loaded.reportId])
  const sorted = React.useMemo(() => [...entries].sort((a, b) => b.size - a.size), [entries])
  const filtered = query === '' ? sorted : sorted.filter(entry => entry.type.toLowerCase().includes(query.toLowerCase()))
  const max = sorted[0]?.size || 1
  return (
    <div className="spk-heap">
      <div className="spk-toolbar">
        <SearchInput value={query} onChange={setQuery} placeholder={t('heap.searchPlaceholder')} />
      </div>
      {filtered.length === 0 && <p className="spk-emptyLine">{entries.length === 0 ? t('metadata.empty') : t('heap.noMatches')}</p>}
      {filtered.length > 400 && <p className="spk-formHint">{t('heap.truncated')}</p>}
      <div className="spk-heapTableHead">
        <span />
        <span>{t('heap.type')}</span>
        <span>{t('heap.size')}</span>
      </div>
      <div className="spk-heapList">
        {filtered.slice(0, 400).map((entry: SparkHeapEntry, index: number) => (
          <div className="spk-heapRow" key={`${entry.type}:${index}`}>
            <span className="spk-rank">{index + 1}</span>
            <div className="spk-heapBody">
              <div
                className="spk-heapBar"
                style={{ width: `${Math.max(1, Math.min(100, (entry.size / max) * 100))}%` }}
              />
              <div className="spk-heapName" title={entry.type}>{entry.type}</div>
              <div className="spk-heapValue">
                <strong>{formatBytes(entry.size)}</strong>
                <span>{formatNumber(entry.instances, 0)}×</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function HealthTab({ loaded, t }: { loaded: LoadedReport; t: Translate }) {
  const windows = loaded.report.timeWindowStatistics ?? []
  if (windows.length === 0) return <p className="spk-emptyLine">{t('metadata.empty')}</p>
  return (
    <div className="spk-windows">
      {windows.map((window: SparkWindowStatistics, index: number) => (
        <div className="spk-windowCard" key={`${window.key}:${index}`}>
          <div className="spk-windowHead">
            <span>{t('overview.window')} {index + 1}</span>
            <span className="spk-muted">{formatDuration(window.duration)}</span>
          </div>
          <div className="spk-windowStats">
            <span><b>{t('overview.tps')}</b> {formatNumber(window.tps, 2)}</span>
            <span><b>{t('overview.mspt')}</b> {formatNumber(window.msptMedian, 2)} / {formatNumber(window.msptMax, 2)} ms</span>
            <span><b>{t('overview.players')}</b> {formatNumber(window.players, 0)}</span>
            <span><b>{t('overview.entities')}</b> {formatNumber(window.entities, 0)}</span>
            <span><b>{t('health.windowTicks')}</b> {formatNumber(window.ticks, 0)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function CollapsibleSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  return (
    <section className="spk-collapsible">
      <button type="button" className="spk-collapsibleHead" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <ChevronIcon open={open} size={13} />
        <span>{title}</span>
      </button>
      {open && <div className="spk-collapsibleBody">{children}</div>}
    </section>
  )
}

function KeyValues({ rows }: { rows: Array<{ label: string; value: string }> }) {
  if (rows.length === 0) return null
  return (
    <dl className="spk-kv">
      {rows.map(row => (
        <div className="spk-kvRow" key={row.label}>
          <dt>{row.label}</dt>
          <dd title={row.value}>{row.value || '—'}</dd>
        </div>
      ))}
    </dl>
  )
}

function MetadataBlock({ title, rows, t }: { title: string; rows: Array<{ label: string; value: string }>; t: Translate }) {
  const visible = rows.filter(row => row.value !== '')
  if (visible.length === 0) return null
  return (
    <section className="spk-section">
      <h3 className="spk-sectionTitle">{title}</h3>
      <KeyValues rows={visible} />
    </section>
  )
}

function windowsRows(windows: SparkWindowStatistics[], t: Translate): Array<{ label: string; value: string }> {
  return windows.map((window, index) => ({
    label: `${t('overview.window')} ${index + 1}${window.duration !== undefined ? ` · ${formatDuration(window.duration)}` : ''}`,
    value: [
      window.ticks !== undefined ? `${t('health.windowTicks')} ${formatNumber(window.ticks, 0)}` : undefined,
      window.tps !== undefined ? `TPS ${formatNumber(window.tps, 2)}` : undefined,
      window.msptMedian !== undefined ? `MSPT ${formatNumber(window.msptMedian, 2)} ms` : undefined,
      window.players !== undefined ? `${t('overview.players')} ${window.players}` : undefined,
      window.entities !== undefined ? `${t('overview.entities')} ${window.entities}` : undefined,
    ].filter(Boolean).join(' · '),
  }))
}

function initialMergedExpanded(roots: MergedStackNode[]): Set<number> {
  const expanded = new Set<number>()
  for (const root of roots.slice(0, 3)) {
    expanded.add(root.id)
    const heavy = root.children[0]
    if (heavy !== undefined) expanded.add(heavy.id)
  }
  return expanded
}

function topLevelsMerged(roots: MergedStackNode[], levels: number): Set<number> {
  const ids = new Set<number>()
  const visit = (node: MergedStackNode, depth: number): void => {
    if (depth >= levels || ids.has(node.id)) return
    ids.add(node.id)
    for (const child of node.children) visit(child, depth + 1)
  }
  for (const root of roots) visit(root, 0)
  return ids
}

function MergedCallTree({
  roots,
  totalTimeMs,
  mode,
  t,
}: {
  roots: MergedStackNode[]
  totalTimeMs: number
  mode: number
  t: Translate
}) {
  const [expanded, setExpanded] = React.useState<Set<number>>(() => initialMergedExpanded(roots))
  const [query, setQuery] = React.useState('')
  const filter = query.trim().toLowerCase()
  const search = React.useMemo(() => {
    const matches = new Set<number>()
    const onPath = new Set<number>()
    if (filter === '') return { matches, onPath, hasMatches: true }
    const memo = new Map<number, boolean>()
    const hasMatch = (node: MergedStackNode): boolean => {
      const known = memo.get(node.id)
      if (known !== undefined) return known
      let found = methodTitle(node).toLowerCase().includes(filter)
      for (const child of node.children) {
        if (hasMatch(child)) found = true
      }
      memo.set(node.id, found)
      return found
    }
    const collect = (node: MergedStackNode): void => {
      if (!hasMatch(node)) return
      if (methodTitle(node).toLowerCase().includes(filter)) matches.add(node.id)
      for (const child of node.children) {
        if (hasMatch(child)) {
          onPath.add(node.id)
          collect(child)
        }
      }
    }
    for (const root of roots) if (hasMatch(root)) collect(root)
    for (const id of matches) onPath.add(id)
    return { matches, onPath, hasMatches: matches.size > 0 }
  }, [filter, roots])
  const result = React.useMemo(() => {
    const out: Array<{ node: MergedStackNode; depth: number; hasChildren: boolean; open: boolean; path: string; matched: boolean }> = []
    let truncated = false
    const visit = (node: MergedStackNode, depth: number, path: string): void => {
      if (out.length >= MAX_VISIBLE_TREE_ROWS) {
        truncated = true
        return
      }
      const hasChildren = node.children.length > 0
      const open = expanded.has(node.id)
      out.push({ node, depth, hasChildren, open, path, matched: filter !== '' && search.matches.has(node.id) })
      if (hasChildren && open) {
        for (const child of node.children) {
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true
            break
          }
          visit(child, depth + 1, `${path}/${child.id}`)
        }
      }
    }
    if (filter !== '') {
      const visitFiltered = (node: MergedStackNode, depth: number, path: string): void => {
        if (!search.onPath.has(node.id)) return
        if (out.length >= MAX_VISIBLE_TREE_ROWS) {
          truncated = true
          return
        }
        out.push({ node, depth, hasChildren: false, open: true, path, matched: search.matches.has(node.id) })
        for (const child of node.children) {
          if (!search.onPath.has(child.id)) continue
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true
            break
          }
          visitFiltered(child, depth + 1, `${path}/${child.id}`)
        }
      }
      for (const root of roots) visitFiltered(root, 0, String(root.id))
    } else {
      for (const root of roots) {
        if (out.length >= MAX_VISIBLE_TREE_ROWS) {
          truncated = true
          break
        }
        visit(root, 0, String(root.id))
      }
    }
    return { rows: out, truncated }
  }, [roots, expanded, filter, search.matches, search.onPath])

  if (roots.length === 0) return <p className="spk-emptyLine">{t('mods.noStacks')}</p>
  const toggle = (id: number): void => {
    const next = new Set(expanded)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setExpanded(next)
  }
  const expandTop = (): void => {
    setExpanded(current => {
      const next = new Set(current)
      for (const id of topLevelsMerged(roots, 2)) next.add(id)
      return next
    })
  }
  const collapseAll = (): void => {
    setExpanded(new Set())
    if (query !== '') setQuery('')
  }
  return (
    <>
      <div className="spk-toolbar">
        <SearchInput value={query} onChange={setQuery} placeholder={t('profiler.searchPlaceholder')} />
        <span className="spk-treeActions">
          <button type="button" className="spk-textBtn" onClick={expandTop}>
            {t('profiler.expandTop')}
          </button>
          <button
            type="button"
            className="spk-textBtn"
            onClick={collapseAll}
            disabled={expanded.size === 0 && query === ''}
          >
            {t('profiler.collapseAll')}
          </button>
        </span>
      </div>
      {filter !== '' && !search.hasMatches ? (
        <p className="spk-emptyLine">{t('profiler.noMatches')}</p>
      ) : (
        <div className="spk-tree">
          {result.rows.map(({ node, depth, hasChildren, open, path, matched }) => {
            const percent = totalTimeMs > 0 ? node.timeMs / totalTimeMs * 100 : 0
            return (
              <div className="spk-treeRow" key={path}>
                <span className="spk-treeIndent" style={{ width: `${Math.min(depth, 10) * 10}px` }} />
                {hasChildren ? (
                  <button
                    type="button"
                    className="spk-treeToggle"
                    aria-expanded={open}
                    aria-label={`${open ? t('a11y.collapse') : t('a11y.expand')}: ${methodTitle(node)}`}
                    onClick={() => toggle(node.id)}
                  >
                    <ChevronIcon open={open} size={13} />
                  </button>
                ) : (
                  <span className="spk-treeToggle spk-treeToggleSpacer" aria-hidden="true" />
                )}
                <div
                  className={`spk-treeBody${hasChildren ? ' spk-treeBodyClickable' : ''}${matched ? ' spk-treeMatch' : ''}`}
                  title={hasChildren && !open ? `${methodTitle(node)} — ${t('a11y.children', { count: node.children.length })}` : methodTitle(node)}
                  onClick={hasChildren ? () => toggle(node.id) : undefined}
                >
                  <div className="spk-treeBar" style={{ width: `${Math.max(0.6, Math.min(100, percent))}%` }} />
                  <div className="spk-treeText">
                    <MethodLabel method={node} showLine />
                  </div>
                  <div className="spk-treeValue">
                    <strong>{formatSampleValue(node.timeMs, mode)}</strong>
                    <span className="spk-muted">{formatPercent(percent)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
      {result.truncated && <p className="spk-formHint">{t('profiler.treeTruncated')}</p>}
    </>
  )
}

const NON_MOD_SOURCE_IDS = new Set(['minecraft', 'java'])

function ModsTab({ loaded, t }: { loaded: LoadedReport; t: Translate }) {
  const model = loaded.report
  const nodes = model.nodes ?? []
  const threads = model.threads ?? []
  const metadata = model.metadata ?? {}
  const samplerMode = metadata.samplerMode ?? 0
  const [query, setQuery] = React.useState('')
  const [selectedId, setSelectedId] = React.useState<string | null>(null)
  const sourceInfo = React.useMemo(() => {
    const map = new Map<string, NonNullable<SparkMetadata['sources']>[number]>()
    for (const source of metadata.sources ?? []) map.set(source.id.toLowerCase(), source)
    return map
  }, [metadata.sources])
  const summary = React.useMemo(() => collectModStacks(nodes, threads, {
    classSources: model.classSources,
    methodSources: model.methodSources,
    lineSources: model.lineSources,
  }), [nodes, threads, model.classSources, model.methodSources, model.lineSources])
  const selected = summary.sources.find(source => source.id === selectedId) ?? summary.sources[0]
  const selectedInfo = selected === undefined ? undefined : sourceInfo.get(selected.id.toLowerCase())
  const merged = React.useMemo(() => selected === undefined ? null : buildMergedStackTree(nodes, selected.roots), [nodes, selected])
  const normalized = query.trim().toLowerCase()
  const visible = summary.sources.filter(source => {
    if (normalized === '') return true
    const info = sourceInfo.get(source.id.toLowerCase())
    return source.id.toLowerCase().includes(normalized)
      || (info?.name ?? '').toLowerCase().includes(normalized)
  })
  const unusedSources = (metadata.sources ?? []).filter(source => {
    if (source.builtIn || NON_MOD_SOURCE_IDS.has(source.id.toLowerCase())) return false
    return !summary.sources.some(mod => mod.id.toLowerCase() === source.id.toLowerCase())
  })
  const hasMappings = Object.keys(model.classSources ?? {}).length > 0
    || Object.keys(model.methodSources ?? {}).length > 0
    || Object.keys(model.lineSources ?? {}).length > 0

  React.useEffect(() => {
    setQuery('')
    setSelectedId(null)
  }, [loaded.reportId])
  React.useEffect(() => {
    setSelectedId(current => {
      if (summary.sources.length === 0) return null
      if (current !== null && summary.sources.some(source => source.id === current)) return current
      return summary.sources[0].id
    })
  }, [summary])
  React.useEffect(() => {
    if (visible.length === 0) return
    setSelectedId(current => {
      if (current !== null && visible.some(source => source.id === current)) return current
      return visible[0].id
    })
  }, [normalized, summary])

  const totalPercent = (value: number): number => summary.totalTimeMs > 0 ? value / summary.totalTimeMs * 100 : 0
  return (
    <div className="spk-mods">
      <p className="spk-formHint">{t('mods.hint')}</p>
      <div className="spk-statsGrid">
        <StatCard label={t('mods.totalTime')} value={formatSampleValue(summary.totalTimeMs, samplerMode)} />
        <StatCard
          label={t('mods.modsWithSamples')}
          value={formatNumber(summary.sources.length, 0)}
        />
      </div>
      {summary.sources.length === 0 ? (
        <p className="spk-emptyLine">{hasMappings ? t('mods.noSampledMods') : t('mods.noSources')}</p>
      ) : (
        <>
          <section className="spk-section">
            <h3 className="spk-sectionTitle">{t('mods.title')}</h3>
            <div className="spk-toolbar">
              <SearchInput value={query} onChange={setQuery} placeholder={t('mods.searchPlaceholder')} />
            </div>
            <div className="spk-modList" role="group" aria-label={t('mods.title')}>
              {visible.length === 0 && <p className="spk-emptyLine">{t('mods.noMatches')}</p>}
              {visible.map(source => {
                const info = sourceInfo.get(source.id.toLowerCase())
                const isSelected = selected !== undefined && selected.id === source.id
                return (
                  <button
                    key={source.id}
                    type="button"
                    className="spk-modRowBtn"
                    aria-pressed={isSelected}
                    data-selected={isSelected ? 'true' : undefined}
                    onClick={() => setSelectedId(source.id)}
                  >
                    <span className="spk-modBody">
                      <span
                        className="spk-modBar"
                        style={{ width: `${Math.max(1, Math.min(100, totalPercent(source.totalTimeMs)))}%` }}
                      />
                      <span className="spk-modText">
                        <span className="spk-modName">{info?.name ?? source.id}</span>
                        {info?.version !== undefined && info.version !== '' && (
                          <span className="spk-modVersion">{info.version}</span>
                        )}
                      </span>
                      <span className="spk-modValue">
                        <strong>{formatSampleValue(source.totalTimeMs, samplerMode)}</strong>
                        <span>{formatPercent(totalPercent(source.totalTimeMs))}</span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
          {selected !== undefined && (
            <section className="spk-modDetail">
              <h3 className="spk-sectionTitle">
                {t('mods.topStacks', { name: selectedInfo?.name ?? selected.id })}
              </h3>
              <p className="spk-formHint">{t('mods.mergeHint')}</p>
              {merged?.truncated === true && <p className="spk-formHint">{t('mods.mergedTruncated')}</p>}
              {merged !== null && (
                <MergedCallTree
                  key={`${loaded.reportId}:${selected.id}`}
                  roots={merged.roots}
                  totalTimeMs={selected.totalTimeMs}
                  mode={samplerMode}
                  t={t}
                />
              )}
            </section>
          )}
        </>
      )}
      {hasMappings && unusedSources.length > 0 && (
        <CollapsibleSection
          title={`${t('mods.installedNotSampled')} (${unusedSources.length})`}
          defaultOpen={unusedSources.length <= 8}
        >
          <div className="spk-sourceList">
            {unusedSources.map(source => (
              <div className="spk-sourceRow" key={source.id}>
                <span className="spk-sourceName" title={source.id}>{source.name}</span>
                <span className="spk-sourceVersion">{source.version || '—'}</span>
              </div>
            ))}
          </div>
        </CollapsibleSection>
      )}
    </div>
  )
}

function MetadataTab({ loaded, t }: { loaded: LoadedReport; t: Translate }) {
  const metadata = loaded.report.metadata ?? {}
  const stats = metadata.platformStatistics ?? {}
  const system = metadata.systemStatistics ?? {}
  const samplerMode = metadata.samplerMode ?? 0
  const profileRows: Array<{ label: string; value: string }> = [
    { label: t('metadata.user'), value: metadata.user?.name ?? '' },
    { label: t('metadata.startTime'), value: formatDate(metadata.startTime) },
    { label: t('metadata.endTime'), value: metadata.endTime !== undefined ? formatDate(metadata.endTime) : '' },
    { label: t('metadata.duration'), value: loaded.summary.durationMs !== undefined ? formatDuration(loaded.summary.durationMs) : '' },
    { label: t('metadata.interval'), value: metadata.interval !== undefined ? formatSamplingInterval(metadata.interval, samplerMode) : '' },
    { label: t('metadata.ticks'), value: metadata.numberOfTicks !== undefined ? String(metadata.numberOfTicks) : '' },
    {
      label: t('metadata.mode'),
      value: metadata.samplerMode !== undefined ? t(`mode.${metadata.samplerMode}`) : '',
    },
    {
      label: t('metadata.engine'),
      value: metadata.samplerEngine !== undefined
        ? `${t(`engine.${metadata.samplerEngine}`)}${metadata.samplerEngineVersion ? ` ${metadata.samplerEngineVersion}` : ''}`
        : '',
    },
    { label: t('metadata.comment'), value: metadata.comment ?? '' },
  ]
  const platformRows: Array<{ label: string; value: string }> = [
    { label: t('overview.platform'), value: metadata.platform?.name ?? '' },
    { label: t('metadata.platformVersion'), value: metadata.platform?.version ?? '' },
    { label: t('metadata.gameVersion'), value: metadata.platform?.minecraftVersion ?? '' },
    { label: t('metadata.sparkVersion'), value: metadata.platform?.sparkVersion !== undefined ? String(metadata.platform.sparkVersion) : '' },
  ]
  const statsRows: Array<{ label: string; value: string }> = [
    { label: `${t('overview.tps')} (${t('overview.last1m')} / ${t('overview.last5m')} / ${t('overview.last15m')})`, value: stats.tps ? `${formatNumber(stats.tps.last1m, 2)} / ${formatNumber(stats.tps.last5m, 2)} / ${formatNumber(stats.tps.last15m, 2)}` : '' },
    { label: `${t('overview.mspt')} (${t('overview.last1m')})`, value: stats.mspt?.last1m ? `${t('metadata.mean')} ${formatNumber(stats.mspt.last1m.mean, 2)} · ${t('metadata.p95')} ${formatNumber(stats.mspt.last1m.percentile95, 2)} · ${t('metadata.max')} ${formatNumber(stats.mspt.last1m.max, 2)} ms` : '' },
    { label: `${t('overview.mspt')} (${t('overview.last5m')})`, value: stats.mspt?.last5m ? `${t('metadata.mean')} ${formatNumber(stats.mspt.last5m.mean, 2)} · ${t('metadata.p95')} ${formatNumber(stats.mspt.last5m.percentile95, 2)} · ${t('metadata.max')} ${formatNumber(stats.mspt.last5m.max, 2)} ms` : '' },
    { label: t('overview.heap'), value: stats.memory?.heap ? `${formatBytes(stats.memory.heap.used)} / ${formatBytes(stats.memory.heap.max)}` : '' },
    { label: t('overview.heapNon'), value: stats.memory?.nonHeap ? `${formatBytes(stats.memory.nonHeap.used)} / ${formatBytes(stats.memory.nonHeap.max)}` : '' },
    { label: t('overview.players'), value: stats.playerCount !== undefined ? String(stats.playerCount) : '' },
    { label: t('overview.entities'), value: stats.world?.totalEntities !== undefined ? String(stats.world.totalEntities) : '' },
    { label: t('metadata.onlineMode'), value: stats.onlineMode !== undefined ? t(`onlineMode.${stats.onlineMode}`) : '' },
    { label: t('metadata.uptime'), value: stats.uptime !== undefined ? formatDuration(stats.uptime) : '' },
  ]
  const systemRows: Array<{ label: string; value: string }> = [
    { label: t('metadata.java'), value: system.java?.version ?? system.jvm?.version ?? '' },
    { label: t('metadata.os'), value: [system.os?.name, system.os?.version, system.os?.arch].filter(Boolean).join(' · ') },
    { label: t('metadata.cpu'), value: system.cpu?.threads !== undefined ? String(system.cpu.threads) : '' },
    { label: t('metadata.cpuModel'), value: system.cpu?.modelName ?? '' },
    { label: t('metadata.physical'), value: system.memory?.physical ? `${formatBytes(system.memory.physical.used)} / ${formatBytes(system.memory.physical.total)}` : '' },
    { label: t('metadata.swap'), value: system.memory?.swap ? `${formatBytes(system.memory.swap.used)} / ${formatBytes(system.memory.swap.total)}` : '' },
    { label: t('metadata.disk'), value: system.disk ? `${formatBytes(system.disk.used)} / ${formatBytes(system.disk.total)}` : '' },
    { label: t('metadata.uptime'), value: system.uptime !== undefined ? formatDuration(system.uptime) : '' },
  ]
  const gcRows = Object.entries(system.gc ?? metadata.platformStatistics?.gc ?? {})
    .filter(([, value]) => value && (value.total !== undefined || value.avgTime !== undefined))
    .map(([name, value]) => ({
      label: name,
      value: [
        value.total !== undefined ? `${value.total} ${value.total === 1 ? t('metadata.collection') : t('metadata.collections')}` : '',
        value.avgTime !== undefined ? `${t('metadata.avg')} ${formatNumber(value.avgTime, 2)} ms` : '',
        value.avgFrequency !== undefined ? `${t('metadata.every')} ${formatDuration(value.avgFrequency)}` : '',
      ].filter(Boolean).join(' · '),
    }))
  const extraRows = Object.entries(metadata.extraPlatformMetadata ?? {}).map(([key, value]) => ({ label: key, value: formatValue(value) }))
  const configRows = Object.entries(metadata.serverConfigurations ?? {}).map(([key, value]) => ({ label: key, value: formatValue(value) }))
  const sources = metadata.sources ?? []
  const windows = loaded.report.timeWindowStatistics ?? []
  return (
    <div className="spk-metadata">
      <MetadataBlock title={t('metadata.profile')} rows={profileRows} t={t} />
      <MetadataBlock title={t('metadata.platform')} rows={platformRows} t={t} />
      <MetadataBlock title={t('metadata.statistics')} rows={statsRows} t={t} />
      <MetadataBlock title={t('metadata.system')} rows={systemRows} t={t} />
      {gcRows.length > 0 && (
        <section className="spk-section">
          <h3 className="spk-sectionTitle">{t('metadata.gc')}</h3>
          <KeyValues rows={gcRows} />
        </section>
      )}
      {windows.length > 0 && (
        <CollapsibleSection title={`${t('metadata.windows')} (${windows.length})`} defaultOpen={windows.length <= 4}>
          <KeyValues rows={windowsRows(windows, t)} />
        </CollapsibleSection>
      )}
      {sources.length > 0 && (
        <CollapsibleSection title={`${t('metadata.sources')} (${sources.length})`} defaultOpen={sources.length <= 12}>
          <div className="spk-sourceList">
            {sources.map(source => (
              <div className="spk-sourceRow" key={source.id}>
                <span className="spk-sourceName" title={source.id}>{source.name}</span>
                <span className="spk-sourceVersion">{source.version || '—'}</span>
              </div>
            ))}
          </div>
        </CollapsibleSection>
      )}
      {configRows.length > 0 && (
        <CollapsibleSection title={`${t('metadata.config')} (${configRows.length})`}>
          <KeyValues rows={configRows} />
        </CollapsibleSection>
      )}
      {extraRows.length > 0 && (
        <CollapsibleSection title={`${t('metadata.extra')} (${extraRows.length})`}>
          <KeyValues rows={extraRows} />
        </CollapsibleSection>
      )}
    </div>
  )
}

/** The right-sidebar page body for a spark report. */
export function SparkPane({
  t,
  useTabInfo,
  sessionId,
}: {
  t: Translate
  useTabInfo: () => {
    tab?: {
      navigation?: { params?: unknown; revision?: number }
      actions?: {
        bindCommands?: (commands: { refresh: () => void }) => () => void
        openTab?: (kind: string, options?: { params?: unknown; revealIfOpened?: boolean }) => void
      }
    }
  }
  sessionId?: string
}) {
  const tabInfo = useTabInfo()
  const navigation = tabInfo?.tab?.navigation
  const params = navigation?.params
  const paramReportId = typeof (params as { reportId?: unknown } | undefined)?.reportId === 'string'
    ? (params as { reportId: string }).reportId
    : undefined
  const navigationRevision = typeof navigation?.revision === 'number' ? navigation.revision : 0
  const session = typeof sessionId === 'string' ? sessionId : ''
  const tabActions = tabInfo?.tab?.actions

  const [phase, setPhase] = React.useState<Phase>('booting')
  const [report, setReport] = React.useState<LoadedReport | null>(null)
  const [reportError, setReportError] = React.useState<ViewError | null>(null)
  const [paneTab, setPaneTab] = React.useState<PaneTab>('overview')
  const [formOpen, setFormOpen] = React.useState(false)
  const [url, setUrl] = React.useState('')
  const [formError, setFormError] = React.useState<ViewError | null>(null)
  const [formBusy, setFormBusy] = React.useState(false)
  const sequence = React.useRef(0)
  const reportAbort = React.useRef<AbortController | null>(null)
  const formAbort = React.useRef<AbortController | null>(null)
  const booted = React.useRef(false)

  const beginLoad = React.useCallback(async (
    loader: (signal: AbortSignal) => Promise<LoadedReport | null>,
    options: { clearOnError?: boolean } = {},
  ) => {
    const current = ++sequence.current
    reportAbort.current?.abort()
    const controller = new AbortController()
    reportAbort.current = controller
    setPhase('loading')
    setReportError(null)
    try {
      const next = await loader(controller.signal)
      if (controller.signal.aborted || current !== sequence.current) return
      if (next === null) {
        setReport(null)
        setPhase('idle')
        return
      }
      setReport(next)
      setPhase('ready')
    } catch (error) {
      if (controller.signal.aborted || current !== sequence.current || isAbortError(error)) return
      if (options.clearOnError === true) setReport(null)
      setReportError(asViewError(error))
      setPhase('error')
    }
  }, [])

  React.useEffect(() => {
    if (paramReportId !== undefined) {
      void beginLoad(signal => apiReport(paramReportId, signal), { clearOnError: true })
      return
    }
    if (booted.current) return
    booted.current = true
    void beginLoad(async signal => {
      const latest = await apiLatest(session, signal)
      return latest === null ? null : apiReport(latest.reportId, signal)
    }, { clearOnError: true })
  }, [paramReportId, navigationRevision, session, beginLoad])

  React.useEffect(() => () => {
    sequence.current += 1
    reportAbort.current?.abort()
    formAbort.current?.abort()
  }, [])

  React.useEffect(() => {
    setPaneTab('overview')
  }, [report?.reportId])

  const refresh = (): void => {
    if (report !== null) {
      void beginLoad(signal => apiReport(report.reportId, signal))
      return
    }
    booted.current = true
    void beginLoad(async signal => {
      const latest = await apiLatest(session, signal)
      return latest === null ? null : apiReport(latest.reportId, signal)
    }, { clearOnError: true })
  }

  const refreshRef = React.useRef<() => void>(() => {})
  refreshRef.current = refresh
  React.useEffect(() => {
    if (typeof tabActions?.bindCommands !== 'function') return
    return tabActions.bindCommands({ refresh: () => refreshRef.current() })
  }, [tabActions])

  const submit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()
    const value = url.trim()
    if (value === '' || formBusy) return
    formAbort.current?.abort()
    const controller = new AbortController()
    formAbort.current = controller
    setFormBusy(true)
    setFormError(null)
    setReportError(null)
    try {
      const fetched = await apiFetchUrl(value, session, controller.signal)
      if (controller.signal.aborted) return
      if (typeof tabActions?.openTab !== 'function') {
        throw new SparkApiError('INTERNAL', 'The sidebar tab cannot update its navigation.')
      }
      tabActions.openTab(SPARK_TAB_KIND, {
        params: { reportId: fetched.reportId },
        revealIfOpened: false,
      })
      setFormOpen(false)
    } catch (error) {
      if (!controller.signal.aborted && !isAbortError(error)) setFormError(asViewError(error))
    } finally {
      if (formAbort.current === controller) setFormBusy(false)
    }
  }

  const closeForm = (): void => {
    formAbort.current?.abort()
    setFormBusy(false)
    setFormOpen(false)
    setFormError(null)
  }

  if (report === null) {
    return (
      <div className="spk-root" role="region" aria-label={t('a11y.spark')}>
        <Header
          t={t}
          report={null}
          busy={phase === 'loading' || phase === 'booting'}
          formOpen={false}
          onToggleForm={() => {}}
          onReload={() => {}}
        />
        {phase === 'booting' || phase === 'loading'
          ? <LoadingState t={t} />
          : (
              <EmptyState
                t={t}
                error={reportError}
                url={url}
                setUrl={setUrl}
                onSubmit={submit}
                busy={formBusy}
                formError={formError}
              />
            )}
      </div>
    )
  }

  const analysisLabel = report.report.type === 'sampler'
    ? t('tabs.profiler')
    : report.report.type === 'heap'
      ? t('tabs.heap')
      : t('tabs.health')
  const tabs: Array<{ id: PaneTab; label: string }> = [
    { id: 'overview', label: t('tabs.overview') },
    { id: 'analysis', label: analysisLabel },
    ...(report.report.type === 'sampler' ? [{ id: 'mods' as const, label: t('tabs.mods') }] : []),
    { id: 'metadata', label: t('tabs.metadata') },
  ]

  return (
    <div className="spk-root" role="region" aria-label={t('a11y.spark')}>
      <Header
        t={t}
        report={report}
        busy={phase === 'loading'}
        formOpen={formOpen}
        onToggleForm={() => (formOpen ? closeForm() : setFormOpen(true))}
        onReload={refresh}
      />
      {formOpen && (
        <div className="spk-formDock">
          <UrlForm
            t={t}
            value={url}
            onChange={setUrl}
            onSubmit={submit}
            busy={formBusy}
            error={formError}
            autoFocus
          />
        </div>
      )}
      {reportError !== null && <ErrorBanner text={errorText(t, reportError)} t={t} onRetry={refresh} />}
      <div className="spk-reportBar">
        <span className="spk-typeBadge">{reportTypeLabel(report.report.type, t)}</span>
        <span
          className="spk-reportCode"
          title={report.file ?? report.reportId}
        >
          {report.sourceKind === 'local' && report.file !== undefined ? fileName(report.file) : report.reportId}
        </span>
        {report.sourceKind === 'local' && (
          <span className="spk-typeBadge">{t('report.localFile')}</span>
        )}
        <span className="spk-reportDate">{formatDate(report.report.metadata.startTime ?? report.report.metadata.generatedTime)}</span>
      </div>
      {report.report.type === 'sampler' && report.summary.platform !== undefined && (
        <div className="spk-platformLine" title={platformLabel(report.report.metadata.platform)}>
          {platformLabel(report.report.metadata.platform)}
          {report.report.metadata.user?.name ? <span> · {report.report.metadata.user.name}</span> : null}
        </div>
      )}
      <div className="spk-tabList" role="group" aria-label={t('a11y.spark')}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={paneTab === tab.id}
            className="spk-tabBtn"
            data-active={paneTab === tab.id ? 'true' : undefined}
            onClick={() => setPaneTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="spk-scroll">
        {phase === 'loading' && <div className="spk-inlineProgress" role="status"><Spinner /><span>{t('form.loading')}</span></div>}
        {paneTab === 'overview' && <OverviewTab loaded={report} t={t} />}
        {paneTab === 'analysis' && report.report.type === 'sampler' && <ProfilerTab loaded={report} t={t} />}
        {paneTab === 'analysis' && report.report.type === 'heap' && <HeapTab loaded={report} t={t} />}
        {paneTab === 'analysis' && report.report.type === 'health' && <HealthTab loaded={report} t={t} />}
        {paneTab === 'mods' && report.report.type === 'sampler' && <ModsTab loaded={report} t={t} />}
        {paneTab === 'metadata' && <MetadataTab loaded={report} t={t} />}
      </div>
    </div>
  )
}

/** Tab chip content. */
export function SparkTitle({ t }: { t: Translate }) {
  return (
    <span className="spk-titleChip">
      <SparkMark size={13} />
      <span>{t('tab.title')}</span>
    </span>
  )
}

/** Per-session watcher: opens the Spark tab when the agent (or another tab) requests it. */
export function SparkOpenWatcher({
  sessionId,
  openReport,
}: {
  sessionId?: string
  openReport?: (reportId: string) => void
}) {
  const open = openReport
  React.useEffect(() => {
    if (typeof sessionId !== 'string' || sessionId === '' || open === undefined) return
    const source = new EventSource(`/spark-viewer/api/events?sessionId=${encodeURIComponent(sessionId)}&plugin=0.1.0`)
    const handleOpen = (event: MessageEvent): void => {
      try {
        const payload = JSON.parse(String(event.data))
        if (typeof payload?.reportId === 'string') open(payload.reportId)
      } catch {
        // Ignore a malformed notification; the next one can still be handled.
      }
    }
    source.addEventListener('spark-open', handleOpen as EventListener)
    return () => {
      source.removeEventListener('spark-open', handleOpen as EventListener)
      source.close()
    }
  }, [sessionId, open])
  return null
}
