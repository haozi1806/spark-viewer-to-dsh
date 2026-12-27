---
name: spark-report-viewer
description: 解析 spark.lucko.me 链接并在 DSH 右侧边栏打开报告。Use when the user shares a spark.lucko.me profiler, heap, or health link or asks for spark analysis such as mod stack share, Flame Graph, hot methods, TPS/MSPT, heap, or allocation.
whenToUse: 用户给出 spark.lucko.me 报告链接，或要求查看 Minecraft spark 性能采样、模组堆栈占用、Flame Graph、热点方法、堆转储或健康报告时加载；不要用于非 spark 链接。
---

# Spark 报告查看器

Spark 报告由 `spark-viewer-to-dsh` 插件拉取、解码并在 DSH 右侧边栏展示。用 `spark_report_open` 工具打开它；不要用 `web_fetch` 或 bash/powershell 自己抓取 protobuf。

## 流程

1. 提取用户给的 spark 链接或报告代码，调用一次：

   `spark_report_open({ "url": "https://spark.lucko.me/<code>" })`

2. 工具成功时返回一段文本摘要（普通对话里直接看文本即可）：
   - 第一句包含报告类型和代码，例如 `Loaded spark profiler report lkGF2fRkGj...`、`heap dump` 或 `health report`。
   - `Sidebar:` 行：`opened in the connected Session viewer.` 表示侧边栏已收到打开事件（等价于 `live: true`）；`not opened yet...` 表示报告已缓存但当前页面尚未连接（等价于 `live: false`）。
   - `Source:`、`Platform:`、`Profile:`、`Live metrics:` 和 `Top self-time methods:` 等行给出链接、平台、线程/节点数、采样间隔带单位、TPS、MSPT、堆，以及按自身占比排序的热点方法。

3. 回复用户时：
   - 引用摘要中的数字和单位；保留 `Sidebar:` 行的准确含义，不要把未连接说成已经打开。
   - `Sidebar: not opened yet` 时，告诉用户在会话 Web 页面打开后，从右侧边栏的“Spark 报告”页签重新查看。
   - 如果用户问得很细，而摘要没有该数据，说明详情可在右侧边栏的 Spark 报告页签里搜索/展开；不要编造具体调用路径、百分比或模组占用数字。

## 页签能看什么

- 概览：TPS / MSPT、堆、采样时长、线程与节点数、热点方法。
- 性能分析：线程调用树（可搜索，支持展开前两层）；热点方法（自身/总计）；Flame Graph（点击方块缩放、面包屑回退）。
- 模组：按每个模组自己的最外层采样帧统计堆栈占用，比例可以重叠；选中模组后可搜索、展开并查看合并堆栈。
- 元数据：平台、Java、系统、GC、已安装模组/插件和服务器配置。
- 堆转储显示“堆类型”页签；健康报告显示“统计窗口”页签。

## 单位与模式

- `samplerMode` 0（execution）或 2（lock）：栈值与方法是毫秒；`metadata.interval` 原始值是微秒，页签会换算成毫秒。
- `samplerMode` 1（allocation）：栈值与方法是字节；采样间隔也是字节。
- 工具文本与页签已经按模式换算，回答时不要自行加错单位。

## 限制

- 仅接受配置的 spark 主机（默认 spark.lucko.me）或其内容存储；其他主机、带凭据的 URL、返回 JSON 摘要的接口、超过 64 MiB 的负载会被拒绝。
- 工具只返回摘要并打开侧边栏；完整调用树和交互式图表在用户界面里。临时网络失败会自动重试一次，仍失败时如实说明。
- 子代理调用时，打开事件会送到它的根会话，并在工具结果的 `Sidebar:` 行中体现。
