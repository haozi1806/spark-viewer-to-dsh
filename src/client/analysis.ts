import type { SparkNode, SparkReportModel, SparkThread } from './types'

export interface SourceMaps {
  classSources?: Record<string, string>
  methodSources?: Record<string, string>
  lineSources?: Record<string, string>
}

export interface ModStackSource {
  id: string
  roots: number[]
  totalTimeMs: number
}

export interface ModStackSummary {
  totalTimeMs: number
  sources: ModStackSource[]
}

export interface MergedStackNode {
  id: number
  className: string
  methodName: string
  methodDesc: string
  lineNumber: number
  timeMs: number
  children: MergedStackNode[]
}

export interface MergedStackTree {
  roots: MergedStackNode[]
  nodeCount: number
  truncated: boolean
}

export interface FlameFrame {
  key: string
  nodeId: number
  depth: number
  x: number
  width: number
  timeMs: number
  percent: number
}

export interface FlameLayout {
  frames: FlameFrame[]
  maxDepth: number
  truncated: boolean
}

const PAPER_GENERATED_PREFIX = 'com.destroystokyo.paper.event.executor.asm.generated.'
const NON_MOD_SOURCES = new Set(['minecraft', 'java'])
const MAX_MERGED_NODES = 20_000
const MAX_MERGED_DEPTH = 120
const MAX_FLAME_FRAMES = 8_000
const MIN_FLAME_WIDTH = 0.6

/**
 * Resolve a method node to its source id using spark's precedence:
 * method mapping, then line mapping, then class mapping.
 */
export function sourceIdForNode(node: SparkNode, maps: SourceMaps): string | undefined {
  if (node.className === '' || node.className.startsWith(PAPER_GENERATED_PREFIX)) return undefined
  const methodSource = node.methodName && node.methodDesc
    ? maps.methodSources?.[`${node.className};${node.methodName};${node.methodDesc}`]
    : undefined
  if (methodSource !== undefined && methodSource !== '') return methodSource
  const lineSource = node.lineNumber > 0
    ? maps.lineSources?.[`${node.className};${node.lineNumber}`]
    : undefined
  if (lineSource !== undefined && lineSource !== '') return lineSource
  const classSource = maps.classSources?.[node.className]
  return classSource !== undefined && classSource !== '' ? classSource : undefined
}

function isModSource(sourceId: string | undefined): sourceId is string {
  return sourceId !== undefined && sourceId !== '' && !NON_MOD_SOURCES.has(sourceId.toLowerCase())
}

/**
 * Sum the sampled usage attributed to every source. Like spark's Sources view,
 * each mod is resolved independently: a mod's own outermost frames are followed
 * even when they are called from another mod, and traversal below a matching
 * frame is not counted again for that same mod. Shares of different mods can
 * therefore overlap.
 */
export function collectModStacks(
  nodes: SparkNode[],
  threads: SparkThread[],
  maps: SourceMaps,
): ModStackSummary {
  const nodeSource = new Array<string | undefined>(nodes.length)
  const modIds = new Set<string>()
  for (const node of nodes) {
    const source = sourceIdForNode(node, maps)
    nodeSource[node.id] = source
    if (isModSource(source)) modIds.add(source)
  }
  const rootsBySource = new Map<string, number[]>()
  for (const source of modIds) rootsBySource.set(source, [])
  let totalTimeMs = 0
  for (const thread of threads) {
    totalTimeMs += thread.time
    const visit = (id: number, target: string): void => {
      const node = nodes[id]
      if (node === undefined) return
      if (nodeSource[id] === target) {
        rootsBySource.get(target)?.push(id)
        return
      }
      for (const child of node.children) visit(child, target)
    }
    for (const target of modIds) {
      for (const root of thread.children) visit(root, target)
    }
  }
  const sources = [...rootsBySource.entries()]
    .map(([id, roots]) => ({
      id,
      roots,
      totalTimeMs: roots.reduce((total, id) => total + (nodes[id]?.time ?? 0), 0),
    }))
    .filter(source => source.totalTimeMs > 0)
    .sort((a, b) => b.totalTimeMs - a.totalTimeMs)
  return {
    totalTimeMs,
    sources,
  }
}

/**
 * Merge identical method signatures under one inclusive stack tree. This is the
 * compact view used for a selected mod's stack usage.
 */
