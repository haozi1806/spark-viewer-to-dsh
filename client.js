window.__ModuleLoader__.load({
  id: 'spark-viewer-to-dsh',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/copy.ts
var en = {
  "tab.title": "Spark report",
  "guide.title": "Spark report",
  "guide.description": "Open a spark.lucko.me profile in this sidebar",
  "header.openLink": "Open",
  "header.closeForm": "Close",
  "header.reload": "Reload",
  "header.openOriginal": "View on spark.lucko.me",
  "form.label": "Spark link or local file",
  "form.placeholder": "https://spark.lucko.me/\u2026 or /path/report.sparkprofile",
  "form.submit": "View report",
  "form.loading": "Fetching report\u2026",
  "form.hint": "Paste a spark.lucko.me link, or enter a local .sparkprofile / .sparkheap / .sparkhealth path. Relative paths use this session's working directory.",
  "empty.title": "View a spark report",
  "empty.body": "Paste a spark link or a local spark report file path to load it in this sidebar.",
  "empty.currentTitle": "No report loaded",
  "empty.currentBody": "The link has expired from the viewer cache, or no report was selected for this session. Paste the link again to reload it.",
  "tabs.overview": "Overview",
  "tabs.profiler": "Profiler",
  "tabs.heap": "Heap types",
  "tabs.health": "Windows",
  "tabs.mods": "Mods",
  "tabs.metadata": "Metadata",
  "type.sampler": "Profiler",
  "type.heap": "Heap dump",
  "type.health": "Health report",
  "overview.captured": "Captured",
  "overview.platform": "Platform",
  "overview.profile": "Profile",
  "overview.duration": "Elapsed",
  "overview.interval": "Interval",
  "overview.threads": "Threads",
  "overview.nodes": "Stack nodes",
  "overview.windows": "Windows",
  "overview.sources": "Mods / plugins",
  "overview.tps": "TPS",
  "overview.mspt": "MSPT",
  "overview.heap": "Heap",
  "overview.sampled": "Sampled",
  "overview.msptCaption": "{window} mean \xB7 p95 {p95} ms",
  "overview.tpsCaption": "{first} {a} \xB7 {second} {b}",
  "overview.heapCaptionMax": "{percent} of {max} max",
  "overview.heapCaptionCommitted": "{size} committed",
  "overview.sampledCaption": "{interval} interval \xB7 {ticks} ticks",
  "overview.window": "Window",
  "overview.last1m": "1m",
  "overview.last5m": "5m",
  "overview.last15m": "15m",
  "overview.heapNon": "Non-heap",
  "overview.entities": "Entities",
  "overview.players": "Players",
  "overview.oneMinute": "last minute",
  "overview.hotspots": "Top self methods",
  "overview.heapTop": "Largest heap types",
  "overview.healthWindows": "Statistics windows",
  "profiler.thread": "Thread",
  "profiler.callTree": "Call tree",
  "profiler.viewMode": "Profiler view",
  "profiler.hotMethods": "Hot methods",
  "profiler.selfTime": "Self time",
  "profiler.totalTime": "Total time",
  "profiler.sortBy": "Sort order",
  "profiler.selfTimeHint": "Time spent directly in a method, as a share of the thread's sampled time.",
  "profiler.totalTimeHint": "Time in a method including the methods it called.",
  "profiler.selfAllocated": "Self allocated",
  "profiler.totalAllocated": "Total allocated",
  "profiler.selfAllocatedHint": "Bytes allocated directly by a method, as a share of the thread's sampled allocation.",
  "profiler.totalAllocatedHint": "Bytes allocated by a method including the methods it called.",
  "profiler.searchPlaceholder": "Filter methods\u2026",
  "profiler.noMatches": "No methods match this filter.",
  "profiler.noData": "This report contains no sampled methods for the selected thread.",
  "profiler.collapseAll": "Collapse all",
  "profiler.expandTop": "Expand top",
  "profiler.flameGraph": "Flame graph",
  "profiler.flameAll": "All stacks",
  "profiler.flameHint": "Click a frame to zoom; the selected frame is described below.",
  "profiler.flameTruncated": "The graph is limited to 8,000 frames. Zoom in to inspect deeper stacks.",
  "profiler.selectedFrame": "Selected frame",
  "profiler.frameStats": "Total {total} ({percent}) \xB7 Self {self}",
  "profiler.treeTruncated": "Only the first 2,500 visible rows are shown. Use the filter or collapse branches.",
  "profiler.truncatedMethods": "Showing the first 250 methods. Filter to narrow the list.",
  "profiler.self": "self",
  "profiler.total": "total",
  "profiler.line": "line",
  "metadata.profile": "Profile",
  "metadata.platform": "Platform",
  "metadata.statistics": "Live statistics",
  "metadata.system": "System",
  "metadata.sources": "Mods / plugins",
  "metadata.config": "Server configuration",
  "metadata.extra": "Extra platform metadata",
  "metadata.user": "User",
  "metadata.startTime": "Start time",
  "metadata.endTime": "End time",
  "metadata.duration": "Duration",
  "metadata.interval": "Sampling interval",
  "metadata.mode": "Sampler mode",
  "metadata.engine": "Sampler engine",
  "metadata.comment": "Comment",
  "metadata.ticks": "Included ticks",
  "metadata.gameVersion": "Minecraft",
  "metadata.sparkVersion": "spark version",
  "metadata.platformVersion": "Platform version",
  "metadata.java": "Java",
  "metadata.os": "Operating system",
  "metadata.cpu": "CPU threads",
  "metadata.physical": "Physical memory",
  "metadata.disk": "Disk",
  "metadata.uptime": "Uptime",
  "metadata.gc": "Garbage collection",
  "metadata.mean": "mean",
  "metadata.p95": "p95",
  "metadata.max": "max",
  "metadata.avg": "avg",
  "metadata.committed": "committed",
  "metadata.collection": "collection",
  "metadata.collections": "collections",
  "metadata.every": "every",
  "metadata.cpuModel": "CPU model",
  "metadata.swap": "Swap",
  "metadata.onlineMode": "Online mode",
  "metadata.empty": "Not reported",
  "metadata.windows": "Sampling windows",
  "mode.0": "Execution",
  "mode.1": "Allocation",
  "mode.2": "Lock",
  "engine.0": "Java",
  "engine.1": "Async",
  "onlineMode.0": "Unknown",
  "onlineMode.1": "Offline",
  "onlineMode.2": "Online",
  "heap.type": "Type",
  "heap.size": "Size",
  "heap.instances": "Instances",
  "heap.totalSize": "Total size",
  "heap.types": "Types",
  "heap.instancesTotal": "Instances",
  "heap.searchPlaceholder": "Filter heap types\u2026",
  "heap.noMatches": "No heap types match this filter.",
  "heap.truncated": "Showing the largest 400 types. Filter to find smaller types.",
  "mods.title": "Stack share by mod",
  "mods.hint": "Usage is counted from each mod's outermost sampled frames, including frames reached through other mods, so shares can overlap. Select a mod to inspect its merged stacks.",
  "mods.totalTime": "Total sampled",
  "mods.modsWithSamples": "Mods with stack samples",
  "mods.share": "{percent} of total sample",
  "mods.searchPlaceholder": "Filter mods\u2026",
  "mods.noMatches": "No mods match this filter.",
  "mods.noSources": "This report has no mod stack mappings.",
  "mods.noSampledMods": "The report has source mappings, but no stack frames were attributed to a mod.",
  "mods.noStacks": "No sampled stacks for this mod.",
  "mods.topStacks": "Stack usage for {name}",
  "mods.mergeHint": "Identical methods under the same parent are merged; percentages are of this mod's attributed usage.",
  "mods.installedNotSampled": "Installed, no stack samples",
  "mods.mergedTruncated": "The merged stack tree is limited to 20,000 nodes or 120 levels.",
  "health.totalTps": "TPS",
  "health.duration": "Windows",
  "health.windowTicks": "Ticks",
  "health.msptMedian": "Median MSPT",
  "health.msptMax": "Max MSPT",
  "health.players": "Players",
  "health.entities": "Entities",
  "error.title": "Could not load the report",
  "error.notFound": "The report could not be loaded. It may have expired or left the viewer cache; open the link or local file again to reload it.",
  "error.unsupportedType": "That link does not point to a spark profiler, heap, or health report.",
  "error.invalidUrl": "That is not a valid spark report link.",
  "error.unsupportedHost": "This link uses a host that is not configured for this viewer.",
  "error.timeout": "Fetching the report timed out.",
  "error.fetchFailed": "The spark content store could not be reached.",
  "error.invalidReport": "The spark report could not be decoded.",
  "error.tooLarge": "The spark report is too large to open here.",
  "error.invalidFile": "The local spark report file could not be read.",
  "error.other": "Something went wrong while opening the report.",
  "error.cacheLost": "This report is no longer in the viewer cache. Open the link or local file again to reload it.",
  "a11y.spark": "Spark report viewer",
  "a11y.expand": "Expand method",
  "a11y.collapse": "Collapse method",
  "a11y.loading": "Loading report",
  "a11y.openOriginal": "Open the original report on spark.lucko.me",
  "a11y.thread": "Profiled thread",
  "a11y.children": "Show {count} child methods",
  "report.localFile": "Local file"
};
var zh = {
  "tab.title": "Spark \u62A5\u544A",
  "guide.title": "Spark \u62A5\u544A",
  "guide.description": "\u5728\u8FD9\u4E2A\u4FA7\u8FB9\u680F\u91CC\u67E5\u770B spark.lucko.me \u62A5\u544A",
  "header.openLink": "\u6253\u5F00",
  "header.closeForm": "\u5173\u95ED",
  "header.reload": "\u91CD\u65B0\u52A0\u8F7D",
  "header.openOriginal": "\u5728 spark.lucko.me \u67E5\u770B",
  "form.label": "Spark \u94FE\u63A5\u6216\u672C\u5730\u6587\u4EF6",
  "form.placeholder": "https://spark.lucko.me/\u2026 \u6216 /path/report.sparkprofile",
  "form.submit": "\u67E5\u770B\u62A5\u544A",
  "form.loading": "\u6B63\u5728\u62C9\u53D6\u62A5\u544A\u2026",
  "form.hint": "\u7C98\u8D34 spark.lucko.me \u94FE\u63A5\uFF0C\u6216\u8F93\u5165\u672C\u5730 .sparkprofile / .sparkheap / .sparkhealth \u6587\u4EF6\u8DEF\u5F84\uFF1B\u76F8\u5BF9\u8DEF\u5F84\u6309\u5F53\u524D\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u89E3\u6790\u3002",
  "empty.title": "\u67E5\u770B Spark \u62A5\u544A",
  "empty.body": "\u7C98\u8D34 spark \u94FE\u63A5\u6216\u672C\u5730 spark \u62A5\u544A\u6587\u4EF6\u8DEF\u5F84\uFF0C\u52A0\u8F7D\u540E\u5C31\u80FD\u5728\u8FD9\u4E2A\u4FA7\u8FB9\u680F\u91CC\u67E5\u770B\u5206\u6790\u7ED3\u679C\u3002",
  "empty.currentTitle": "\u8FD8\u6CA1\u6709\u52A0\u8F7D\u62A5\u544A",
  "empty.currentBody": "\u8FD9\u4EFD\u62A5\u544A\u5DF2\u4E0D\u5728\u67E5\u770B\u7F13\u5B58\u4E2D\uFF0C\u6216\u8FD9\u4E2A\u4F1A\u8BDD\u8FD8\u6CA1\u6709\u9009\u62E9\u62A5\u544A\u3002\u8BF7\u518D\u6B21\u7C98\u8D34\u94FE\u63A5\u91CD\u65B0\u52A0\u8F7D\u3002",
  "tabs.overview": "\u6982\u89C8",
  "tabs.profiler": "\u6027\u80FD\u5206\u6790",
  "tabs.heap": "\u5806\u7C7B\u578B",
  "tabs.health": "\u7EDF\u8BA1\u7A97\u53E3",
  "tabs.mods": "\u6A21\u7EC4",
  "tabs.metadata": "\u5143\u6570\u636E",
  "type.sampler": "\u6027\u80FD\u5206\u6790",
  "type.heap": "\u5806\u8F6C\u50A8",
  "type.health": "\u5065\u5EB7\u62A5\u544A",
  "overview.captured": "\u91C7\u96C6\u65F6\u95F4",
  "overview.platform": "\u5E73\u53F0",
  "overview.profile": "\u5206\u6790\u4FE1\u606F",
  "overview.duration": "\u91C7\u6837\u65F6\u957F",
  "overview.interval": "\u91C7\u6837\u95F4\u9694",
  "overview.threads": "\u7EBF\u7A0B",
  "overview.nodes": "\u8C03\u7528\u8282\u70B9",
  "overview.windows": "\u91C7\u6837\u7A97\u53E3",
  "overview.sources": "\u6A21\u7EC4 / \u63D2\u4EF6",
  "overview.tps": "TPS",
  "overview.mspt": "MSPT",
  "overview.heap": "\u5806\u5185\u5B58",
  "overview.sampled": "\u91C7\u6837\u65F6\u95F4",
  "overview.msptCaption": "{window}\u5747\u503C \xB7 p95 {p95} ms",
  "overview.tpsCaption": "{first} {a} \xB7 {second} {b}",
  "overview.heapCaptionMax": "\u5360 {max} \u7684 {percent}",
  "overview.heapCaptionCommitted": "\u5DF2\u63D0\u4EA4 {size}",
  "overview.sampledCaption": "{interval} \u95F4\u9694 \xB7 {ticks} Tick",
  "overview.window": "\u7A97\u53E3",
  "overview.last1m": "1 \u5206\u949F",
  "overview.last5m": "5 \u5206\u949F",
  "overview.last15m": "15 \u5206\u949F",
  "overview.heapNon": "\u975E\u5806\u5185\u5B58",
  "overview.entities": "\u5B9E\u4F53",
  "overview.players": "\u73A9\u5BB6",
  "overview.oneMinute": "\u6700\u8FD1 1 \u5206\u949F",
  "overview.hotspots": "\u81EA\u8EAB\u5360\u6BD4\u6700\u9AD8\u7684\u65B9\u6CD5",
  "overview.heapTop": "\u5360\u7528\u6700\u5927\u7684\u5806\u7C7B\u578B",
  "overview.healthWindows": "\u7EDF\u8BA1\u7A97\u53E3",
  "profiler.thread": "\u5206\u6790\u7EBF\u7A0B",
  "profiler.callTree": "\u8C03\u7528\u6811",
  "profiler.viewMode": "\u5206\u6790\u89C6\u56FE",
  "profiler.hotMethods": "\u70ED\u70B9\u65B9\u6CD5",
  "profiler.selfTime": "\u81EA\u8EAB\u8017\u65F6",
  "profiler.totalTime": "\u603B\u8017\u65F6",
  "profiler.sortBy": "\u6392\u5E8F\u65B9\u5F0F",
  "profiler.selfTimeHint": "\u65B9\u6CD5\u81EA\u8EAB\u6267\u884C\u7684\u8017\u65F6\uFF0C\u5360\u8FD9\u4E2A\u7EBF\u7A0B\u91C7\u6837\u65F6\u95F4\u7684\u6BD4\u4F8B\u3002",
  "profiler.totalTimeHint": "\u65B9\u6CD5\u53CA\u5176\u8C03\u7528\u7684\u5B50\u65B9\u6CD5\u5408\u8BA1\u8017\u65F6\u3002",
  "profiler.selfAllocated": "\u81EA\u8EAB\u5206\u914D",
  "profiler.totalAllocated": "\u7D2F\u8BA1\u5206\u914D",
  "profiler.selfAllocatedHint": "\u65B9\u6CD5\u81EA\u8EAB\u5206\u914D\u7684\u5185\u5B58\u5B57\u8282\u6570\uFF0C\u5360\u8FD9\u4E2A\u7EBF\u7A0B\u91C7\u6837\u5206\u914D\u91CF\u7684\u6BD4\u4F8B\u3002",
  "profiler.totalAllocatedHint": "\u65B9\u6CD5\u53CA\u5176\u8C03\u7528\u7684\u5B50\u65B9\u6CD5\u5408\u8BA1\u5206\u914D\u7684\u5185\u5B58\u5B57\u8282\u6570\u3002",
  "profiler.searchPlaceholder": "\u7B5B\u9009\u65B9\u6CD5\u2026",
  "profiler.noMatches": "\u6CA1\u6709\u5339\u914D\u7684\u65B9\u6CD5\u3002",
  "profiler.noData": "\u6240\u9009\u7EBF\u7A0B\u6CA1\u6709\u91C7\u6837\u5230\u65B9\u6CD5\u3002",
  "profiler.collapseAll": "\u5168\u90E8\u6536\u8D77",
  "profiler.expandTop": "\u5C55\u5F00\u524D\u4E24\u5C42",
  "profiler.flameGraph": "\u706B\u7130\u56FE",
  "profiler.flameAll": "\u5168\u90E8\u8C03\u7528",
  "profiler.flameHint": "\u70B9\u51FB\u65B9\u5757\u53EF\u653E\u5927\uFF1B\u4E0B\u65B9\u4F1A\u663E\u793A\u6240\u9009\u5E27\u7684\u8BE6\u60C5\u3002",
  "profiler.flameTruncated": "\u56FE\u8868\u6700\u591A\u663E\u793A 8,000 \u4E2A\u5E27\uFF0C\u653E\u5927\u540E\u53EF\u67E5\u770B\u66F4\u6DF1\u7684\u5806\u6808\u3002",
  "profiler.selectedFrame": "\u6240\u9009\u5E27",
  "profiler.frameStats": "\u603B\u8017\u65F6 {total}\uFF08{percent}\uFF09 \xB7 \u81EA\u8EAB {self}",
  "profiler.treeTruncated": "\u6700\u591A\u663E\u793A\u524D 2,500 \u884C\u53EF\u89C1\u8C03\u7528\uFF0C\u53EF\u7528\u7B5B\u9009\u6216\u6536\u8D77\u5206\u652F\u3002",
  "profiler.truncatedMethods": "\u53EA\u663E\u793A\u524D 250 \u4E2A\u65B9\u6CD5\uFF0C\u53EF\u7528\u7B5B\u9009\u7F29\u5C0F\u8303\u56F4\u3002",
  "profiler.self": "\u81EA\u8EAB",
  "profiler.total": "\u603B\u8BA1",
  "profiler.line": "\u884C",
  "metadata.profile": "\u5206\u6790\u4FE1\u606F",
  "metadata.platform": "\u5E73\u53F0",
  "metadata.statistics": "\u5B9E\u65F6\u7EDF\u8BA1",
  "metadata.system": "\u7CFB\u7EDF",
  "metadata.sources": "\u6A21\u7EC4 / \u63D2\u4EF6",
  "metadata.config": "\u670D\u52A1\u5668\u914D\u7F6E",
  "metadata.extra": "\u989D\u5916\u5E73\u53F0\u5143\u6570\u636E",
  "metadata.user": "\u7528\u6237",
  "metadata.startTime": "\u5F00\u59CB\u65F6\u95F4",
  "metadata.endTime": "\u7ED3\u675F\u65F6\u95F4",
  "metadata.duration": "\u65F6\u957F",
  "metadata.interval": "\u91C7\u6837\u95F4\u9694",
  "metadata.mode": "\u91C7\u6837\u6A21\u5F0F",
  "metadata.engine": "\u91C7\u6837\u5F15\u64CE",
  "metadata.comment": "\u5907\u6CE8",
  "metadata.ticks": "\u5305\u542B\u7684 Tick",
  "metadata.gameVersion": "Minecraft",
  "metadata.sparkVersion": "spark \u7248\u672C",
  "metadata.platformVersion": "\u5E73\u53F0\u7248\u672C",
  "metadata.java": "Java",
  "metadata.os": "\u64CD\u4F5C\u7CFB\u7EDF",
  "metadata.cpu": "CPU \u7EBF\u7A0B",
  "metadata.physical": "\u7269\u7406\u5185\u5B58",
  "metadata.disk": "\u78C1\u76D8",
  "metadata.uptime": "\u8FD0\u884C\u65F6\u95F4",
  "metadata.gc": "\u5783\u573E\u56DE\u6536",
  "metadata.mean": "\u5747\u503C",
  "metadata.p95": "p95",
  "metadata.max": "\u6700\u5927",
  "metadata.avg": "\u5E73\u5747",
  "metadata.committed": "\u5DF2\u63D0\u4EA4",
  "metadata.collection": "\u6B21\u56DE\u6536",
  "metadata.collections": "\u6B21\u56DE\u6536",
  "metadata.every": "\u6BCF",
  "metadata.cpuModel": "CPU \u578B\u53F7",
  "metadata.swap": "\u4EA4\u6362\u533A",
  "metadata.onlineMode": "\u5728\u7EBF\u6A21\u5F0F",
  "metadata.empty": "\u672A\u63D0\u4F9B",
  "metadata.windows": "\u91C7\u6837\u7A97\u53E3",
  "mode.0": "\u6267\u884C",
  "mode.1": "\u5185\u5B58\u5206\u914D",
  "mode.2": "\u9501",
  "engine.0": "Java",
  "engine.1": "\u5F02\u6B65",
  "onlineMode.0": "\u672A\u77E5",
  "onlineMode.1": "\u79BB\u7EBF",
  "onlineMode.2": "\u5728\u7EBF",
  "heap.type": "\u7C7B\u578B",
  "heap.size": "\u5927\u5C0F",
  "heap.instances": "\u5B9E\u4F8B\u6570",
  "heap.totalSize": "\u603B\u5927\u5C0F",
  "heap.types": "\u7C7B\u578B\u6570",
  "heap.instancesTotal": "\u5B9E\u4F8B\u603B\u6570",
  "heap.searchPlaceholder": "\u7B5B\u9009\u5806\u7C7B\u578B\u2026",
  "heap.noMatches": "\u6CA1\u6709\u5339\u914D\u7684\u5806\u7C7B\u578B\u3002",
  "heap.truncated": "\u5F53\u524D\u663E\u793A\u6700\u5927\u7684 400 \u4E2A\u7C7B\u578B\uFF0C\u53EF\u7528\u7B5B\u9009\u67E5\u627E\u66F4\u5C0F\u7684\u7C7B\u578B\u3002",
  "mods.title": "\u6A21\u7EC4\u5806\u6808\u5360\u7528",
  "mods.hint": "\u6309\u6BCF\u4E2A\u6A21\u7EC4\u5404\u81EA\u6700\u5916\u5C42\u7684\u91C7\u6837\u5E27\u7EDF\u8BA1\uFF0C\u5305\u62EC\u7ECF\u8FC7\u5176\u4ED6\u6A21\u7EC4\u5230\u8FBE\u7684\u8C03\u7528\uFF0C\u56E0\u6B64\u4E0D\u540C\u6A21\u7EC4\u7684\u5360\u6BD4\u53EF\u4EE5\u91CD\u53E0\u3002\u9009\u62E9\u6A21\u7EC4\u53EF\u67E5\u770B\u5408\u5E76\u540E\u7684\u5806\u6808\u3002",
  "mods.totalTime": "\u603B\u91C7\u6837",
  "mods.modsWithSamples": "\u6709\u5806\u6808\u91C7\u6837\u7684\u6A21\u7EC4",
  "mods.share": "\u5360\u603B\u91C7\u6837 {percent}",
  "mods.searchPlaceholder": "\u7B5B\u9009\u6A21\u7EC4\u2026",
  "mods.noMatches": "\u6CA1\u6709\u5339\u914D\u7684\u6A21\u7EC4\u3002",
  "mods.noSources": "\u8FD9\u4EFD\u62A5\u544A\u6CA1\u6709\u6A21\u7EC4\u5806\u6808\u6620\u5C04\u3002",
  "mods.noSampledMods": "\u62A5\u544A\u6709\u6E90\u7801\u5F52\u5C5E\u6620\u5C04\uFF0C\u4F46\u6CA1\u6709\u5806\u6808\u5E27\u5F52\u5C5E\u5230\u6A21\u7EC4\u3002",
  "mods.noStacks": "\u8FD9\u4E2A\u6A21\u7EC4\u6CA1\u6709\u91C7\u6837\u5230\u5806\u6808\u3002",
  "mods.topStacks": "{name} \u7684\u5806\u6808\u5360\u7528",
  "mods.mergeHint": "\u76F8\u540C\u7236\u8282\u70B9\u4E0B\u7684\u76F8\u540C\u65B9\u6CD5\u4F1A\u5408\u5E76\u663E\u793A\uFF1B\u767E\u5206\u6BD4\u76F8\u5BF9\u4E8E\u8FD9\u4E2A\u6A21\u7EC4\u7684\u5F52\u5C5E\u7528\u91CF\u3002",
  "mods.installedNotSampled": "\u5DF2\u5B89\u88C5\uFF0C\u4F46\u672A\u91C7\u6837\u5230\u5806\u6808",
  "mods.mergedTruncated": "\u5408\u5E76\u540E\u7684\u5806\u6808\u6700\u591A\u663E\u793A 20,000 \u4E2A\u8282\u70B9\u6216 120 \u5C42\u3002",
  "health.totalTps": "TPS",
  "health.duration": "\u7A97\u53E3",
  "health.windowTicks": "Tick",
  "health.msptMedian": "MSPT \u4E2D\u4F4D\u6570",
  "health.msptMax": "MSPT \u6700\u5927\u503C",
  "health.players": "\u73A9\u5BB6",
  "health.entities": "\u5B9E\u4F53",
  "error.title": "\u65E0\u6CD5\u52A0\u8F7D\u62A5\u544A",
  "error.notFound": "\u65E0\u6CD5\u52A0\u8F7D\u8FD9\u4EFD\u62A5\u544A\u3002\u5B83\u53EF\u80FD\u5DF2\u7ECF\u8FC7\u671F\u6216\u4E0D\u5728\u67E5\u770B\u7F13\u5B58\u4E2D\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u94FE\u63A5\u6216\u672C\u5730\u6587\u4EF6\u52A0\u8F7D\u3002",
  "error.unsupportedType": "\u8FD9\u4E2A\u94FE\u63A5\u4E0D\u662F spark \u7684\u6027\u80FD\u5206\u6790\u3001\u5806\u8F6C\u50A8\u6216\u5065\u5EB7\u62A5\u544A\u3002",
  "error.invalidUrl": "\u8FD9\u4E0D\u662F\u6709\u6548\u7684 spark \u62A5\u544A\u94FE\u63A5\u3002",
  "error.unsupportedHost": "\u8FD9\u4E2A\u94FE\u63A5\u7684\u4E3B\u673A\u6CA1\u6709\u914D\u7F6E\u7ED9\u5F53\u524D\u67E5\u770B\u5668\u3002",
  "error.timeout": "\u62C9\u53D6\u62A5\u544A\u8D85\u65F6\u3002",
  "error.fetchFailed": "\u65E0\u6CD5\u8FDE\u63A5 spark \u5185\u5BB9\u5B58\u50A8\u3002",
  "error.invalidReport": "\u65E0\u6CD5\u89E3\u7801\u8FD9\u4EFD spark \u62A5\u544A\u3002",
  "error.tooLarge": "\u8FD9\u4EFD spark \u62A5\u544A\u592A\u5927\uFF0C\u65E0\u6CD5\u5728\u8FD9\u91CC\u6253\u5F00\u3002",
  "error.invalidFile": "\u65E0\u6CD5\u8BFB\u53D6\u672C\u5730 spark \u62A5\u544A\u6587\u4EF6\u3002",
  "error.other": "\u6253\u5F00\u62A5\u544A\u65F6\u51FA\u73B0\u4E86\u95EE\u9898\u3002",
  "error.cacheLost": "\u8FD9\u4EFD\u62A5\u544A\u5DF2\u4E0D\u5728\u67E5\u770B\u7F13\u5B58\u4E2D\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u94FE\u63A5\u6216\u672C\u5730\u6587\u4EF6\u52A0\u8F7D\u3002",
  "a11y.spark": "Spark \u62A5\u544A\u67E5\u770B\u5668",
  "a11y.expand": "\u5C55\u5F00\u65B9\u6CD5",
  "a11y.collapse": "\u6536\u8D77\u65B9\u6CD5",
  "a11y.loading": "\u6B63\u5728\u52A0\u8F7D\u62A5\u544A",
  "a11y.openOriginal": "\u5728 spark.lucko.me \u6253\u5F00\u539F\u62A5\u544A",
  "a11y.thread": "\u5206\u6790\u7684\u7EBF\u7A0B",
  "a11y.children": "\u5C55\u5F00 {count} \u4E2A\u5B50\u65B9\u6CD5",
  "report.localFile": "\u672C\u5730\u6587\u4EF6"
};

// src/client/constants.ts
var SPARK_TAB_ID = "spark-viewer-to-dsh";
var SPARK_TAB_KIND = "spark-report";

// src/client/ReportBody.tsx
var React = __toESM(require("react"), 1);

// src/client/api.ts
var API_BASE = "/spark-viewer/api";
var SparkApiError = class extends Error {
  constructor(code, message) {
    super(message ?? code);
    this.code = code;
    this.name = "SparkApiError";
  }
  code;
};
async function parseJson(response) {
  let body;
  try {
    body = await response.json();
  } catch {
    if (!response.ok) throw new SparkApiError("INTERNAL");
    throw new SparkApiError("INVALID_REPORT");
  }
  if (!response.ok || typeof body === "object" && body !== null && body.ok === false) {
    const error = body?.error;
    throw new SparkApiError(
      typeof error?.code === "string" ? error.code : "INTERNAL",
      typeof error?.message === "string" ? error.message : void 0
    );
  }
  return body;
}
async function apiReport(reportId, signal) {
  let response;
  try {
    response = await fetch(`${API_BASE}/report?id=${encodeURIComponent(reportId)}`, {
      signal,
      headers: { accept: "application/json" }
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new SparkApiError("FETCH_FAILED", error instanceof Error ? error.message : void 0);
  }
  const body = await parseJson(response);
  const sourceKind = body.sourceKind === "local" ? "local" : "remote";
  return {
    reportId: typeof body.reportId === "string" ? body.reportId : reportId,
    sourceKind,
    ...typeof body.url === "string" ? { url: body.url } : {},
    ...typeof body.file === "string" ? { file: body.file } : {},
    summary: body.summary,
    report: body.report
  };
}
async function apiLatest(sessionId, signal) {
  let response;
  try {
    response = await fetch(`${API_BASE}/latest?sessionId=${encodeURIComponent(sessionId)}`, {
      signal,
      headers: { accept: "application/json" }
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new SparkApiError("FETCH_FAILED", error instanceof Error ? error.message : void 0);
  }
  const body = await parseJson(response);
  const latest = body.latest;
  if (typeof latest?.reportId !== "string") return null;
  if (latest.cached === false) {
    throw new SparkApiError(
      "NOT_FOUND",
      "This report is no longer in the viewer cache; open the link or local file again to reload it."
    );
  }
  return { reportId: latest.reportId };
}
async function apiFetchUrl(url, sessionId, signal) {
  let response;
  try {
    response = await fetch(`${API_BASE}/fetch`, {
      method: "POST",
      signal,
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ url, sessionId })
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new SparkApiError("FETCH_FAILED", error instanceof Error ? error.message : void 0);
  }
  const body = await parseJson(response);
  return {
    reportId: body.reportId,
    type: body.type,
    sourceKind: body.sourceKind === "local" ? "local" : "remote",
    ...typeof body.url === "string" ? { url: body.url } : {},
    ...typeof body.file === "string" ? { file: body.file } : {},
    summary: body.summary
  };
}

// src/client/analysis.ts
var PAPER_GENERATED_PREFIX = "com.destroystokyo.paper.event.executor.asm.generated.";
var NON_MOD_SOURCES = /* @__PURE__ */ new Set(["minecraft", "java"]);
var MAX_MERGED_NODES = 2e4;
var MAX_MERGED_DEPTH = 120;
var MAX_FLAME_FRAMES = 8e3;
var MIN_FLAME_WIDTH = 0.6;
function sourceIdForNode(node, maps) {
  if (node.className === "" || node.className.startsWith(PAPER_GENERATED_PREFIX)) return void 0;
  const methodSource = node.methodName && node.methodDesc ? maps.methodSources?.[`${node.className};${node.methodName};${node.methodDesc}`] : void 0;
  if (methodSource !== void 0 && methodSource !== "") return methodSource;
  const lineSource = node.lineNumber > 0 ? maps.lineSources?.[`${node.className};${node.lineNumber}`] : void 0;
  if (lineSource !== void 0 && lineSource !== "") return lineSource;
  const classSource = maps.classSources?.[node.className];
  return classSource !== void 0 && classSource !== "" ? classSource : void 0;
}
function isModSource(sourceId) {
  return sourceId !== void 0 && sourceId !== "" && !NON_MOD_SOURCES.has(sourceId.toLowerCase());
}
function collectModStacks(nodes, threads, maps) {
  const nodeSource = new Array(nodes.length);
  const modIds = /* @__PURE__ */ new Set();
  for (const node of nodes) {
    const source = sourceIdForNode(node, maps);
    nodeSource[node.id] = source;
    if (isModSource(source)) modIds.add(source);
  }
  const rootsBySource = /* @__PURE__ */ new Map();
  for (const source of modIds) rootsBySource.set(source, []);
  let totalTimeMs = 0;
  for (const thread of threads) {
    totalTimeMs += thread.time;
    const visit = (id, target) => {
      const node = nodes[id];
      if (node === void 0) return;
      if (nodeSource[id] === target) {
        rootsBySource.get(target)?.push(id);
        return;
      }
      for (const child of node.children) visit(child, target);
    };
    for (const target of modIds) {
      for (const root of thread.children) visit(root, target);
    }
  }
  const sources = [...rootsBySource.entries()].map(([id, roots]) => ({
    id,
    roots,
    totalTimeMs: roots.reduce((total, id2) => total + (nodes[id2]?.time ?? 0), 0)
  })).filter((source) => source.totalTimeMs > 0).sort((a, b) => b.totalTimeMs - a.totalTimeMs);
  return {
    totalTimeMs,
    sources
  };
}
function buildMergedStackTree(nodes, rootIds) {
  let nextId = 0;
  let truncated = false;
  const merge = (ids, depth) => {
    const grouped = /* @__PURE__ */ new Map();
    for (const id of ids) {
      const node = nodes[id];
      if (node === void 0 || node.time <= 0) continue;
      const key = `${node.className}\0${node.methodName}\0${node.methodDesc}`;
      let group = grouped.get(key);
      if (group === void 0) {
        group = [];
        grouped.set(key, group);
      }
      group.push(id);
    }
    const merged = [];
    for (const group of grouped.values()) {
      if (nextId >= MAX_MERGED_NODES) {
        truncated = true;
        break;
      }
      const first = nodes[group[0]];
      if (first === void 0) continue;
      const childIds = [];
      for (const id of group) {
        const node2 = nodes[id];
        if (node2 !== void 0) childIds.push(...node2.children);
      }
      const node = {
        id: nextId++,
        className: first.className,
        methodName: first.methodName,
        methodDesc: first.methodDesc,
        lineNumber: first.lineNumber,
        timeMs: group.reduce((total, id) => total + (nodes[id]?.time ?? 0), 0),
        children: []
      };
      if (depth < MAX_MERGED_DEPTH) {
        node.children = merge(childIds, depth + 1);
      } else if (childIds.length > 0) {
        truncated = true;
      }
      merged.push(node);
    }
    return merged.sort((a, b) => b.timeMs - a.timeMs);
  };
  const roots = merge(rootIds, 0);
  return { roots, nodeCount: nextId, truncated };
}
function sortedChildren(nodes, node) {
  return node.children.map((id) => nodes[id]).filter((child) => child !== void 0).filter((child) => child.time > 0).sort((a, b) => b.time - a.time);
}
function layoutFlameGraph(nodes, rootIds, totalTimeMs, width) {
  const frames = [];
  let maxDepth = 0;
  let truncated = false;
  if (width <= 0 || totalTimeMs <= 0) return { frames, maxDepth, truncated };
  const visit = (id, x, frameWidth, depth, key) => {
    if (frames.length >= MAX_FLAME_FRAMES) {
      truncated = true;
      return;
    }
    const node = nodes[id];
    if (node === void 0 || node.time <= 0 || frameWidth < MIN_FLAME_WIDTH) return;
    frames.push({
      key,
      nodeId: id,
      depth,
      x,
      width: frameWidth,
      timeMs: node.time,
      percent: node.time / totalTimeMs * 100
    });
    if (depth > maxDepth) maxDepth = depth;
    const children = sortedChildren(nodes, node);
    let cursor2 = x;
    for (const child of children) {
      const childWidth = frameWidth * (child.time / node.time);
      const remaining = x + frameWidth - cursor2;
      if (remaining < MIN_FLAME_WIDTH) break;
      if (childWidth >= MIN_FLAME_WIDTH) {
        visit(child.id, cursor2, Math.min(childWidth, remaining), depth + 1, `${key}/${child.id}`);
      }
      cursor2 += childWidth;
      if (cursor2 >= x + frameWidth) break;
    }
  };
  let cursor = 0;
  for (const id of rootIds) {
    const node = nodes[id];
    if (node === void 0) continue;
    const frameWidth = width * (node.time / totalTimeMs);
    if (frameWidth >= MIN_FLAME_WIDTH) visit(id, cursor, Math.min(frameWidth, width - cursor), 0, String(id));
    cursor += frameWidth;
    if (cursor >= width) break;
  }
  return { frames, maxDepth, truncated };
}

// src/client/format.ts
function formatMs(ms) {
  if (ms === void 0 || !Number.isFinite(ms)) return "\u2014";
  if (Math.abs(ms) >= 1e3) {
    const seconds = ms / 1e3;
    return `${seconds.toFixed(seconds >= 10 ? 1 : 2)} s`;
  }
  if (Math.abs(ms) >= 100) return `${Math.round(ms)} ms`;
  if (Math.abs(ms) >= 10) return `${Number(ms.toFixed(1))} ms`;
  return `${Number(ms.toFixed(2))} ms`;
}
function isAllocationMode(mode) {
  return mode === 1;
}
function formatSampleValue(value, mode) {
  return isAllocationMode(mode) ? formatBytes(value) : formatMs(value);
}
function formatSamplingInterval(interval, mode) {
  if (interval === void 0 || !Number.isFinite(interval)) return "\u2014";
  return isAllocationMode(mode) ? formatBytes(interval) : formatMs(interval / 1e3);
}
function formatPercent(value, digits = 2) {
  if (value === void 0 || !Number.isFinite(value)) return "\u2014";
  return `${value.toFixed(digits)}%`;
}
function formatBytes(bytes) {
  if (bytes === void 0 || !Number.isFinite(bytes)) return "\u2014";
  if (Math.abs(bytes) < 1024) return `${Math.round(bytes)} B`;
  const units = ["KB", "MB", "GB", "TB", "PB"];
  let value = bytes;
  let index = -1;
  do {
    value /= 1024;
    index += 1;
  } while (Math.abs(value) >= 1024 && index < units.length - 1);
  return `${value.toFixed(value >= 100 ? 0 : value >= 10 ? 1 : 2)} ${units[index]}`;
}
function formatNumber(value, digits = 2) {
  if (value === void 0 || !Number.isFinite(value)) return "\u2014";
  return Number(value.toFixed(digits)).toLocaleString();
}
function formatDuration(ms) {
  if (ms === void 0 || !Number.isFinite(ms) || ms <= 0) return "\u2014";
  const seconds = ms / 1e3;
  if (seconds < 60) return `${seconds.toFixed(seconds < 10 ? 2 : 1)} s`;
  const minutes = Math.floor(seconds / 60);
  const rest = Math.round(seconds % 60);
  if (minutes < 60) return `${minutes} min ${rest} s`;
  const hours = Math.floor(minutes / 60);
  return `${hours} h ${minutes % 60} min`;
}
function formatDate(timestamp) {
  if (timestamp === void 0 || !Number.isFinite(timestamp) || timestamp <= 0) return "\u2014";
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "\u2014";
  return date.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function formatValue(value) {
  if (value === void 0 || value === null || value === "") return "\u2014";
  if (typeof value === "number") return formatNumber(value, 2);
  if (typeof value === "boolean") return value ? "Yes" : "No";
  const text = String(value);
  return text.length > 600 ? `${text.slice(0, 600)}\u2026` : text;
}
function shortClassName(className) {
  if (className === "") return "";
  const index = className.lastIndexOf(".");
  return index === -1 ? className : className.slice(index + 1);
}
function fileName(path) {
  if (path === void 0 || path === "") return "";
  const parts = path.split(/[\\/]/).filter(Boolean);
  return parts[parts.length - 1] ?? path;
}
function methodTitle(node) {
  const name = node.methodName || "unknown";
  const desc = node.methodDesc ? node.methodDesc : "";
  const where = node.className ? `${node.className}.${name}${desc}` : `${name}${desc}`;
  return node.lineNumber ? `${where} (line ${node.lineNumber})` : where;
}
function reportTypeLabel(type, t) {
  return t(`type.${type}`);
}
function platformLabel(platform) {
  if (platform === void 0) return "\u2014";
  const parts = [];
  if (platform.name) parts.push(platform.name);
  if (platform.version) parts.push(platform.version);
  if (platform.minecraftVersion) parts.push(`Minecraft ${platform.minecraftVersion}`);
  return parts.join(" \xB7 ") || "\u2014";
}
function indexedSignature(node) {
  return `${node.className}\0${node.methodName}\0${node.methodDesc ?? ""}`;
}
function aggregateMethods(nodes, thread) {
  if (thread === void 0 || thread.time <= 0) return [];
  const reachable = /* @__PURE__ */ new Set();
  const visit = (id) => {
    if (reachable.has(id)) return;
    reachable.add(id);
    const node = nodes[id];
    if (node === void 0) return;
    for (const child of node.children) visit(child);
  };
  for (const root of thread.children) visit(root);
  const aggregates = /* @__PURE__ */ new Map();
  let totalSelf = 0;
  for (const id of reachable) {
    const node = nodes[id];
    if (node === void 0) continue;
    let childTime = 0;
    for (const child of node.children) childTime += nodes[child]?.time ?? 0;
    const selfTime = Math.max(0, node.time - childTime);
    totalSelf += selfTime;
    const key = indexedSignature(node);
    let aggregate = aggregates.get(key);
    if (aggregate === void 0) {
      aggregate = {
        key,
        className: node.className,
        methodName: node.methodName,
        methodDesc: node.methodDesc,
        lineNumber: node.lineNumber,
        selfTimeMs: 0,
        totalTimeMs: 0
      };
      aggregates.set(key, aggregate);
    }
    aggregate.selfTimeMs += selfTime;
    aggregate.totalTimeMs += node.time;
  }
  const denominator = thread.time > 0 ? thread.time : totalSelf;
  return [...aggregates.values()].filter((method) => method.selfTimeMs > 0).map((method) => ({
    ...method,
    selfPercent: denominator > 0 ? method.selfTimeMs / denominator * 100 : 0,
    totalPercent: denominator > 0 ? method.totalTimeMs / denominator * 100 : 0
  }));
}
function errorText(t, error) {
  if (error === null) return "";
  let base;
  switch (error.code) {
    case "NOT_FOUND":
      base = t("error.notFound");
      break;
    case "UNSUPPORTED_TYPE":
      base = t("error.unsupportedType");
      break;
    case "INVALID_URL":
      base = t("error.invalidUrl");
      break;
    case "UNSUPPORTED_HOST":
      base = t("error.unsupportedHost");
      break;
    case "TIMEOUT":
      base = t("error.timeout");
      break;
    case "FETCH_FAILED":
      base = t("error.fetchFailed");
      break;
    case "INVALID_REPORT":
      base = t("error.invalidReport");
      break;
    case "REPORT_TOO_LARGE":
      base = t("error.tooLarge");
      break;
    case "INVALID_FILE":
      base = t("error.invalidFile");
      break;
    case "CACHE_LOST":
      base = t("error.cacheLost");
      break;
    default:
      base = error.message || t("error.other");
      break;
  }
  const detail = error.message?.trim() ?? "";
  const canAddDetail = ["INVALID_URL", "UNSUPPORTED_HOST", "UNSUPPORTED_TYPE", "FETCH_FAILED", "INVALID_REPORT", "INVALID_FILE", "BAD_REQUEST", "BAD_CONFIG"].includes(error.code);
  if (canAddDetail && detail !== "" && !base.includes(detail)) return `${base} ${detail}`;
  return base;
}

// src/client/ReportBody.tsx
function asViewError(error) {
  if (error instanceof SparkApiError) return { code: error.code, message: error.message };
  if (error instanceof Error) return { code: "INTERNAL", message: error.message };
  return { code: "INTERNAL" };
}
function isAbortError(error) {
  return error instanceof DOMException && error.name === "AbortError" || error instanceof Error && error.name === "AbortError";
}
function SparkMark({ size = 18, className, muted = false }) {
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      className,
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      focusable: "false",
      style: muted ? { color: "var(--dsw-alias-label-tertiary)" } : void 0
    },
    /* @__PURE__ */ React.createElement("rect", { x: "2.2", y: "4.2", width: "9.2", height: "3.2", rx: "1.1", fill: "currentColor", opacity: "0.95" }),
    /* @__PURE__ */ React.createElement("rect", { x: "7.2", y: "9.1", width: "12.6", height: "3.2", rx: "1.1", fill: "currentColor", opacity: "0.78" }),
    /* @__PURE__ */ React.createElement("rect", { x: "4.6", y: "14", width: "14.2", height: "3.2", rx: "1.1", fill: "currentColor", opacity: "0.58" }),
    /* @__PURE__ */ React.createElement("rect", { x: "13.4", y: "18.9", width: "7.8", height: "1.9", rx: "0.95", fill: "currentColor", opacity: "0.36" })
  );
}
function SparkGuideIcon({ size = 16, className }) {
  return /* @__PURE__ */ React.createElement(SparkMark, { size, className });
}
function RefreshIcon({ size = 16 }) {
  return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M19.5 8.5A8.2 8.2 0 1 0 20 15", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M19.7 4.8v4.2h-4.2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }));
}
function ExternalIcon({ size = 14 }) {
  return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M13.5 5H19v5.5M19 5l-8.2 8.2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }), /* @__PURE__ */ React.createElement("path", { d: "M18.5 14.2v3.6a1.2 1.2 0 0 1-1.2 1.2H6.7a1.2 1.2 0 0 1-1.2-1.2V7.2A1.2 1.2 0 0 1 6.7 6h3.8", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }));
}
function PlusIcon({ size = 14 }) {
  return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14M5 12h14", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round" }));
}
function CloseIcon({ size = 14 }) {
  return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M6 6l12 12M18 6L6 18", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round" }));
}
function SearchIcon({ size = 14 }) {
  return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("circle", { cx: "10.5", cy: "10.5", r: "5.8", stroke: "currentColor", strokeWidth: "1.8" }), /* @__PURE__ */ React.createElement("path", { d: "M15 15l4.2 4.2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }));
}
function ChevronIcon({ open, size = 14 }) {
  return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", style: { transform: open ? "rotate(90deg)" : void 0 } }, /* @__PURE__ */ React.createElement("path", { d: "M9 5l7 7-7 7", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" }));
}
function Spinner() {
  return /* @__PURE__ */ React.createElement("span", { className: "spk-spinner", "aria-hidden": "true" });
}
function ErrorBanner({ text, t, onRetry }) {
  return /* @__PURE__ */ React.createElement("div", { className: "spk-errorBanner", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, text), onRetry !== void 0 && /* @__PURE__ */ React.createElement("button", { type: "button", className: "spk-linkBtn", onClick: onRetry }, t("header.reload")));
}
function UrlForm({ t, value, onChange, onSubmit, busy, error, autoFocus }) {
  const id = React.useId();
  return /* @__PURE__ */ React.createElement("form", { className: "spk-form", onSubmit }, /* @__PURE__ */ React.createElement("label", { className: "spk-formLabel", htmlFor: id }, t("form.label")), /* @__PURE__ */ React.createElement("div", { className: "spk-inputRow" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      id,
      className: "spk-input",
      type: "text",
      inputMode: "url",
      autoCapitalize: "off",
      autoCorrect: "off",
      spellCheck: false,
      placeholder: t("form.placeholder"),
      value,
      onChange: (event) => onChange(event.currentTarget.value),
      disabled: busy,
      autoFocus
    }
  ), /* @__PURE__ */ React.createElement("button", { className: "spk-primary", type: "submit", disabled: busy || value.trim() === "" }, busy ? t("form.loading") : t("form.submit"))), /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("form.hint")), error !== null && /* @__PURE__ */ React.createElement("div", { className: "spk-formError", role: "alert" }, errorText(t, error)));
}
function Header({
  t,
  report,
  busy,
  formOpen,
  onToggleForm,
  onReload
}) {
  return /* @__PURE__ */ React.createElement("header", { className: "spk-header" }, /* @__PURE__ */ React.createElement("div", { className: "spk-brand" }, /* @__PURE__ */ React.createElement("span", { className: "spk-brandMark" }, /* @__PURE__ */ React.createElement(SparkMark, { size: 18 })), /* @__PURE__ */ React.createElement("span", { className: "spk-brandText" }, t("tab.title"))), /* @__PURE__ */ React.createElement("div", { className: "spk-headerActions" }, report !== null && report.url !== void 0 && /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-headerBtn",
      onClick: onToggleForm,
      title: formOpen ? t("header.closeForm") : t("header.openLink"),
      "aria-expanded": formOpen
    },
    formOpen ? /* @__PURE__ */ React.createElement(CloseIcon, null) : /* @__PURE__ */ React.createElement(PlusIcon, null),
    /* @__PURE__ */ React.createElement("span", null, formOpen ? t("header.closeForm") : t("header.openLink"))
  ), report !== null && /* @__PURE__ */ React.createElement(
    "a",
    {
      className: "spk-iconBtn",
      href: report.url,
      target: "_blank",
      rel: "noreferrer",
      title: t("header.openOriginal"),
      "aria-label": t("a11y.openOriginal")
    },
    /* @__PURE__ */ React.createElement(ExternalIcon, null)
  ), report !== null && /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-iconBtn",
      onClick: onReload,
      disabled: busy,
      title: t("header.reload"),
      "aria-label": t("header.reload")
    },
    busy ? /* @__PURE__ */ React.createElement(Spinner, null) : /* @__PURE__ */ React.createElement(RefreshIcon, null)
  )));
}
function LoadingState({ t }) {
  return /* @__PURE__ */ React.createElement("div", { className: "spk-center", role: "status", "aria-label": t("a11y.loading") }, /* @__PURE__ */ React.createElement(Spinner, null), /* @__PURE__ */ React.createElement("span", null, t("form.loading")));
}
function EmptyState({
  t,
  error,
  url,
  setUrl,
  onSubmit,
  busy,
  formError
}) {
  return /* @__PURE__ */ React.createElement("div", { className: "spk-empty" }, /* @__PURE__ */ React.createElement("div", { className: "spk-emptyArt" }, /* @__PURE__ */ React.createElement(SparkMark, { size: 38 })), /* @__PURE__ */ React.createElement("h2", { className: "spk-emptyTitle" }, error === null ? t("empty.title") : t("error.title")), /* @__PURE__ */ React.createElement("p", { className: "spk-emptyBody" }, error === null ? t("empty.body") : errorText(t, error)), /* @__PURE__ */ React.createElement(
    UrlForm,
    {
      t,
      value: url,
      onChange: setUrl,
      onSubmit,
      busy,
      error: formError,
      autoFocus: true
    }
  ));
}
function StatCard({
  label,
  value,
  caption,
  tone,
  children
}) {
  return /* @__PURE__ */ React.createElement("div", { className: "spk-stat" }, /* @__PURE__ */ React.createElement("div", { className: "spk-statLabel" }, label), /* @__PURE__ */ React.createElement("div", { className: `spk-statValue${tone === void 0 ? "" : ` spk-tone-${tone}`}` }, value), caption !== void 0 && /* @__PURE__ */ React.createElement("div", { className: "spk-statCaption" }, caption), children);
}
function Meter({ ratio, tone, label }) {
  const percent = Math.max(0, Math.min(100, ratio * 100));
  return /* @__PURE__ */ React.createElement("div", { className: "spk-meter", role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(percent) }, /* @__PURE__ */ React.createElement("div", { className: `spk-meterFill${tone === void 0 ? "" : ` spk-meter-${tone}`}`, style: { width: `${percent}%` } }));
}
function tpsTone(value, target) {
  if (value === void 0 || !Number.isFinite(value) || value <= 0) return void 0;
  if (value >= target * 0.95) return "good";
  if (value >= target * 0.9) return "warn";
  return "bad";
}
function msptTone(p95, maxIdeal) {
  if (p95 === void 0 || !Number.isFinite(p95) || p95 <= 0) return void 0;
  if (p95 <= maxIdeal * 0.5) return "good";
  if (p95 <= maxIdeal) return "warn";
  return "bad";
}
function heapTone(used, max) {
  if (used === void 0 || max === void 0 || !Number.isFinite(used) || !Number.isFinite(max) || max <= 0) return void 0;
  const ratio = used / max;
  if (ratio >= 0.9) return "bad";
  if (ratio >= 0.65) return "warn";
  return "good";
}
function MethodLabel({ method, showLine = false }) {
  return /* @__PURE__ */ React.createElement("span", { className: "spk-methodLabel", title: methodTitle(method) }, /* @__PURE__ */ React.createElement("span", { className: "spk-methodClass" }, showLine && method.className ? `${method.className}` : shortClassName(method.className)), method.className !== "" && /* @__PURE__ */ React.createElement("span", { className: "spk-methodDot" }, "."), /* @__PURE__ */ React.createElement("span", { className: "spk-methodName" }, method.methodName || "unknown"), method.methodDesc && /* @__PURE__ */ React.createElement("span", { className: "spk-methodDesc" }, method.methodDesc), showLine && method.lineNumber !== void 0 && method.lineNumber > 0 && /* @__PURE__ */ React.createElement("span", { className: "spk-methodLine" }, ":", method.lineNumber));
}
function HotMethodRow({
  index,
  method,
  ratio,
  mode,
  t
}) {
  return /* @__PURE__ */ React.createElement("div", { className: "spk-hotRow" }, /* @__PURE__ */ React.createElement("span", { className: "spk-rank" }, index + 1), /* @__PURE__ */ React.createElement("div", { className: "spk-hotBody" }, /* @__PURE__ */ React.createElement("div", { className: "spk-hotBar", style: { width: `${Math.max(1, Math.min(100, ratio))}%` } }), /* @__PURE__ */ React.createElement("div", { className: "spk-hotText" }, /* @__PURE__ */ React.createElement(MethodLabel, { method, showLine: true })), /* @__PURE__ */ React.createElement("div", { className: "spk-hotValue" }, /* @__PURE__ */ React.createElement("strong", null, formatSampleValue(method.selfTimeMs, mode)), /* @__PURE__ */ React.createElement("span", null, formatPercent(method.selfPercent)))));
}
function Facts({ items }) {
  return /* @__PURE__ */ React.createElement("div", { className: "spk-facts" }, items.map((item) => /* @__PURE__ */ React.createElement("div", { className: "spk-fact", key: item.label }, /* @__PURE__ */ React.createElement("span", { className: "spk-factLabel" }, item.label), /* @__PURE__ */ React.createElement("span", { className: "spk-factValue", title: item.value }, item.value))));
}
function OverviewTab({ loaded, t }) {
  const model = loaded.report;
  const metadata = model.metadata ?? {};
  const stats = metadata.platformStatistics ?? {};
  const tps = stats.tps;
  const mspt = stats.mspt;
  const heap = stats.memory?.heap;
  const mode = metadata.samplerMode ?? 0;
  const targetTps = tps?.gameTargetTps !== void 0 && tps.gameTargetTps > 0 ? tps.gameTargetTps : 20;
  const maxIdeal = mspt?.gameMaxIdealMspt !== void 0 && mspt.gameMaxIdealMspt > 0 ? mspt.gameMaxIdealMspt : 50;
  const heapRatio = heap?.used !== void 0 && heap?.max !== void 0 && heap.max > 0 ? heap.used / heap.max : 0;
  const captured = formatDate(model.metadata.startTime ?? model.metadata.generatedTime);
  const facts = [];
  if (metadata.user?.name) facts.push({ label: t("metadata.user"), value: metadata.user.name });
  facts.push({ label: t("overview.captured"), value: captured });
  facts.push({ label: t("overview.sources"), value: String(loaded.summary.sourceCount ?? metadata.sources?.length ?? 0) });
  if (model.type === "sampler") {
    facts.push({ label: t("overview.threads"), value: String(loaded.summary.threadCount ?? model.threads?.length ?? 0) });
    facts.push({ label: t("overview.nodes"), value: formatNumber(loaded.summary.nodeCount ?? model.nodes?.length ?? 0, 0) });
  } else if (model.type === "heap") {
    facts.push({ label: t("heap.types"), value: formatNumber(loaded.summary.entryCount ?? model.entries?.length ?? 0, 0) });
  } else {
    facts.push({ label: t("overview.windows"), value: String(loaded.summary.windowCount ?? model.timeWindowStatistics?.length ?? 0) });
  }
  return /* @__PURE__ */ React.createElement("div", { className: "spk-overview" }, /* @__PURE__ */ React.createElement("div", { className: "spk-overviewHead" }, /* @__PURE__ */ React.createElement("div", { className: "spk-overviewTitle" }, platformLabel(metadata.platform)), /* @__PURE__ */ React.createElement("div", { className: "spk-overviewSub" }, reportTypeLabel(model.type, t), " \xB7 ", loaded.sourceKind === "local" && loaded.file !== void 0 ? fileName(loaded.file) : loaded.reportId)), /* @__PURE__ */ React.createElement(Facts, { items: facts }), /* @__PURE__ */ React.createElement("div", { className: "spk-statsGrid" }, tps !== void 0 && /* @__PURE__ */ React.createElement(
    StatCard,
    {
      label: t("overview.tps"),
      value: formatNumber(tps.last1m, 2),
      caption: t("overview.tpsCaption", {
        first: t("overview.last5m"),
        a: formatNumber(tps.last5m, 2),
        second: t("overview.last15m"),
        b: formatNumber(tps.last15m, 2)
      }),
      tone: tpsTone(tps.last1m, targetTps)
    }
  ), mspt?.last1m !== void 0 && /* @__PURE__ */ React.createElement(
    StatCard,
    {
      label: t("overview.mspt"),
      value: `${formatNumber(mspt.last1m.mean, 2)} ms`,
      caption: t("overview.msptCaption", {
        window: t("overview.last1m"),
        p95: formatNumber(mspt.last1m.percentile95, 2)
      }),
      tone: msptTone(mspt.last1m.percentile95, maxIdeal)
    }
  ), heap !== void 0 && /* @__PURE__ */ React.createElement(
    StatCard,
    {
      label: t("overview.heap"),
      value: formatBytes(heap.used),
      caption: heap.max !== void 0 && heap.max > 0 ? t("overview.heapCaptionMax", {
        percent: formatPercent(heapRatio * 100, 1),
        max: formatBytes(heap.max)
      }) : t("overview.heapCaptionCommitted", { size: formatBytes(heap.committed) }),
      tone: heapTone(heap.used, heap.max)
    },
    heap.max !== void 0 && heap.max > 0 && /* @__PURE__ */ React.createElement(Meter, { ratio: heapRatio, tone: heapTone(heap.used, heap.max), label: t("overview.heap") })
  ), model.type === "sampler" && /* @__PURE__ */ React.createElement(
    StatCard,
    {
      label: t("overview.sampled"),
      value: formatDuration(loaded.summary.durationMs),
      caption: t("overview.sampledCaption", {
        interval: formatSamplingInterval(metadata.interval, mode),
        ticks: formatNumber(metadata.numberOfTicks ?? 0, 0)
      })
    }
  ), model.type === "heap" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(StatCard, { label: t("heap.totalSize"), value: formatBytes(loaded.summary.heapBytes) }), /* @__PURE__ */ React.createElement(StatCard, { label: t("heap.instancesTotal"), value: formatNumber((model.entries ?? []).reduce((total, entry) => total + entry.instances, 0), 0) })), model.type === "health" && /* @__PURE__ */ React.createElement(StatCard, { label: t("overview.windows"), value: String(loaded.summary.windowCount ?? model.timeWindowStatistics?.length ?? 0) })), model.type === "sampler" && Array.isArray(loaded.summary.topMethods) && loaded.summary.topMethods.length > 0 && /* @__PURE__ */ React.createElement("section", { className: "spk-section" }, /* @__PURE__ */ React.createElement("h3", { className: "spk-sectionTitle" }, t("overview.hotspots")), /* @__PURE__ */ React.createElement("div", { className: "spk-hotList" }, loaded.summary.topMethods.slice(0, 6).map((method, index) => /* @__PURE__ */ React.createElement(
    HotMethodRow,
    {
      key: `${method.className}:${method.methodName}:${index}`,
      index,
      method,
      ratio: method.selfPercent / (loaded.summary.topMethods?.[0]?.selfPercent || 1) * 100,
      mode,
      t
    }
  )))), model.type === "heap" && Array.isArray(loaded.summary.topEntries) && loaded.summary.topEntries.length > 0 && /* @__PURE__ */ React.createElement("section", { className: "spk-section" }, /* @__PURE__ */ React.createElement("h3", { className: "spk-sectionTitle" }, t("overview.heapTop")), /* @__PURE__ */ React.createElement("div", { className: "spk-heapList" }, loaded.summary.topEntries.slice(0, 5).map((entry, index) => /* @__PURE__ */ React.createElement("div", { className: "spk-heapRow", key: `${entry.type}:${index}` }, /* @__PURE__ */ React.createElement("span", { className: "spk-rank" }, index + 1), /* @__PURE__ */ React.createElement("div", { className: "spk-heapBody" }, /* @__PURE__ */ React.createElement("div", { className: "spk-heapBar", style: { width: `${Math.max(1, Math.min(100, entry.size / (loaded.summary.topEntries?.[0]?.size || 1) * 100))}%` } }), /* @__PURE__ */ React.createElement("div", { className: "spk-heapName", title: entry.type }, entry.type), /* @__PURE__ */ React.createElement("div", { className: "spk-heapValue" }, /* @__PURE__ */ React.createElement("strong", null, formatBytes(entry.size)), /* @__PURE__ */ React.createElement("span", null, formatNumber(entry.instances, 0), "\xD7"))))))));
}
function sortedNodes(nodes, node) {
  return node.children.map((id) => nodes[id]).filter((child) => child !== void 0).sort((a, b) => b.time - a.time);
}
function initialExpanded(nodes, thread) {
  const expanded = /* @__PURE__ */ new Set();
  const roots = thread.children.map((id) => nodes[id]).filter((node) => node !== void 0).sort((a, b) => b.time - a.time).slice(0, 3);
  for (const root of roots) {
    expanded.add(root.id);
    const heavy = sortedNodes(nodes, root)[0];
    if (heavy !== void 0) expanded.add(heavy.id);
  }
  return expanded;
}
function topLevels(nodes, thread, levels) {
  const ids = /* @__PURE__ */ new Set();
  const visit = (id, depth) => {
    if (depth >= levels || ids.has(id)) return;
    ids.add(id);
    const node = nodes[id];
    if (node === void 0) return;
    for (const child of node.children) visit(child, depth + 1);
  };
  for (const root of thread.children) visit(root, 0);
  return ids;
}
var MAX_VISIBLE_TREE_ROWS = 2500;
function CallTree({
  nodes,
  thread,
  expanded,
  setExpanded,
  query,
  mode,
  t
}) {
  const filter = query.trim().toLowerCase();
  const search = React.useMemo(() => {
    const ancestors = /* @__PURE__ */ new Set();
    const matches = /* @__PURE__ */ new Set();
    const onPath = /* @__PURE__ */ new Set();
    if (filter === "") return { ancestors, matches, onPath, hasMatches: true };
    const memo = /* @__PURE__ */ new Map();
    const hasMatch = (id) => {
      const known = memo.get(id);
      if (known !== void 0) return known;
      const node = nodes[id];
      if (node === void 0) {
        memo.set(id, false);
        return false;
      }
      let found = methodTitle(node).toLowerCase().includes(filter);
      for (const child of node.children) {
        if (hasMatch(child)) found = true;
      }
      memo.set(id, found);
      return found;
    };
    for (const root of thread.children) hasMatch(root);
    const visited = /* @__PURE__ */ new Set();
    const collect = (id) => {
      if (visited.has(id) || !hasMatch(id)) return;
      visited.add(id);
      const node = nodes[id];
      if (node === void 0) return;
      if (methodTitle(node).toLowerCase().includes(filter)) matches.add(id);
      for (const child of node.children) {
        if (hasMatch(child)) {
          ancestors.add(id);
          collect(child);
        }
      }
    };
    for (const root of thread.children) if (hasMatch(root)) collect(root);
    for (const id of ancestors) onPath.add(id);
    for (const id of matches) onPath.add(id);
    return { ancestors, matches, onPath, hasMatches: matches.size > 0 };
  }, [nodes, thread, filter]);
  React.useEffect(() => {
    if (filter === "" || search.ancestors.size === 0) return;
    setExpanded((current) => {
      let next;
      for (const id of search.ancestors) {
        if (current.has(id)) continue;
        next ??= new Set(current);
        next.add(id);
      }
      return next ?? current;
    });
  }, [filter, search, setExpanded]);
  const result = React.useMemo(() => {
    const out = [];
    let truncated = false;
    const visit = (id, depth, path) => {
      const node = nodes[id];
      if (node === void 0) return;
      if (out.length >= MAX_VISIBLE_TREE_ROWS) {
        truncated = true;
        return;
      }
      const hasChildren = node.children.length > 0;
      const open = expanded.has(id);
      out.push({ node, depth, hasChildren, open, path, matched: filter !== "" && search.matches.has(id) });
      if (hasChildren && open) {
        for (const child of sortedNodes(nodes, node)) {
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true;
            break;
          }
          visit(child.id, depth + 1, `${path}/${child.id}`);
        }
      }
    };
    if (filter !== "") {
      const visitFiltered = (id, depth, path) => {
        const node = nodes[id];
        if (node === void 0 || !search.onPath.has(id)) return;
        if (out.length >= MAX_VISIBLE_TREE_ROWS) {
          truncated = true;
          return;
        }
        out.push({ node, depth, hasChildren: false, open: true, path, matched: search.matches.has(id) });
        for (const child of sortedNodes(nodes, node)) {
          if (!search.onPath.has(child.id)) continue;
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true;
            break;
          }
          visitFiltered(child.id, depth + 1, `${path}/${child.id}`);
        }
      };
      for (const rootId of thread.children) visitFiltered(rootId, 0, String(rootId));
    } else {
      for (const rootId of thread.children) visit(rootId, 0, String(rootId));
    }
    return { rows: out, truncated };
  }, [nodes, thread, expanded, filter, search.matches, search.onPath]);
  if (filter !== "" && !search.hasMatches) return /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("profiler.noMatches"));
  if (result.rows.length === 0) return /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("profiler.noData"));
  const toggle = (id) => {
    const next = new Set(expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpanded(next);
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "spk-tree" }, result.rows.map(({ node, depth, hasChildren, open, path, matched }) => {
    const percent = thread.time > 0 ? node.time / thread.time * 100 : 0;
    return /* @__PURE__ */ React.createElement("div", { className: "spk-treeRow", key: path }, /* @__PURE__ */ React.createElement("span", { className: "spk-treeIndent", style: { width: `${Math.min(depth, 10) * 10}px` } }), hasChildren ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "spk-treeToggle",
        "aria-expanded": open,
        "aria-label": `${open ? t("a11y.collapse") : t("a11y.expand")}: ${methodTitle(node)}`,
        onClick: () => toggle(node.id)
      },
      /* @__PURE__ */ React.createElement(ChevronIcon, { open, size: 13 })
    ) : /* @__PURE__ */ React.createElement("span", { className: "spk-treeToggle spk-treeToggleSpacer", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: `spk-treeBody${hasChildren ? " spk-treeBodyClickable" : ""}${matched ? " spk-treeMatch" : ""}`,
        title: hasChildren && !open ? `${methodTitle(node)} \u2014 ${t("a11y.children", { count: node.children.length })}` : methodTitle(node),
        onClick: hasChildren ? () => toggle(node.id) : void 0
      },
      /* @__PURE__ */ React.createElement("div", { className: "spk-treeBar", style: { width: `${Math.max(0.6, Math.min(100, percent))}%` } }),
      /* @__PURE__ */ React.createElement("div", { className: "spk-treeText" }, /* @__PURE__ */ React.createElement(MethodLabel, { method: node, showLine: true })),
      /* @__PURE__ */ React.createElement("div", { className: "spk-treeValue" }, /* @__PURE__ */ React.createElement("strong", null, formatSampleValue(node.time, mode)), /* @__PURE__ */ React.createElement("span", { className: "spk-muted" }, formatPercent(percent)))
    ));
  })), result.truncated && /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("profiler.treeTruncated")));
}
function SearchInput({
  value,
  onChange,
  placeholder
}) {
  return /* @__PURE__ */ React.createElement("div", { className: "spk-search" }, /* @__PURE__ */ React.createElement(SearchIcon, null), /* @__PURE__ */ React.createElement(
    "input",
    {
      className: "spk-searchInput",
      type: "search",
      "aria-label": placeholder,
      placeholder,
      value,
      onChange: (event) => onChange(event.currentTarget.value)
    }
  ));
}
function ProfilerTab({ loaded, t }) {
  const nodes = loaded.report.nodes ?? [];
  const threads = loaded.report.threads ?? [];
  const [threadIndex, setThreadIndex] = React.useState(0);
  const [mode, setMode] = React.useState("tree");
  const [order, setOrder] = React.useState("self");
  const [query, setQuery] = React.useState("");
  const [expanded, setExpanded] = React.useState(() => /* @__PURE__ */ new Set());
  const threadSelectId = React.useId();
  const thread = threads[Math.min(threadIndex, Math.max(0, threads.length - 1))];
  const methods = React.useMemo(() => aggregateMethods(nodes, thread), [nodes, thread]);
  const samplerMode = loaded.report.metadata.samplerMode ?? 0;
  const allocation = isAllocationMode(samplerMode);
  React.useEffect(() => {
    setThreadIndex(0);
  }, [loaded.reportId]);
  React.useEffect(() => {
    setMode("tree");
    setOrder("self");
    setQuery("");
  }, [loaded.reportId]);
  React.useEffect(() => {
    setExpanded(thread === void 0 ? /* @__PURE__ */ new Set() : initialExpanded(nodes, thread));
  }, [loaded.reportId, threadIndex, nodes, thread]);
  if (thread === void 0) {
    return /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("profiler.noData"));
  }
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery === "" ? methods : methods.filter(
    (method) => `${method.className}.${method.methodName}${method.methodDesc}`.toLowerCase().includes(normalizedQuery)
  );
  const sorted = [...filtered].sort(
    (a, b) => order === "self" ? b.selfTimeMs - a.selfTimeMs : b.totalTimeMs - a.totalTimeMs
  );
  const maxValue = sorted[0]?.[order === "self" ? "selfTimeMs" : "totalTimeMs"] || 1;
  const expandTop = () => {
    setExpanded((current) => {
      const next = new Set(current);
      for (const id of topLevels(nodes, thread, 2)) next.add(id);
      return next;
    });
  };
  const collapseAll = () => {
    setExpanded(/* @__PURE__ */ new Set());
    if (query !== "") setQuery("");
  };
  return /* @__PURE__ */ React.createElement("div", { className: "spk-profiler" }, /* @__PURE__ */ React.createElement("div", { className: "spk-threadBar" }, threads.length > 1 ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("label", { className: "spk-threadLabel", htmlFor: threadSelectId }, t("profiler.thread")), /* @__PURE__ */ React.createElement(
    "select",
    {
      id: threadSelectId,
      className: "spk-select",
      value: threadIndex,
      onChange: (event) => setThreadIndex(Number(event.currentTarget.value))
    },
    threads.map((item, index) => /* @__PURE__ */ React.createElement("option", { key: `${item.name}:${index}`, value: index }, item.name, " \xB7 ", formatSampleValue(item.time, samplerMode)))
  )) : /* @__PURE__ */ React.createElement("div", { className: "spk-threadOnly" }, /* @__PURE__ */ React.createElement("span", { className: "spk-threadLabel" }, t("profiler.thread")), /* @__PURE__ */ React.createElement("span", { className: "spk-threadName", title: thread.name }, thread.name), /* @__PURE__ */ React.createElement("span", { className: "spk-muted" }, formatSampleValue(thread.time, samplerMode)))), /* @__PURE__ */ React.createElement("div", { className: "spk-toolbar" }, /* @__PURE__ */ React.createElement("div", { className: "spk-segment", role: "group", "aria-label": t("profiler.viewMode") }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-segBtn",
      "data-active": mode === "tree" ? "true" : void 0,
      "aria-pressed": mode === "tree",
      onClick: () => setMode("tree")
    },
    t("profiler.callTree")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-segBtn",
      "data-active": mode === "hot" ? "true" : void 0,
      "aria-pressed": mode === "hot",
      onClick: () => setMode("hot")
    },
    t("profiler.hotMethods")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-segBtn",
      "data-active": mode === "flame" ? "true" : void 0,
      "aria-pressed": mode === "flame",
      onClick: () => setMode("flame")
    },
    t("profiler.flameGraph")
  )), mode === "hot" && /* @__PURE__ */ React.createElement("div", { className: "spk-segment", role: "group", "aria-label": t("profiler.sortBy") }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-segBtn",
      title: allocation ? t("profiler.selfAllocatedHint") : t("profiler.selfTimeHint"),
      "data-active": order === "self" ? "true" : void 0,
      "aria-pressed": order === "self",
      onClick: () => setOrder("self")
    },
    allocation ? t("profiler.selfAllocated") : t("profiler.selfTime")
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-segBtn",
      title: allocation ? t("profiler.totalAllocatedHint") : t("profiler.totalTimeHint"),
      "data-active": order === "total" ? "true" : void 0,
      "aria-pressed": order === "total",
      onClick: () => setOrder("total")
    },
    allocation ? t("profiler.totalAllocated") : t("profiler.totalTime")
  )), mode === "tree" && /* @__PURE__ */ React.createElement(SearchInput, { value: query, onChange: setQuery, placeholder: t("profiler.searchPlaceholder") }), mode === "hot" && /* @__PURE__ */ React.createElement(SearchInput, { value: query, onChange: setQuery, placeholder: t("profiler.searchPlaceholder") }), mode === "tree" && /* @__PURE__ */ React.createElement("span", { className: "spk-treeActions" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "spk-textBtn", onClick: expandTop }, t("profiler.expandTop")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "spk-textBtn", onClick: collapseAll, disabled: expanded.size === 0 && query === "" }, t("profiler.collapseAll")))), mode === "tree" ? /* @__PURE__ */ React.createElement(CallTree, { nodes, thread, expanded, setExpanded, query, mode: samplerMode, t }) : mode === "flame" ? /* @__PURE__ */ React.createElement(FlameGraphView, { key: `${loaded.reportId}:${threadIndex}`, nodes, thread, mode: samplerMode, t }) : /* @__PURE__ */ React.createElement("div", { className: "spk-methodList" }, sorted.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, methods.length === 0 ? t("profiler.noData") : t("profiler.noMatches")), sorted.slice(0, 250).map((method, index) => {
    const value = order === "self" ? method.selfTimeMs : method.totalTimeMs;
    const percent = order === "self" ? method.selfPercent : method.totalPercent;
    return /* @__PURE__ */ React.createElement("div", { className: "spk-methodRow", key: method.key }, /* @__PURE__ */ React.createElement("span", { className: "spk-rank" }, index + 1), /* @__PURE__ */ React.createElement("div", { className: "spk-methodBody" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "spk-methodBar",
        style: { width: `${Math.max(1, Math.min(100, value / maxValue * 100))}%` }
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "spk-methodText" }, /* @__PURE__ */ React.createElement("div", { className: "spk-methodNameRow" }, /* @__PURE__ */ React.createElement("span", { className: "spk-methodName" }, method.methodName || "unknown"), method.methodDesc && /* @__PURE__ */ React.createElement("span", { className: "spk-methodDesc" }, method.methodDesc)), /* @__PURE__ */ React.createElement("div", { className: "spk-methodClass", title: methodTitle(method) }, method.className, method.lineNumber > 0 ? `:${method.lineNumber}` : "")), /* @__PURE__ */ React.createElement("div", { className: "spk-methodValue" }, /* @__PURE__ */ React.createElement("strong", null, formatSampleValue(value, samplerMode)), /* @__PURE__ */ React.createElement("span", null, formatPercent(percent)))));
  }), sorted.length > 250 && /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("profiler.truncatedMethods"))));
}
var FLAME_ROW_HEIGHT = 20;
var FLAME_RECT_HEIGHT = 18;
function useElementWidth() {
  const ref = React.useRef(null);
  const [width, setWidth] = React.useState(0);
  React.useEffect(() => {
    const element = ref.current;
    if (element === null) return;
    const measure = () => {
      setWidth(Math.max(0, Math.floor(element.getBoundingClientRect().width)));
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}
function FlameGraphView({
  nodes,
  thread,
  mode,
  t
}) {
  const [zoomPath, setZoomPath] = React.useState([]);
  const [selectedId, setSelectedId] = React.useState(null);
  const [boxRef, width] = useElementWidth();
  const zoomNode = zoomPath.length > 0 ? zoomPath[zoomPath.length - 1] : void 0;
  const zoomTotalTime = zoomNode === void 0 ? thread.time : nodes[zoomNode]?.time ?? 0;
  const layout = React.useMemo(() => {
    const rootIds = zoomNode === void 0 ? thread.children : [zoomNode];
    return layoutFlameGraph(nodes, rootIds, zoomTotalTime, width);
  }, [nodes, thread, zoomNode, zoomTotalTime, width]);
  const selected = selectedId !== null ? nodes[selectedId] : void 0;
  const selectedSelf = selected === void 0 ? 0 : Math.max(0, selected.time - selected.children.reduce((total, id) => total + (nodes[id]?.time ?? 0), 0));
  const svgHeight = Math.max(FLAME_ROW_HEIGHT, (layout.maxDepth + 1) * FLAME_ROW_HEIGHT + 2);
  return /* @__PURE__ */ React.createElement("div", { className: "spk-flame" }, /* @__PURE__ */ React.createElement("div", { className: "spk-flameCrumbs", "aria-label": t("profiler.flameGraph") }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-crumb",
      "data-current": zoomPath.length === 0 ? "true" : void 0,
      "aria-current": zoomPath.length === 0 ? "true" : void 0,
      onClick: () => setZoomPath([])
    },
    t("profiler.flameAll")
  ), zoomPath.map((id, index) => /* @__PURE__ */ React.createElement(React.Fragment, { key: `${id}:${index}` }, /* @__PURE__ */ React.createElement("span", { className: "spk-crumbSep", "aria-hidden": "true" }, "/"), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-crumb",
      title: nodes[id] === void 0 ? void 0 : methodTitle(nodes[id]),
      "aria-current": index === zoomPath.length - 1 ? "true" : void 0,
      onClick: () => setZoomPath(zoomPath.slice(0, index + 1))
    },
    nodes[id]?.methodName || "unknown"
  )))), /* @__PURE__ */ React.createElement("div", { className: "spk-flameBox", ref: boxRef }, width > 0 && layout.frames.length > 0 && /* @__PURE__ */ React.createElement(
    "svg",
    {
      className: "spk-flameSvg",
      width,
      height: svgHeight,
      viewBox: `0 0 ${width} ${svgHeight}`,
      role: "group",
      "aria-label": t("profiler.flameGraph")
    },
    layout.frames.map((frame) => {
      const node = nodes[frame.nodeId];
      if (node === void 0) return null;
      const isZoomRoot = zoomNode !== void 0 && frame.nodeId === zoomNode;
      const canZoom = node.children.length > 0 && !isZoomRoot;
      let label = node.methodName || "unknown";
      if (frame.width > 150 && node.className !== "") label = `${shortClassName(node.className)}.${label}`;
      const maxChars = Math.floor((frame.width - 7) / 5.5);
      if (maxChars < 2) label = "";
      else if (label.length > maxChars) label = `${label.slice(0, Math.max(1, maxChars - 1))}\u2026`;
      const y = frame.depth * FLAME_ROW_HEIGHT;
      const activate = () => {
        setSelectedId(node.id);
        if (canZoom) setZoomPath((current) => [...current, node.id]);
      };
      const frameValue = formatSampleValue(frame.timeMs, mode);
      const framePercent = formatPercent(frame.percent);
      return /* @__PURE__ */ React.createElement(
        "g",
        {
          key: frame.key,
          className: "spk-flameFrame",
          transform: `translate(${frame.x} ${y})`,
          "data-zoom": canZoom ? "true" : void 0,
          "data-root": isZoomRoot ? "true" : void 0,
          role: "button",
          tabIndex: frame.width >= 36 ? 0 : -1,
          "aria-label": `${methodTitle(node)} \u2014 ${frameValue} (${framePercent})`,
          onClick: activate,
          onKeyDown: (event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              activate();
            }
          }
        },
        /* @__PURE__ */ React.createElement("title", null, `${methodTitle(node)} \u2014 ${frameValue} (${framePercent})`),
        /* @__PURE__ */ React.createElement(
          "rect",
          {
            className: `spk-flameRect spk-flameTone${frame.depth % 4}`,
            width: Math.max(0, frame.width),
            height: FLAME_RECT_HEIGHT,
            rx: 2
          }
        ),
        label !== "" && /* @__PURE__ */ React.createElement("text", { className: "spk-flameText", x: 4, y: FLAME_RECT_HEIGHT - 5 }, label)
      );
    })
  ), width > 0 && layout.frames.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("profiler.noData"))), layout.truncated && /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("profiler.flameTruncated")), selected !== void 0 ? /* @__PURE__ */ React.createElement("div", { className: "spk-frameInfo" }, /* @__PURE__ */ React.createElement("div", { className: "spk-sectionTitle" }, t("profiler.selectedFrame")), /* @__PURE__ */ React.createElement("div", { className: "spk-frameMethod" }, /* @__PURE__ */ React.createElement(MethodLabel, { method: selected, showLine: true })), /* @__PURE__ */ React.createElement("div", { className: "spk-frameStats" }, t("profiler.frameStats", {
    total: formatSampleValue(selected.time, mode),
    percent: formatPercent(zoomTotalTime > 0 ? selected.time / zoomTotalTime * 100 : 0),
    self: formatSampleValue(selectedSelf, mode)
  }))) : /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("profiler.flameHint")));
}
function HeapTab({ loaded, t }) {
  const entries = loaded.report.entries ?? [];
  const [query, setQuery] = React.useState("");
  React.useEffect(() => {
    setQuery("");
  }, [loaded.reportId]);
  const sorted = React.useMemo(() => [...entries].sort((a, b) => b.size - a.size), [entries]);
  const filtered = query === "" ? sorted : sorted.filter((entry) => entry.type.toLowerCase().includes(query.toLowerCase()));
  const max = sorted[0]?.size || 1;
  return /* @__PURE__ */ React.createElement("div", { className: "spk-heap" }, /* @__PURE__ */ React.createElement("div", { className: "spk-toolbar" }, /* @__PURE__ */ React.createElement(SearchInput, { value: query, onChange: setQuery, placeholder: t("heap.searchPlaceholder") })), filtered.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, entries.length === 0 ? t("metadata.empty") : t("heap.noMatches")), filtered.length > 400 && /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("heap.truncated")), /* @__PURE__ */ React.createElement("div", { className: "spk-heapTableHead" }, /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("span", null, t("heap.type")), /* @__PURE__ */ React.createElement("span", null, t("heap.size"))), /* @__PURE__ */ React.createElement("div", { className: "spk-heapList" }, filtered.slice(0, 400).map((entry, index) => /* @__PURE__ */ React.createElement("div", { className: "spk-heapRow", key: `${entry.type}:${index}` }, /* @__PURE__ */ React.createElement("span", { className: "spk-rank" }, index + 1), /* @__PURE__ */ React.createElement("div", { className: "spk-heapBody" }, /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "spk-heapBar",
      style: { width: `${Math.max(1, Math.min(100, entry.size / max * 100))}%` }
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "spk-heapName", title: entry.type }, entry.type), /* @__PURE__ */ React.createElement("div", { className: "spk-heapValue" }, /* @__PURE__ */ React.createElement("strong", null, formatBytes(entry.size)), /* @__PURE__ */ React.createElement("span", null, formatNumber(entry.instances, 0), "\xD7")))))));
}
function HealthTab({ loaded, t }) {
  const windows = loaded.report.timeWindowStatistics ?? [];
  if (windows.length === 0) return /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("metadata.empty"));
  return /* @__PURE__ */ React.createElement("div", { className: "spk-windows" }, windows.map((window2, index) => /* @__PURE__ */ React.createElement("div", { className: "spk-windowCard", key: `${window2.key}:${index}` }, /* @__PURE__ */ React.createElement("div", { className: "spk-windowHead" }, /* @__PURE__ */ React.createElement("span", null, t("overview.window"), " ", index + 1), /* @__PURE__ */ React.createElement("span", { className: "spk-muted" }, formatDuration(window2.duration))), /* @__PURE__ */ React.createElement("div", { className: "spk-windowStats" }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, t("overview.tps")), " ", formatNumber(window2.tps, 2)), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, t("overview.mspt")), " ", formatNumber(window2.msptMedian, 2), " / ", formatNumber(window2.msptMax, 2), " ms"), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, t("overview.players")), " ", formatNumber(window2.players, 0)), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, t("overview.entities")), " ", formatNumber(window2.entities, 0)), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, t("health.windowTicks")), " ", formatNumber(window2.ticks, 0))))));
}
function CollapsibleSection({
  title,
  defaultOpen = false,
  children
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /* @__PURE__ */ React.createElement("section", { className: "spk-collapsible" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "spk-collapsibleHead", "aria-expanded": open, onClick: () => setOpen((value) => !value) }, /* @__PURE__ */ React.createElement(ChevronIcon, { open, size: 13 }), /* @__PURE__ */ React.createElement("span", null, title)), open && /* @__PURE__ */ React.createElement("div", { className: "spk-collapsibleBody" }, children));
}
function KeyValues({ rows }) {
  if (rows.length === 0) return null;
  return /* @__PURE__ */ React.createElement("dl", { className: "spk-kv" }, rows.map((row) => /* @__PURE__ */ React.createElement("div", { className: "spk-kvRow", key: row.label }, /* @__PURE__ */ React.createElement("dt", null, row.label), /* @__PURE__ */ React.createElement("dd", { title: row.value }, row.value || "\u2014"))));
}
function MetadataBlock({ title, rows, t }) {
  const visible = rows.filter((row) => row.value !== "");
  if (visible.length === 0) return null;
  return /* @__PURE__ */ React.createElement("section", { className: "spk-section" }, /* @__PURE__ */ React.createElement("h3", { className: "spk-sectionTitle" }, title), /* @__PURE__ */ React.createElement(KeyValues, { rows: visible }));
}
function windowsRows(windows, t) {
  return windows.map((window2, index) => ({
    label: `${t("overview.window")} ${index + 1}${window2.duration !== void 0 ? ` \xB7 ${formatDuration(window2.duration)}` : ""}`,
    value: [
      window2.ticks !== void 0 ? `${t("health.windowTicks")} ${formatNumber(window2.ticks, 0)}` : void 0,
      window2.tps !== void 0 ? `TPS ${formatNumber(window2.tps, 2)}` : void 0,
      window2.msptMedian !== void 0 ? `MSPT ${formatNumber(window2.msptMedian, 2)} ms` : void 0,
      window2.players !== void 0 ? `${t("overview.players")} ${window2.players}` : void 0,
      window2.entities !== void 0 ? `${t("overview.entities")} ${window2.entities}` : void 0
    ].filter(Boolean).join(" \xB7 ")
  }));
}
function initialMergedExpanded(roots) {
  const expanded = /* @__PURE__ */ new Set();
  for (const root of roots.slice(0, 3)) {
    expanded.add(root.id);
    const heavy = root.children[0];
    if (heavy !== void 0) expanded.add(heavy.id);
  }
  return expanded;
}
function topLevelsMerged(roots, levels) {
  const ids = /* @__PURE__ */ new Set();
  const visit = (node, depth) => {
    if (depth >= levels || ids.has(node.id)) return;
    ids.add(node.id);
    for (const child of node.children) visit(child, depth + 1);
  };
  for (const root of roots) visit(root, 0);
  return ids;
}
function MergedCallTree({
  roots,
  totalTimeMs,
  mode,
  t
}) {
  const [expanded, setExpanded] = React.useState(() => initialMergedExpanded(roots));
  const [query, setQuery] = React.useState("");
  const filter = query.trim().toLowerCase();
  const search = React.useMemo(() => {
    const matches = /* @__PURE__ */ new Set();
    const onPath = /* @__PURE__ */ new Set();
    if (filter === "") return { matches, onPath, hasMatches: true };
    const memo = /* @__PURE__ */ new Map();
    const hasMatch = (node) => {
      const known = memo.get(node.id);
      if (known !== void 0) return known;
      let found = methodTitle(node).toLowerCase().includes(filter);
      for (const child of node.children) {
        if (hasMatch(child)) found = true;
      }
      memo.set(node.id, found);
      return found;
    };
    const collect = (node) => {
      if (!hasMatch(node)) return;
      if (methodTitle(node).toLowerCase().includes(filter)) matches.add(node.id);
      for (const child of node.children) {
        if (hasMatch(child)) {
          onPath.add(node.id);
          collect(child);
        }
      }
    };
    for (const root of roots) if (hasMatch(root)) collect(root);
    for (const id of matches) onPath.add(id);
    return { matches, onPath, hasMatches: matches.size > 0 };
  }, [filter, roots]);
  const result = React.useMemo(() => {
    const out = [];
    let truncated = false;
    const visit = (node, depth, path) => {
      if (out.length >= MAX_VISIBLE_TREE_ROWS) {
        truncated = true;
        return;
      }
      const hasChildren = node.children.length > 0;
      const open = expanded.has(node.id);
      out.push({ node, depth, hasChildren, open, path, matched: filter !== "" && search.matches.has(node.id) });
      if (hasChildren && open) {
        for (const child of node.children) {
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true;
            break;
          }
          visit(child, depth + 1, `${path}/${child.id}`);
        }
      }
    };
    if (filter !== "") {
      const visitFiltered = (node, depth, path) => {
        if (!search.onPath.has(node.id)) return;
        if (out.length >= MAX_VISIBLE_TREE_ROWS) {
          truncated = true;
          return;
        }
        out.push({ node, depth, hasChildren: false, open: true, path, matched: search.matches.has(node.id) });
        for (const child of node.children) {
          if (!search.onPath.has(child.id)) continue;
          if (out.length >= MAX_VISIBLE_TREE_ROWS) {
            truncated = true;
            break;
          }
          visitFiltered(child, depth + 1, `${path}/${child.id}`);
        }
      };
      for (const root of roots) visitFiltered(root, 0, String(root.id));
    } else {
      for (const root of roots) {
        if (out.length >= MAX_VISIBLE_TREE_ROWS) {
          truncated = true;
          break;
        }
        visit(root, 0, String(root.id));
      }
    }
    return { rows: out, truncated };
  }, [roots, expanded, filter, search.matches, search.onPath]);
  if (roots.length === 0) return /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("mods.noStacks"));
  const toggle = (id) => {
    const next = new Set(expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpanded(next);
  };
  const expandTop = () => {
    setExpanded((current) => {
      const next = new Set(current);
      for (const id of topLevelsMerged(roots, 2)) next.add(id);
      return next;
    });
  };
  const collapseAll = () => {
    setExpanded(/* @__PURE__ */ new Set());
    if (query !== "") setQuery("");
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "spk-toolbar" }, /* @__PURE__ */ React.createElement(SearchInput, { value: query, onChange: setQuery, placeholder: t("profiler.searchPlaceholder") }), /* @__PURE__ */ React.createElement("span", { className: "spk-treeActions" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "spk-textBtn", onClick: expandTop }, t("profiler.expandTop")), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "spk-textBtn",
      onClick: collapseAll,
      disabled: expanded.size === 0 && query === ""
    },
    t("profiler.collapseAll")
  ))), filter !== "" && !search.hasMatches ? /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("profiler.noMatches")) : /* @__PURE__ */ React.createElement("div", { className: "spk-tree" }, result.rows.map(({ node, depth, hasChildren, open, path, matched }) => {
    const percent = totalTimeMs > 0 ? node.timeMs / totalTimeMs * 100 : 0;
    return /* @__PURE__ */ React.createElement("div", { className: "spk-treeRow", key: path }, /* @__PURE__ */ React.createElement("span", { className: "spk-treeIndent", style: { width: `${Math.min(depth, 10) * 10}px` } }), hasChildren ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "spk-treeToggle",
        "aria-expanded": open,
        "aria-label": `${open ? t("a11y.collapse") : t("a11y.expand")}: ${methodTitle(node)}`,
        onClick: () => toggle(node.id)
      },
      /* @__PURE__ */ React.createElement(ChevronIcon, { open, size: 13 })
    ) : /* @__PURE__ */ React.createElement("span", { className: "spk-treeToggle spk-treeToggleSpacer", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: `spk-treeBody${hasChildren ? " spk-treeBodyClickable" : ""}${matched ? " spk-treeMatch" : ""}`,
        title: hasChildren && !open ? `${methodTitle(node)} \u2014 ${t("a11y.children", { count: node.children.length })}` : methodTitle(node),
        onClick: hasChildren ? () => toggle(node.id) : void 0
      },
      /* @__PURE__ */ React.createElement("div", { className: "spk-treeBar", style: { width: `${Math.max(0.6, Math.min(100, percent))}%` } }),
      /* @__PURE__ */ React.createElement("div", { className: "spk-treeText" }, /* @__PURE__ */ React.createElement(MethodLabel, { method: node, showLine: true })),
      /* @__PURE__ */ React.createElement("div", { className: "spk-treeValue" }, /* @__PURE__ */ React.createElement("strong", null, formatSampleValue(node.timeMs, mode)), /* @__PURE__ */ React.createElement("span", { className: "spk-muted" }, formatPercent(percent)))
    ));
  })), result.truncated && /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("profiler.treeTruncated")));
}
var NON_MOD_SOURCE_IDS = /* @__PURE__ */ new Set(["minecraft", "java"]);
function ModsTab({ loaded, t }) {
  const model = loaded.report;
  const nodes = model.nodes ?? [];
  const threads = model.threads ?? [];
  const metadata = model.metadata ?? {};
  const samplerMode = metadata.samplerMode ?? 0;
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(null);
  const sourceInfo = React.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const source of metadata.sources ?? []) map.set(source.id.toLowerCase(), source);
    return map;
  }, [metadata.sources]);
  const summary = React.useMemo(() => collectModStacks(nodes, threads, {
    classSources: model.classSources,
    methodSources: model.methodSources,
    lineSources: model.lineSources
  }), [nodes, threads, model.classSources, model.methodSources, model.lineSources]);
  const selected = summary.sources.find((source) => source.id === selectedId) ?? summary.sources[0];
  const selectedInfo = selected === void 0 ? void 0 : sourceInfo.get(selected.id.toLowerCase());
  const merged = React.useMemo(() => selected === void 0 ? null : buildMergedStackTree(nodes, selected.roots), [nodes, selected]);
  const normalized = query.trim().toLowerCase();
  const visible = summary.sources.filter((source) => {
    if (normalized === "") return true;
    const info = sourceInfo.get(source.id.toLowerCase());
    return source.id.toLowerCase().includes(normalized) || (info?.name ?? "").toLowerCase().includes(normalized);
  });
  const unusedSources = (metadata.sources ?? []).filter((source) => {
    if (source.builtIn || NON_MOD_SOURCE_IDS.has(source.id.toLowerCase())) return false;
    return !summary.sources.some((mod) => mod.id.toLowerCase() === source.id.toLowerCase());
  });
  const hasMappings = Object.keys(model.classSources ?? {}).length > 0 || Object.keys(model.methodSources ?? {}).length > 0 || Object.keys(model.lineSources ?? {}).length > 0;
  React.useEffect(() => {
    setQuery("");
    setSelectedId(null);
  }, [loaded.reportId]);
  React.useEffect(() => {
    setSelectedId((current) => {
      if (summary.sources.length === 0) return null;
      if (current !== null && summary.sources.some((source) => source.id === current)) return current;
      return summary.sources[0].id;
    });
  }, [summary]);
  React.useEffect(() => {
    if (visible.length === 0) return;
    setSelectedId((current) => {
      if (current !== null && visible.some((source) => source.id === current)) return current;
      return visible[0].id;
    });
  }, [normalized, summary]);
  const totalPercent = (value) => summary.totalTimeMs > 0 ? value / summary.totalTimeMs * 100 : 0;
  return /* @__PURE__ */ React.createElement("div", { className: "spk-mods" }, /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("mods.hint")), /* @__PURE__ */ React.createElement("div", { className: "spk-statsGrid" }, /* @__PURE__ */ React.createElement(StatCard, { label: t("mods.totalTime"), value: formatSampleValue(summary.totalTimeMs, samplerMode) }), /* @__PURE__ */ React.createElement(
    StatCard,
    {
      label: t("mods.modsWithSamples"),
      value: formatNumber(summary.sources.length, 0)
    }
  )), summary.sources.length === 0 ? /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, hasMappings ? t("mods.noSampledMods") : t("mods.noSources")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("section", { className: "spk-section" }, /* @__PURE__ */ React.createElement("h3", { className: "spk-sectionTitle" }, t("mods.title")), /* @__PURE__ */ React.createElement("div", { className: "spk-toolbar" }, /* @__PURE__ */ React.createElement(SearchInput, { value: query, onChange: setQuery, placeholder: t("mods.searchPlaceholder") })), /* @__PURE__ */ React.createElement("div", { className: "spk-modList", role: "group", "aria-label": t("mods.title") }, visible.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "spk-emptyLine" }, t("mods.noMatches")), visible.map((source) => {
    const info = sourceInfo.get(source.id.toLowerCase());
    const isSelected = selected !== void 0 && selected.id === source.id;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: source.id,
        type: "button",
        className: "spk-modRowBtn",
        "aria-pressed": isSelected,
        "data-selected": isSelected ? "true" : void 0,
        onClick: () => setSelectedId(source.id)
      },
      /* @__PURE__ */ React.createElement("span", { className: "spk-modBody" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "spk-modBar",
          style: { width: `${Math.max(1, Math.min(100, totalPercent(source.totalTimeMs)))}%` }
        }
      ), /* @__PURE__ */ React.createElement("span", { className: "spk-modText" }, /* @__PURE__ */ React.createElement("span", { className: "spk-modName" }, info?.name ?? source.id), info?.version !== void 0 && info.version !== "" && /* @__PURE__ */ React.createElement("span", { className: "spk-modVersion" }, info.version)), /* @__PURE__ */ React.createElement("span", { className: "spk-modValue" }, /* @__PURE__ */ React.createElement("strong", null, formatSampleValue(source.totalTimeMs, samplerMode)), /* @__PURE__ */ React.createElement("span", null, formatPercent(totalPercent(source.totalTimeMs)))))
    );
  }))), selected !== void 0 && /* @__PURE__ */ React.createElement("section", { className: "spk-modDetail" }, /* @__PURE__ */ React.createElement("h3", { className: "spk-sectionTitle" }, t("mods.topStacks", { name: selectedInfo?.name ?? selected.id })), /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("mods.mergeHint")), merged?.truncated === true && /* @__PURE__ */ React.createElement("p", { className: "spk-formHint" }, t("mods.mergedTruncated")), merged !== null && /* @__PURE__ */ React.createElement(
    MergedCallTree,
    {
      key: `${loaded.reportId}:${selected.id}`,
      roots: merged.roots,
      totalTimeMs: selected.totalTimeMs,
      mode: samplerMode,
      t
    }
  ))), hasMappings && unusedSources.length > 0 && /* @__PURE__ */ React.createElement(
    CollapsibleSection,
    {
      title: `${t("mods.installedNotSampled")} (${unusedSources.length})`,
      defaultOpen: unusedSources.length <= 8
    },
    /* @__PURE__ */ React.createElement("div", { className: "spk-sourceList" }, unusedSources.map((source) => /* @__PURE__ */ React.createElement("div", { className: "spk-sourceRow", key: source.id }, /* @__PURE__ */ React.createElement("span", { className: "spk-sourceName", title: source.id }, source.name), /* @__PURE__ */ React.createElement("span", { className: "spk-sourceVersion" }, source.version || "\u2014"))))
  ));
}
function MetadataTab({ loaded, t }) {
  const metadata = loaded.report.metadata ?? {};
  const stats = metadata.platformStatistics ?? {};
  const system = metadata.systemStatistics ?? {};
  const samplerMode = metadata.samplerMode ?? 0;
  const profileRows = [
    { label: t("metadata.user"), value: metadata.user?.name ?? "" },
    { label: t("metadata.startTime"), value: formatDate(metadata.startTime) },
    { label: t("metadata.endTime"), value: metadata.endTime !== void 0 ? formatDate(metadata.endTime) : "" },
    { label: t("metadata.duration"), value: loaded.summary.durationMs !== void 0 ? formatDuration(loaded.summary.durationMs) : "" },
    { label: t("metadata.interval"), value: metadata.interval !== void 0 ? formatSamplingInterval(metadata.interval, samplerMode) : "" },
    { label: t("metadata.ticks"), value: metadata.numberOfTicks !== void 0 ? String(metadata.numberOfTicks) : "" },
    {
      label: t("metadata.mode"),
      value: metadata.samplerMode !== void 0 ? t(`mode.${metadata.samplerMode}`) : ""
    },
    {
      label: t("metadata.engine"),
      value: metadata.samplerEngine !== void 0 ? `${t(`engine.${metadata.samplerEngine}`)}${metadata.samplerEngineVersion ? ` ${metadata.samplerEngineVersion}` : ""}` : ""
    },
    { label: t("metadata.comment"), value: metadata.comment ?? "" }
  ];
  const platformRows = [
    { label: t("overview.platform"), value: metadata.platform?.name ?? "" },
    { label: t("metadata.platformVersion"), value: metadata.platform?.version ?? "" },
    { label: t("metadata.gameVersion"), value: metadata.platform?.minecraftVersion ?? "" },
    { label: t("metadata.sparkVersion"), value: metadata.platform?.sparkVersion !== void 0 ? String(metadata.platform.sparkVersion) : "" }
  ];
  const statsRows = [
    { label: `${t("overview.tps")} (${t("overview.last1m")} / ${t("overview.last5m")} / ${t("overview.last15m")})`, value: stats.tps ? `${formatNumber(stats.tps.last1m, 2)} / ${formatNumber(stats.tps.last5m, 2)} / ${formatNumber(stats.tps.last15m, 2)}` : "" },
    { label: `${t("overview.mspt")} (${t("overview.last1m")})`, value: stats.mspt?.last1m ? `${t("metadata.mean")} ${formatNumber(stats.mspt.last1m.mean, 2)} \xB7 ${t("metadata.p95")} ${formatNumber(stats.mspt.last1m.percentile95, 2)} \xB7 ${t("metadata.max")} ${formatNumber(stats.mspt.last1m.max, 2)} ms` : "" },
    { label: `${t("overview.mspt")} (${t("overview.last5m")})`, value: stats.mspt?.last5m ? `${t("metadata.mean")} ${formatNumber(stats.mspt.last5m.mean, 2)} \xB7 ${t("metadata.p95")} ${formatNumber(stats.mspt.last5m.percentile95, 2)} \xB7 ${t("metadata.max")} ${formatNumber(stats.mspt.last5m.max, 2)} ms` : "" },
    { label: t("overview.heap"), value: stats.memory?.heap ? `${formatBytes(stats.memory.heap.used)} / ${formatBytes(stats.memory.heap.max)}` : "" },
    { label: t("overview.heapNon"), value: stats.memory?.nonHeap ? `${formatBytes(stats.memory.nonHeap.used)} / ${formatBytes(stats.memory.nonHeap.max)}` : "" },
    { label: t("overview.players"), value: stats.playerCount !== void 0 ? String(stats.playerCount) : "" },
    { label: t("overview.entities"), value: stats.world?.totalEntities !== void 0 ? String(stats.world.totalEntities) : "" },
    { label: t("metadata.onlineMode"), value: stats.onlineMode !== void 0 ? t(`onlineMode.${stats.onlineMode}`) : "" },
    { label: t("metadata.uptime"), value: stats.uptime !== void 0 ? formatDuration(stats.uptime) : "" }
  ];
  const systemRows = [
    { label: t("metadata.java"), value: system.java?.version ?? system.jvm?.version ?? "" },
    { label: t("metadata.os"), value: [system.os?.name, system.os?.version, system.os?.arch].filter(Boolean).join(" \xB7 ") },
    { label: t("metadata.cpu"), value: system.cpu?.threads !== void 0 ? String(system.cpu.threads) : "" },
    { label: t("metadata.cpuModel"), value: system.cpu?.modelName ?? "" },
    { label: t("metadata.physical"), value: system.memory?.physical ? `${formatBytes(system.memory.physical.used)} / ${formatBytes(system.memory.physical.total)}` : "" },
    { label: t("metadata.swap"), value: system.memory?.swap ? `${formatBytes(system.memory.swap.used)} / ${formatBytes(system.memory.swap.total)}` : "" },
    { label: t("metadata.disk"), value: system.disk ? `${formatBytes(system.disk.used)} / ${formatBytes(system.disk.total)}` : "" },
    { label: t("metadata.uptime"), value: system.uptime !== void 0 ? formatDuration(system.uptime) : "" }
  ];
  const gcRows = Object.entries(system.gc ?? metadata.platformStatistics?.gc ?? {}).filter(([, value]) => value && (value.total !== void 0 || value.avgTime !== void 0)).map(([name, value]) => ({
    label: name,
    value: [
      value.total !== void 0 ? `${value.total} ${value.total === 1 ? t("metadata.collection") : t("metadata.collections")}` : "",
      value.avgTime !== void 0 ? `${t("metadata.avg")} ${formatNumber(value.avgTime, 2)} ms` : "",
      value.avgFrequency !== void 0 ? `${t("metadata.every")} ${formatDuration(value.avgFrequency)}` : ""
    ].filter(Boolean).join(" \xB7 ")
  }));
  const extraRows = Object.entries(metadata.extraPlatformMetadata ?? {}).map(([key, value]) => ({ label: key, value: formatValue(value) }));
  const configRows = Object.entries(metadata.serverConfigurations ?? {}).map(([key, value]) => ({ label: key, value: formatValue(value) }));
  const sources = metadata.sources ?? [];
  const windows = loaded.report.timeWindowStatistics ?? [];
  return /* @__PURE__ */ React.createElement("div", { className: "spk-metadata" }, /* @__PURE__ */ React.createElement(MetadataBlock, { title: t("metadata.profile"), rows: profileRows, t }), /* @__PURE__ */ React.createElement(MetadataBlock, { title: t("metadata.platform"), rows: platformRows, t }), /* @__PURE__ */ React.createElement(MetadataBlock, { title: t("metadata.statistics"), rows: statsRows, t }), /* @__PURE__ */ React.createElement(MetadataBlock, { title: t("metadata.system"), rows: systemRows, t }), gcRows.length > 0 && /* @__PURE__ */ React.createElement("section", { className: "spk-section" }, /* @__PURE__ */ React.createElement("h3", { className: "spk-sectionTitle" }, t("metadata.gc")), /* @__PURE__ */ React.createElement(KeyValues, { rows: gcRows })), windows.length > 0 && /* @__PURE__ */ React.createElement(CollapsibleSection, { title: `${t("metadata.windows")} (${windows.length})`, defaultOpen: windows.length <= 4 }, /* @__PURE__ */ React.createElement(KeyValues, { rows: windowsRows(windows, t) })), sources.length > 0 && /* @__PURE__ */ React.createElement(CollapsibleSection, { title: `${t("metadata.sources")} (${sources.length})`, defaultOpen: sources.length <= 12 }, /* @__PURE__ */ React.createElement("div", { className: "spk-sourceList" }, sources.map((source) => /* @__PURE__ */ React.createElement("div", { className: "spk-sourceRow", key: source.id }, /* @__PURE__ */ React.createElement("span", { className: "spk-sourceName", title: source.id }, source.name), /* @__PURE__ */ React.createElement("span", { className: "spk-sourceVersion" }, source.version || "\u2014"))))), configRows.length > 0 && /* @__PURE__ */ React.createElement(CollapsibleSection, { title: `${t("metadata.config")} (${configRows.length})` }, /* @__PURE__ */ React.createElement(KeyValues, { rows: configRows })), extraRows.length > 0 && /* @__PURE__ */ React.createElement(CollapsibleSection, { title: `${t("metadata.extra")} (${extraRows.length})` }, /* @__PURE__ */ React.createElement(KeyValues, { rows: extraRows })));
}
function SparkPane({
  t,
  useTabInfo,
  sessionId
}) {
  const tabInfo = useTabInfo();
  const navigation = tabInfo?.tab?.navigation;
  const params = navigation?.params;
  const paramReportId = typeof params?.reportId === "string" ? params.reportId : void 0;
  const navigationRevision = typeof navigation?.revision === "number" ? navigation.revision : 0;
  const session = typeof sessionId === "string" ? sessionId : "";
  const tabActions = tabInfo?.tab?.actions;
  const [phase, setPhase] = React.useState("booting");
  const [report, setReport] = React.useState(null);
  const [reportError, setReportError] = React.useState(null);
  const [paneTab, setPaneTab] = React.useState("overview");
  const [formOpen, setFormOpen] = React.useState(false);
  const [url, setUrl] = React.useState("");
  const [formError, setFormError] = React.useState(null);
  const [formBusy, setFormBusy] = React.useState(false);
  const sequence = React.useRef(0);
  const reportAbort = React.useRef(null);
  const formAbort = React.useRef(null);
  const booted = React.useRef(false);
  const beginLoad = React.useCallback(async (loader, options = {}) => {
    const current = ++sequence.current;
    reportAbort.current?.abort();
    const controller = new AbortController();
    reportAbort.current = controller;
    setPhase("loading");
    setReportError(null);
    try {
      const next = await loader(controller.signal);
      if (controller.signal.aborted || current !== sequence.current) return;
      if (next === null) {
        setReport(null);
        setPhase("idle");
        return;
      }
      setReport(next);
      setPhase("ready");
    } catch (error) {
      if (controller.signal.aborted || current !== sequence.current || isAbortError(error)) return;
      if (options.clearOnError === true) setReport(null);
      setReportError(asViewError(error));
      setPhase("error");
    }
  }, []);
  React.useEffect(() => {
    if (paramReportId !== void 0) {
      void beginLoad((signal) => apiReport(paramReportId, signal), { clearOnError: true });
      return;
    }
    if (booted.current) return;
    booted.current = true;
    void beginLoad(async (signal) => {
      const latest = await apiLatest(session, signal);
      return latest === null ? null : apiReport(latest.reportId, signal);
    }, { clearOnError: true });
  }, [paramReportId, navigationRevision, session, beginLoad]);
  React.useEffect(() => () => {
    sequence.current += 1;
    reportAbort.current?.abort();
    formAbort.current?.abort();
  }, []);
  React.useEffect(() => {
    setPaneTab("overview");
  }, [report?.reportId]);
  const refresh = () => {
    if (report !== null) {
      void beginLoad((signal) => apiReport(report.reportId, signal));
      return;
    }
    booted.current = true;
    void beginLoad(async (signal) => {
      const latest = await apiLatest(session, signal);
      return latest === null ? null : apiReport(latest.reportId, signal);
    }, { clearOnError: true });
  };
  const refreshRef = React.useRef(() => {
  });
  refreshRef.current = refresh;
  React.useEffect(() => {
    if (typeof tabActions?.bindCommands !== "function") return;
    return tabActions.bindCommands({ refresh: () => refreshRef.current() });
  }, [tabActions]);
  const submit = async (event) => {
    event.preventDefault();
    const value = url.trim();
    if (value === "" || formBusy) return;
    formAbort.current?.abort();
    const controller = new AbortController();
    formAbort.current = controller;
    setFormBusy(true);
    setFormError(null);
    setReportError(null);
    try {
      const fetched = await apiFetchUrl(value, session, controller.signal);
      if (controller.signal.aborted) return;
      if (typeof tabActions?.openTab !== "function") {
        throw new SparkApiError("INTERNAL", "The sidebar tab cannot update its navigation.");
      }
      tabActions.openTab(SPARK_TAB_KIND, {
        params: { reportId: fetched.reportId },
        revealIfOpened: false
      });
      setFormOpen(false);
    } catch (error) {
      if (!controller.signal.aborted && !isAbortError(error)) setFormError(asViewError(error));
    } finally {
      if (formAbort.current === controller) setFormBusy(false);
    }
  };
  const closeForm = () => {
    formAbort.current?.abort();
    setFormBusy(false);
    setFormOpen(false);
    setFormError(null);
  };
  if (report === null) {
    return /* @__PURE__ */ React.createElement("div", { className: "spk-root", role: "region", "aria-label": t("a11y.spark") }, /* @__PURE__ */ React.createElement(
      Header,
      {
        t,
        report: null,
        busy: phase === "loading" || phase === "booting",
        formOpen: false,
        onToggleForm: () => {
        },
        onReload: () => {
        }
      }
    ), phase === "booting" || phase === "loading" ? /* @__PURE__ */ React.createElement(LoadingState, { t }) : /* @__PURE__ */ React.createElement(
      EmptyState,
      {
        t,
        error: reportError,
        url,
        setUrl,
        onSubmit: submit,
        busy: formBusy,
        formError
      }
    ));
  }
  const analysisLabel = report.report.type === "sampler" ? t("tabs.profiler") : report.report.type === "heap" ? t("tabs.heap") : t("tabs.health");
  const tabs = [
    { id: "overview", label: t("tabs.overview") },
    { id: "analysis", label: analysisLabel },
    ...report.report.type === "sampler" ? [{ id: "mods", label: t("tabs.mods") }] : [],
    { id: "metadata", label: t("tabs.metadata") }
  ];
  return /* @__PURE__ */ React.createElement("div", { className: "spk-root", role: "region", "aria-label": t("a11y.spark") }, /* @__PURE__ */ React.createElement(
    Header,
    {
      t,
      report,
      busy: phase === "loading",
      formOpen,
      onToggleForm: () => formOpen ? closeForm() : setFormOpen(true),
      onReload: refresh
    }
  ), formOpen && /* @__PURE__ */ React.createElement("div", { className: "spk-formDock" }, /* @__PURE__ */ React.createElement(
    UrlForm,
    {
      t,
      value: url,
      onChange: setUrl,
      onSubmit: submit,
      busy: formBusy,
      error: formError,
      autoFocus: true
    }
  )), reportError !== null && /* @__PURE__ */ React.createElement(ErrorBanner, { text: errorText(t, reportError), t, onRetry: refresh }), /* @__PURE__ */ React.createElement("div", { className: "spk-reportBar" }, /* @__PURE__ */ React.createElement("span", { className: "spk-typeBadge" }, reportTypeLabel(report.report.type, t)), /* @__PURE__ */ React.createElement(
    "span",
    {
      className: "spk-reportCode",
      title: report.file ?? report.reportId
    },
    report.sourceKind === "local" && report.file !== void 0 ? fileName(report.file) : report.reportId
  ), report.sourceKind === "local" && /* @__PURE__ */ React.createElement("span", { className: "spk-typeBadge" }, t("report.localFile")), /* @__PURE__ */ React.createElement("span", { className: "spk-reportDate" }, formatDate(report.report.metadata.startTime ?? report.report.metadata.generatedTime))), report.report.type === "sampler" && report.summary.platform !== void 0 && /* @__PURE__ */ React.createElement("div", { className: "spk-platformLine", title: platformLabel(report.report.metadata.platform) }, platformLabel(report.report.metadata.platform), report.report.metadata.user?.name ? /* @__PURE__ */ React.createElement("span", null, " \xB7 ", report.report.metadata.user.name) : null), /* @__PURE__ */ React.createElement("div", { className: "spk-tabList", role: "group", "aria-label": t("a11y.spark") }, tabs.map((tab) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: tab.id,
      type: "button",
      "aria-pressed": paneTab === tab.id,
      className: "spk-tabBtn",
      "data-active": paneTab === tab.id ? "true" : void 0,
      onClick: () => setPaneTab(tab.id)
    },
    tab.label
  ))), /* @__PURE__ */ React.createElement("div", { className: "spk-scroll" }, phase === "loading" && /* @__PURE__ */ React.createElement("div", { className: "spk-inlineProgress", role: "status" }, /* @__PURE__ */ React.createElement(Spinner, null), /* @__PURE__ */ React.createElement("span", null, t("form.loading"))), paneTab === "overview" && /* @__PURE__ */ React.createElement(OverviewTab, { loaded: report, t }), paneTab === "analysis" && report.report.type === "sampler" && /* @__PURE__ */ React.createElement(ProfilerTab, { loaded: report, t }), paneTab === "analysis" && report.report.type === "heap" && /* @__PURE__ */ React.createElement(HeapTab, { loaded: report, t }), paneTab === "analysis" && report.report.type === "health" && /* @__PURE__ */ React.createElement(HealthTab, { loaded: report, t }), paneTab === "mods" && report.report.type === "sampler" && /* @__PURE__ */ React.createElement(ModsTab, { loaded: report, t }), paneTab === "metadata" && /* @__PURE__ */ React.createElement(MetadataTab, { loaded: report, t })));
}
function SparkTitle({ t }) {
  return /* @__PURE__ */ React.createElement("span", { className: "spk-titleChip" }, /* @__PURE__ */ React.createElement(SparkMark, { size: 13 }), /* @__PURE__ */ React.createElement("span", null, t("tab.title")));
}
function SparkOpenWatcher({
  sessionId,
  openReport
}) {
  const open = openReport;
  React.useEffect(() => {
    if (typeof sessionId !== "string" || sessionId === "" || open === void 0) return;
    const source = new EventSource(`/spark-viewer/api/events?sessionId=${encodeURIComponent(sessionId)}&plugin=0.1.0`);
    const handleOpen = (event) => {
      try {
        const payload = JSON.parse(String(event.data));
        if (typeof payload?.reportId === "string") open(payload.reportId);
      } catch {
      }
    };
    source.addEventListener("spark-open", handleOpen);
    return () => {
      source.removeEventListener("spark-open", handleOpen);
      source.close();
    };
  }, [sessionId, open]);
  return null;
}

