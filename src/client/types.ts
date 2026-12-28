export type ReportType = 'sampler' | 'heap' | 'health'

export interface SparkNode {
  id: number
  className: string
  methodName: string
  methodDesc: string
  lineNumber: number
  parentLineNumber: number
  time: number
  children: number[]
}

export interface SparkThread {
  name: string
  time: number
  children: number[]
}

export interface SparkWindowStatistics {
  key: number
  ticks?: number
  cpuProcess?: number
  cpuSystem?: number
  tps?: number
  msptMedian?: number
  msptMax?: number
  players?: number
  entities?: number
  tileEntities?: number
  chunks?: number
  startTime?: number
  endTime?: number
  duration?: number
}

export interface SparkHeapEntry {
  order: number
  instances: number
  size: number
  type: string
}

export interface SparkMetadata {
  user?: { type?: number; name?: string; uniqueId?: string }
  startTime?: number
  endTime?: number
  generatedTime?: number
  interval?: number
  comment?: string
  numberOfTicks?: number
  samplerMode?: number
  samplerEngine?: number
  samplerEngineVersion?: string
  threadDumper?: { type?: number; ids?: number[]; patterns?: string[] }
  dataAggregator?: { type?: number; threadGrouper?: number; numberOfIncludedTicks?: number }
  platform?: {
    type?: number
    name?: string
    version?: string
    minecraftVersion?: string
    sparkVersion?: number
    brand?: string
  }
  platformStatistics?: {
    memory?: {
      heap?: { used?: number; committed?: number; init?: number; max?: number }
      nonHeap?: { used?: number; committed?: number; init?: number; max?: number }
      pools?: Array<{
        name?: string
        usage?: { used?: number; committed?: number; init?: number; max?: number }
        collectionUsage?: { used?: number; committed?: number; init?: number; max?: number }
      }>
    }
    gc?: Record<string, { total?: number; avgTime?: number; avgFrequency?: number }>
    uptime?: number
    tps?: { last1m?: number; last5m?: number; last15m?: number; gameTargetTps?: number }
    mspt?: {
      last1m?: { mean?: number; max?: number; min?: number; median?: number; percentile95?: number }
      last5m?: { mean?: number; max?: number; min?: number; median?: number; percentile95?: number }
      gameMaxIdealMspt?: number
    }
    playerCount?: number
    world?: { totalEntities?: number; entityCounts?: Record<string, number> }
    onlineMode?: number
  }
  systemStatistics?: {
    cpu?: {
      threads?: number
      modelName?: string
      processUsage?: { last1m?: number; last15m?: number }
      systemUsage?: { last1m?: number; last15m?: number }
    }
    memory?: {
      physical?: { used?: number; total?: number }
      swap?: { used?: number; total?: number }
    }
    gc?: Record<string, { total?: number; avgTime?: number; avgFrequency?: number }>
    disk?: { used?: number; total?: number }
    os?: { arch?: string; name?: string; version?: string }
    java?: { vendor?: string; version?: string; vendorVersion?: string; vmArgs?: string }
    jvm?: { name?: string; vendor?: string; version?: string }
    uptime?: number
  }
  serverConfigurations?: Record<string, string>
  sources?: Array<{ id: string; name: string; version: string; builtIn?: boolean }>
  extraPlatformMetadata?: Record<string, string>
}

export interface SparkReportModel {
  type: ReportType
  metadata: SparkMetadata
  threads?: SparkThread[]
  nodes?: SparkNode[]
  classSources?: Record<string, string>
  methodSources?: Record<string, string>
  lineSources?: Record<string, string>
  timeWindows?: number[]
  timeWindowStatistics?: SparkWindowStatistics[]
  entries?: SparkHeapEntry[]
}

export interface TopMethod {
  className: string
  methodName: string
  methodDesc?: string
  lineNumber?: number
  selfTimeMs: number
  totalTimeMs?: number
  selfPercent: number
  totalPercent?: number
}

export interface ReportSummary {
  type: ReportType
  startTime: number
  durationMs?: number
  intervalMs?: number
  intervalBytes?: number
  samplerMode?: number
  platform?: { type?: number; name?: string; version?: string; minecraftVersion?: string; sparkVersion?: number }
  user?: string
  sourceCount?: number
  platformStatistics?: SparkMetadata['platformStatistics']
  systemStatistics?: SparkMetadata['systemStatistics']
  threadCount?: number
  nodeCount?: number
  threads?: Array<{ name: string; timeMs: number; root?: number; nodeCount: number }>
  topMethods?: TopMethod[]
  entryCount?: number
  heapBytes?: number
  topEntries?: Array<{ type: string; size: number; instances: number }>
  windowCount?: number
}

export interface LoadedReport {
  reportId: string
  url?: string
  file?: string
  sourceKind: 'remote' | 'local'
  summary: ReportSummary
  report: SparkReportModel
}

export interface ViewError {
  code: string
  message?: string
}

export interface MethodAggregate {
  key: string
  className: string
  methodName: string
  methodDesc: string
  lineNumber: number
  selfTimeMs: number
  totalTimeMs: number
  selfPercent: number
  totalPercent: number
}