export function buildMergedStackTree(nodes: SparkNode[], rootIds: number[]): MergedStackTree {
  let nextId = 0
  let truncated = false

  const merge = (ids: number[], depth: number): MergedStackNode[] => {
    const grouped = new Map<string, number[]>()
    for (const id of ids) {
      const node = nodes[id]
      if (node === undefined || node.time <= 0) continue
      const key = `${node.className}\u0000${node.methodName}\u0000${node.methodDesc}`
      let group = grouped.get(key)
      if (group === undefined) {
        group = []
        grouped.set(key, group)
      }
      group.push(id)
    }
    const merged: MergedStackNode[] = []
    for (const group of grouped.values()) {
      if (nextId >= MAX_MERGED_NODES) {
        truncated = true
        break
      }
      const first = nodes[group[0]]
      if (first === undefined) continue
      const childIds: number[] = []
      for (const id of group) {
        const node = nodes[id]
        if (node !== undefined) childIds.push(...node.children)
      }
      const node: MergedStackNode = {
        id: nextId++,
        className: first.className,
        methodName: first.methodName,
        methodDesc: first.methodDesc,
        lineNumber: first.lineNumber,
        timeMs: group.reduce((total, id) => total + (nodes[id]?.time ?? 0), 0),
        children: [],
      }
      if (depth < MAX_MERGED_DEPTH) {
        node.children = merge(childIds, depth + 1)
      } else if (childIds.length > 0) {
        truncated = true
      }
      merged.push(node)
    }
    return merged.sort((a, b) => b.timeMs - a.timeMs)
  }

  const roots = merge(rootIds, 0)
  return { roots, nodeCount: nextId, truncated }
}

function sortedChildren(nodes: SparkNode[], node: SparkNode): SparkNode[] {
  return node.children
    .map(id => nodes[id])
    .filter((child): child is SparkNode => child !== undefined)
    .filter(child => child.time > 0)
    .sort((a, b) => b.time - a.time)
}

/**
 * Place a stack graph in pixel coordinates. Width is inclusive time relative to
 * the supplied root time, so a zoomed frame fills the available width.
 */
export function layoutFlameGraph(
  nodes: SparkNode[],
  rootIds: number[],
  totalTimeMs: number,
  width: number,
): FlameLayout {
  const frames: FlameFrame[] = []
  let maxDepth = 0
  let truncated = false
  if (width <= 0 || totalTimeMs <= 0) return { frames, maxDepth, truncated }

  const visit = (id: number, x: number, frameWidth: number, depth: number, key: string): void => {
    if (frames.length >= MAX_FLAME_FRAMES) {
      truncated = true
      return
    }
    const node = nodes[id]
    if (node === undefined || node.time <= 0 || frameWidth < MIN_FLAME_WIDTH) return
    frames.push({
      key,
      nodeId: id,
      depth,
      x,
      width: frameWidth,
      timeMs: node.time,
      percent: node.time / totalTimeMs * 100,
    })
    if (depth > maxDepth) maxDepth = depth
    const children = sortedChildren(nodes, node)
    let cursor = x
    for (const child of children) {
      const childWidth = frameWidth * (child.time / node.time)
      const remaining = x + frameWidth - cursor
      if (remaining < MIN_FLAME_WIDTH) break
      if (childWidth >= MIN_FLAME_WIDTH) {
        visit(child.id, cursor, Math.min(childWidth, remaining), depth + 1, `${key}/${child.id}`)
      }
      cursor += childWidth
      if (cursor >= x + frameWidth) break
    }
  }

  let cursor = 0
  for (const id of rootIds) {
    const node = nodes[id]
    if (node === undefined) continue
    const frameWidth = width * (node.time / totalTimeMs)
    if (frameWidth >= MIN_FLAME_WIDTH) visit(id, cursor, Math.min(frameWidth, width - cursor), 0, String(id))
    cursor += frameWidth
    if (cursor >= width) break
  }
  return { frames, maxDepth, truncated }
}

/** Convenience for report data loaded from the Host. */
export function sourceMapsOf(report: SparkReportModel): SourceMaps {
  return {
    classSources: report.classSources,
    methodSources: report.methodSources,
    lineSources: report.lineSources,
  }
}