// src/client/styles.css
var styles_default = ".spk-root {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  box-sizing: border-box;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsh-font-family-text, var(--dsh-font-family-text-default, inherit));\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  line-height: 1.45;\n  text-align: left;\n}\n\n.spk-root *,\n.spk-root *::before,\n.spk-root *::after {\n  box-sizing: border-box;\n}\n\n.spk-root button,\n.spk-root input,\n.spk-root select {\n  font-family: inherit;\n}\n\n.spk-root button:focus-visible,\n.spk-root a:focus-visible,\n.spk-root input:focus-visible,\n.spk-root select:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: 1px;\n}\n\n.spk-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex: none;\n  min-height: 38px;\n  padding: 4px 8px 4px 12px;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n}\n\n.spk-brand {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n}\n\n.spk-brandMark {\n  display: inline-flex;\n  flex: none;\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n.spk-brandText {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 12px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n\n.spk-headerActions {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: none;\n}\n\n.spk-iconBtn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  flex: none;\n  padding: 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  text-decoration: none;\n}\n\n.spk-iconBtn:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-iconBtn:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n.spk-headerBtn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  height: 28px;\n  padding: 0 7px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 16px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n.spk-headerBtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-center {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 24px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n}\n\n.spk-spinner {\n  display: inline-block;\n  flex: none;\n  width: 14px;\n  height: 14px;\n  border: 1.5px solid var(--dsw-alias-border-l1);\n  border-top-color: currentColor;\n  border-radius: 50%;\n  animation: spk-spin 0.7s linear infinite;\n}\n\n@keyframes spk-spin {\n  to { transform: rotate(360deg); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .spk-spinner { animation: none; }\n}\n\n.spk-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  max-width: 460px;\n  margin: 0 auto;\n  padding: 28px 16px 24px;\n  flex: 1;\n  overflow-y: auto;\n}\n\n.spk-emptyArt {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 64px;\n  height: 64px;\n  flex: none;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 16px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n.spk-emptyTitle {\n  margin: 2px 0 0;\n  font-size: 16px;\n  font-weight: 650;\n  line-height: 22px;\n  text-align: center;\n}\n\n.spk-emptyBody {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  text-align: center;\n  overflow-wrap: anywhere;\n}\n\n.spk-emptySubtle {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n}\n\n.spk-form {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  width: 100%;\n  min-width: 0;\n}\n\n.spk-formLabel {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 16px;\n}\n\n.spk-inputRow {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  min-width: 0;\n}\n\n.spk-input {\n  flex: 1 1 140px;\n  min-width: 0;\n  height: 30px;\n  padding: 0 8px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  outline: none;\n}\n\n.spk-input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.spk-input:focus {\n  border-color: var(--dsw-alias-brand-primary);\n}\n\n.spk-input:disabled {\n  opacity: 0.6;\n}\n\n.spk-primary {\n  flex: none;\n  height: 30px;\n  padding: 0 12px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-label-primary));\n  color: var(--dsw-alias-label-primary-foreground, var(--dsw-alias-bg-base));\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 28px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.spk-primary:hover:not(:disabled) {\n  background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-button-primary-fill, var(--dsw-alias-label-primary)));\n}\n\n.spk-primary:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n.spk-formHint {\n  margin: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.spk-formError {\n  padding: 6px 8px;\n  border-radius: 6px;\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11.5px;\n  line-height: 17px;\n  overflow-wrap: anywhere;\n}\n\n.spk-formDock {\n  flex: none;\n  padding: 10px 12px 10px;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.spk-errorBanner {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n  flex: none;\n  padding: 7px 12px;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11.5px;\n  line-height: 17px;\n  overflow-wrap: anywhere;\n}\n\n.spk-errorBanner > span {\n  flex: 1;\n  min-width: 0;\n}\n\n.spk-linkBtn {\n  flex: none;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-weight: 600;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  cursor: pointer;\n}\n\n.spk-reportBar {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  flex: none;\n  min-width: 0;\n  padding: 8px 12px 0;\n}\n\n.spk-typeBadge {\n  display: inline-flex;\n  align-items: center;\n  height: 20px;\n  flex: none;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.spk-reportCode {\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  padding: 1px 6px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 6px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsh-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\n  font-size: 10.5px;\n  line-height: 16px;\n  white-space: nowrap;\n}\n\n.spk-reportDate {\n  margin-left: auto;\n  flex: none;\n  padding-left: 6px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10.5px;\n  line-height: 16px;\n  white-space: nowrap;\n}\n\n.spk-platformLine {\n  flex: none;\n  min-width: 0;\n  padding: 4px 12px 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.spk-tabList {\n  display: flex;\n  align-items: stretch;\n  gap: 2px;\n  flex: none;\n  min-width: 0;\n  padding: 8px 10px 0;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n\n.spk-tabList::-webkit-scrollbar {\n  display: none;\n}\n\n.spk-tabBtn {\n  flex: none;\n  padding: 6px 8px 8px;\n  border: 0;\n  border-bottom: 2px solid transparent;\n  border-radius: 6px 6px 0 0;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n.spk-tabBtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-tabBtn[data-active] {\n  border-bottom-color: var(--dsw-alias-brand-primary);\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-scroll {\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  padding: 12px 12px 18px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.spk-inlineProgress {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 8px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n}\n\n.spk-overview {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n}\n\n.spk-overviewHead {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.spk-overviewTitle {\n  margin: 0;\n  overflow-wrap: anywhere;\n  font-size: 14px;\n  font-weight: 650;\n  line-height: 19px;\n}\n\n.spk-overviewSub {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.spk-facts {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(106px, 1fr));\n  gap: 8px;\n  padding: 8px 10px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 9px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.spk-fact {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n\n.spk-factLabel {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  line-height: 14px;\n}\n\n.spk-factValue {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 12px;\n  line-height: 17px;\n}\n\n.spk-statsGrid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 8px;\n}\n\n.spk-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  padding: 9px 10px 8px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 9px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.spk-statLabel {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.spk-statValue {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-primary);\n  font-size: 19px;\n  font-variant-numeric: tabular-nums;\n  font-weight: 650;\n  line-height: 25px;\n}\n\n.spk-tone-good { color: var(--dsw-alias-state-success-primary); }\n.spk-tone-warn { color: var(--dsw-alias-state-warn-primary); }\n.spk-tone-bad { color: var(--dsw-alias-state-error-primary); }\n\n.spk-statCaption {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10.5px;\n  line-height: 15px;\n  overflow-wrap: anywhere;\n}\n\n.spk-meter {\n  width: 100%;\n  height: 4px;\n  margin-top: 3px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.spk-meterFill {\n  height: 100%;\n  border-radius: inherit;\n  background: var(--dsw-alias-state-business-primary);\n}\n\n.spk-meter-good { background: var(--dsw-alias-state-success-primary); }\n.spk-meter-warn { background: var(--dsw-alias-state-warn-primary); }\n.spk-meter-bad { background: var(--dsw-alias-state-error-primary); }\n\n.spk-section {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n\n.spk-sectionTitle {\n  margin: 0 0 5px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-weight: 650;\n  line-height: 16px;\n}\n\n.spk-hotList,\n.spk-methodList,\n.spk-heapList {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.spk-hotRow,\n.spk-methodRow,\n.spk-heapRow {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.spk-rank {\n  flex: none;\n  width: 18px;\n  text-align: right;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n  line-height: 1;\n}\n\n.spk-hotBody,\n.spk-methodBody,\n.spk-heapBody {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  padding: 5px 7px;\n  overflow: hidden;\n  border-radius: 6px;\n}\n\n.spk-hotRow:hover .spk-hotBody,\n.spk-methodRow:hover .spk-methodBody,\n.spk-heapRow:hover .spk-heapBody {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.spk-hotBar,\n.spk-methodBar,\n.spk-heapBar {\n  position: absolute;\n  inset: 0 auto 0 0;\n  border-radius: inherit;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.11;\n  pointer-events: none;\n}\n\n.spk-hotText,\n.spk-methodText {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  min-width: 0;\n}\n\n.spk-methodText {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n\n.spk-hotText {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.spk-hotValue,\n.spk-methodValue,\n.spk-heapValue {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  flex: none;\n  gap: 0;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.22;\n  white-space: nowrap;\n}\n\n.spk-hotValue span,\n.spk-methodValue span,\n.spk-heapValue span {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n}\n\n.spk-methodLabel {\n  display: inline-block;\n  max-width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  vertical-align: bottom;\n  font-size: 12px;\n  line-height: 17px;\n}\n\n.spk-methodClass { color: var(--dsw-alias-label-secondary); }\n.spk-methodDot { color: var(--dsw-alias-label-tertiary); }\n.spk-methodName { color: var(--dsw-alias-label-primary); font-weight: 550; }\n.spk-methodDesc { color: var(--dsw-alias-label-tertiary); font-size: 11px; }\n.spk-methodLine { color: var(--dsw-alias-label-tertiary); font-size: 11px; }\n\n.spk-methodNameRow {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.spk-methodNameRow .spk-methodName {\n  flex: none;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.spk-methodClass {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 10.5px;\n  line-height: 15px;\n}\n\n.spk-profiler,\n.spk-heap {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n}\n\n.spk-threadBar {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.spk-threadOnly {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  min-width: 0;\n}\n\n.spk-threadLabel {\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.spk-threadName {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.spk-select {\n  flex: 1;\n  min-width: 0;\n  height: 28px;\n  padding: 0 6px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 7px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n}\n\n.spk-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.spk-segment {\n  display: inline-flex;\n  align-items: center;\n  flex: none;\n  padding: 2px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.spk-segBtn {\n  height: 24px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n.spk-segBtn:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-segBtn[data-active] {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-textBtn {\n  margin-left: auto;\n  padding: 4px 2px;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n.spk-textBtn:hover:not(:disabled) {\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-textBtn:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.spk-treeActions {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n  margin-left: auto;\n}\n\n.spk-treeActions .spk-textBtn {\n  margin-left: 0;\n}\n\n.spk-search {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex: 1 1 150px;\n  min-width: 0;\n  height: 28px;\n  padding: 0 7px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 7px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.spk-search:focus-within {\n  border-color: var(--dsw-alias-brand-primary);\n}\n\n.spk-searchInput {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  outline: none;\n}\n\n.spk-searchInput::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.spk-tree {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n}\n\n.spk-treeRow {\n  display: flex;\n  align-items: stretch;\n  min-width: 0;\n  min-height: 28px;\n}\n\n.spk-treeRow:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.spk-treeIndent {\n  flex: none;\n}\n\n.spk-treeToggle {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 20px;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n}\n\n.spk-treeToggle:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-treeToggleSpacer {\n  cursor: default;\n}\n\n.spk-treeBody {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  padding: 4px 7px 4px 4px;\n  overflow: hidden;\n  border-radius: 5px;\n}\n\n.spk-treeBodyClickable {\n  cursor: pointer;\n}\n\n.spk-treeMatch .spk-methodName {\n  color: var(--dsw-alias-link, var(--dsw-alias-brand-primary));\n  font-weight: 650;\n}\n\n.spk-treeBar {\n  position: absolute;\n  inset: 3px auto 3px 0;\n  border-radius: 4px;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.11;\n  pointer-events: none;\n}\n\n.spk-treeText {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n}\n\n.spk-treeValue {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  flex: none;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.22;\n  white-space: nowrap;\n}\n\n.spk-treeValue strong {\n  font-weight: 600;\n}\n\n.spk-treeValue span {\n  font-size: 10px;\n}\n\n.spk-muted { color: var(--dsw-alias-label-tertiary); }\n\n.spk-emptyLine {\n  margin: 8px 0 0;\n  padding: 18px 10px;\n  border: 1px dashed var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n  text-align: center;\n}\n\n.spk-heapTableHead {\n  display: grid;\n  grid-template-columns: 18px minmax(0, 1fr) auto;\n  gap: 6px;\n  padding: 0 6px 2px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  line-height: 14px;\n}\n\n.spk-heapTableHead span:last-child {\n  text-align: right;\n}\n\n.spk-heapName {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-family: var(--dsh-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.spk-windows {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n}\n\n.spk-windowCard {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n  padding: 8px 10px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 9px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.spk-windowHead {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 16px;\n}\n\n.spk-windowStats {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 10px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.spk-windowStats b {\n  color: var(--dsw-alias-label-tertiary);\n  font-weight: 600;\n}\n\n.spk-metadata {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  min-width: 0;\n}\n\n.spk-kv {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  margin: 0;\n}\n\n.spk-kvRow {\n  display: grid;\n  grid-template-columns: minmax(100px, 38%) minmax(0, 1fr);\n  gap: 8px;\n  padding: 4px 0;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n  font-size: 11.5px;\n  line-height: 16px;\n}\n\n.spk-kvRow:last-child {\n  border-bottom: 0;\n}\n\n.spk-kvRow dt {\n  margin: 0;\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.spk-kvRow dd {\n  margin: 0;\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-collapsible {\n  min-width: 0;\n  overflow: hidden;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 9px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.spk-collapsibleHead {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  width: 100%;\n  min-height: 32px;\n  padding: 4px 8px;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-weight: 600;\n  line-height: 16px;\n  text-align: left;\n  cursor: pointer;\n}\n\n.spk-collapsibleHead:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-collapsibleBody {\n  min-width: 0;\n  max-height: 280px;\n  padding: 0 8px 6px;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n\n.spk-sourceList {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n\n.spk-sourceRow {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 4px 0;\n  border-bottom: 1px solid var(--dsw-alias-border-l2);\n  font-size: 11.5px;\n  line-height: 16px;\n}\n\n.spk-sourceRow:last-child {\n  border-bottom: 0;\n}\n\n.spk-sourceName {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-sourceVersion {\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n.spk-titleChip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  color: inherit;\n}\n\n.spk-titleChip > svg {\n  flex: none;\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n.spk-flame {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n\n.spk-flameCrumbs {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 2px 4px;\n  min-width: 0;\n  font-size: 11px;\n  line-height: 18px;\n}\n\n.spk-crumb {\n  max-width: 160px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding: 2px 4px;\n  border: 0;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n  text-align: left;\n  cursor: pointer;\n}\n\n.spk-crumb:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.spk-crumb[data-current] {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n}\n\n.spk-crumbSep {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n}\n\n.spk-flameBox {\n  width: 100%;\n  min-width: 0;\n  overflow: hidden;\n}\n\n.spk-flameSvg {\n  display: block;\n  max-width: 100%;\n}\n\n.spk-flameFrame {\n  cursor: default;\n}\n\n.spk-flameFrame[data-zoom] {\n  cursor: pointer;\n}\n\n.spk-flameRect {\n  stroke: var(--dsw-alias-bg-base);\n  stroke-width: 1;\n}\n\n.spk-flameTone0 {\n  fill: var(--dsw-alias-state-business-primary);\n  fill-opacity: 0.28;\n}\n\n.spk-flameTone1 {\n  fill: var(--dsw-alias-state-success-primary);\n  fill-opacity: 0.26;\n}\n\n.spk-flameTone2 {\n  fill: var(--dsw-alias-state-warn-primary);\n  fill-opacity: 0.24;\n}\n\n.spk-flameTone3 {\n  fill: var(--dsw-alias-brand-primary);\n  fill-opacity: 0.22;\n}\n\n.spk-flameFrame:hover .spk-flameRect {\n  fill-opacity: 0.4;\n  stroke: var(--dsw-alias-label-secondary);\n}\n\n.spk-flameFrame[data-root] .spk-flameRect {\n  fill-opacity: 0.4;\n  stroke: var(--dsw-alias-label-secondary);\n}\n\n.spk-flameFrame:focus-visible {\n  outline: none;\n}\n\n.spk-flameFrame:focus-visible .spk-flameRect {\n  stroke: var(--dsw-alias-brand-primary);\n  stroke-width: 2;\n}\n\n.spk-flameText {\n  fill: var(--dsw-alias-label-primary);\n  font-family: var(--dsh-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\n  font-size: 10px;\n  pointer-events: none;\n  user-select: none;\n}\n\n.spk-frameInfo {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  padding: 8px 9px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.spk-frameMethod {\n  min-width: 0;\n  overflow: hidden;\n}\n\n.spk-frameStats {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  line-height: 16px;\n  overflow-wrap: anywhere;\n}\n\n.spk-mods {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n}\n\n.spk-modList {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  margin-top: 6px;\n}\n\n.spk-mods .spk-section > .spk-toolbar {\n  margin-top: 4px;\n}\n\n.spk-modRowBtn,\n.spk-modRowStatic {\n  display: block;\n  width: 100%;\n  padding: 0;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n}\n\n.spk-modRowBtn {\n  cursor: pointer;\n}\n\n.spk-modRowStatic {\n  cursor: default;\n}\n\n.spk-modRowBtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.spk-modRowBtn[data-selected] {\n  background: var(--dsw-alias-interactive-bg-hover);\n  box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary);\n}\n\n.spk-modBody {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n  padding: 6px 7px;\n  overflow: hidden;\n  border-radius: 7px;\n}\n\n.spk-modBar {\n  position: absolute;\n  inset: 0 auto 0 0;\n  border-radius: inherit;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.1;\n  pointer-events: none;\n}\n\n.spk-modText {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 3px 6px;\n  flex: 1;\n  min-width: 0;\n}\n\n.spk-modName {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 17px;\n}\n\n.spk-modVersion {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10.5px;\n  line-height: 15px;\n}\n\n.spk-modValue {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  flex: none;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.22;\n  white-space: nowrap;\n}\n\n.spk-modValue span {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n}\n\n.spk-modDetail {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.spk-modDetail .spk-tree {\n  margin-top: 4px;\n}\n";

