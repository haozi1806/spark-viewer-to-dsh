import type { LoadedReport, ReportSummary, ReportType } from './types'

const API_BASE = '/spark-viewer/api'

export class SparkApiError extends Error {
  constructor(readonly code: string, message?: string) {
    super(message ?? code)
    this.name = 'SparkApiError'
  }
}

async function parseJson(response: Response): Promise<any> {
  let body: unknown
  try {
    body = await response.json()
  } catch {
    if (!response.ok) throw new SparkApiError('INTERNAL')
    throw new SparkApiError('INVALID_REPORT')
  }
  if (!response.ok || (typeof body === 'object' && body !== null && (body as any).ok === false)) {
    const error = (body as any)?.error
    throw new SparkApiError(
      typeof error?.code === 'string' ? error.code : 'INTERNAL',
      typeof error?.message === 'string' ? error.message : undefined,
    )
  }
  return body
}

export async function apiReport(reportId: string, signal: AbortSignal): Promise<LoadedReport> {
  let response: Response
  try {
    response = await fetch(`${API_BASE}/report?id=${encodeURIComponent(reportId)}`, {
      signal,
      headers: { accept: 'application/json' },
    })
  } catch (error) {
    if (signal.aborted) throw error
    throw new SparkApiError('FETCH_FAILED', error instanceof Error ? error.message : undefined)
  }
  const body = await parseJson(response)
  const sourceKind = body.sourceKind === 'local' ? 'local' as const : 'remote' as const
  return {
    reportId: typeof body.reportId === 'string' ? body.reportId : reportId,
    sourceKind,
    ...(typeof body.url === 'string' ? { url: body.url } : {}),
    ...(typeof body.file === 'string' ? { file: body.file } : {}),
    summary: body.summary as ReportSummary,
    report: body.report,
  }
}

export async function apiLatest(sessionId: string, signal: AbortSignal): Promise<{ reportId: string } | null> {
  let response: Response
  try {
    response = await fetch(`${API_BASE}/latest?sessionId=${encodeURIComponent(sessionId)}`, {
      signal,
      headers: { accept: 'application/json' },
    })
  } catch (error) {
    if (signal.aborted) throw error
    throw new SparkApiError('FETCH_FAILED', error instanceof Error ? error.message : undefined)
  }
  const body = await parseJson(response)
  const latest = body.latest
  if (typeof latest?.reportId !== 'string') return null
  if (latest.cached === false) {
    throw new SparkApiError(
      'NOT_FOUND',
      'This report is no longer in the viewer cache; open the link or local file again to reload it.',
    )
  }
  return { reportId: latest.reportId }
}

export interface FetchResult {
  reportId: string
  type: ReportType
  sourceKind: 'remote' | 'local'
  url?: string
  file?: string
  summary: ReportSummary
}

export async function apiFetchUrl(url: string, sessionId: string, signal: AbortSignal): Promise<FetchResult> {
  let response: Response
  try {
    response = await fetch(`${API_BASE}/fetch`, {
      method: 'POST',
      signal,
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ url, sessionId }),
    })
  } catch (error) {
    if (signal.aborted) throw error
    throw new SparkApiError('FETCH_FAILED', error instanceof Error ? error.message : undefined)
  }
  const body = await parseJson(response)
  return {
    reportId: body.reportId,
    type: body.type,
    sourceKind: body.sourceKind === 'local' ? 'local' : 'remote',
    ...(typeof body.url === 'string' ? { url: body.url } : {}),
    ...(typeof body.file === 'string' ? { file: body.file } : {}),
    summary: body.summary,
  }
}