// src/client/index.tsx
var NS = "sparkViewer";
var inject = ["slots", "locale", "sidebarRight", "sidebarRightTabs"];
function apply(ctx) {
  const t = ctx.locale.bind(NS);
  ctx.effect(() => ctx.locale.register(NS, { en, zh }), "spark-viewer-to-dsh: dictionaries");
  ctx.effect(() => {
    if (typeof document === "undefined") return () => {
    };
    const element = document.createElement("style");
    element.dataset.plugin = SPARK_TAB_ID;
    element.textContent = styles_default;
    document.head.append(element);
    return () => element.remove();
  }, "spark-viewer-to-dsh: styles");
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: SPARK_TAB_ID,
    kind: SPARK_TAB_KIND,
    priority: "extension",
    title: () => t("tab.title"),
    guide: [{
      id: "open",
      order: 45,
      title: () => t("guide.title"),
      description: () => t("guide.description"),
      icon: SparkGuideIcon
    }]
  }), "spark-viewer-to-dsh: sidebar tab type");
  ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
    name: "sidebar.right.pane.tab",
    key: SPARK_TAB_ID,
    locale: NS,
    inject: (sessionId) => ({ sessionId })
  }, SparkPane)), "spark-viewer-to-dsh: sidebar tab body");
  ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab.title", () => ctx.slots.register({
    name: "sidebar.right.pane.tab.title",
    key: SPARK_TAB_ID,
    locale: NS
  }, SparkTitle)), "spark-viewer-to-dsh: sidebar tab title");
  ctx.effect(() => ctx.slots.inject("conversation.input.overlay", () => ctx.slots.register({
    name: "conversation.input.overlay",
    id: "spark-viewer-open-watcher",
    order: 70,
    locale: NS,
    inject: (sessionId) => ({
      sessionId,
      openReport: (reportId) => {
        try {
          ctx.sidebarRight.openTab(SPARK_TAB_KIND, { params: { reportId } });
        } catch (error) {
          console.warn("[spark-viewer-to-dsh] could not open the report tab", error);
        }
      }
    })
  }, SparkOpenWatcher)), "spark-viewer-to-dsh: agent open watcher");
}

    return module.exports;
  },
});
