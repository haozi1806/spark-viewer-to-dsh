# spark-viewer-to-dsh

View [spark](https://spark.lucko.me) Minecraft profiler, heap, and health reports
from links or local `.sparkprofile`, `.sparkheap`, and `.sparkhealth` files
inside the DeepSeek Harness right sidebar.

The plugin has two halves that share one Host-side fetch/decode path:

- a sidebar page and a `spark_report_open` agent tool;
- a native Web UI viewer with overview, call tree, hot methods, flame graph, mod
  stack usage, metadata, heap types, and health windows.

## Usage

1. Open the right sidebar's tool guide and choose **Spark report**, then paste a
   `spark.lucko.me` link or a local report path. A loaded tab can also open the
   form with **Open** in its header.
2. Or give the agent a spark link or local report file path and ask it to
   view/inspect the report. It calls `spark_report_open` with `url` or `file`;
   the Host fetches or reads the payload, caches it, and pushes an open event to
   the current Session, which opens or focuses the **Spark report** tab
   automatically. The tool returns a short summary for the model.
3. The viewer shows a profile overview and top self-time methods, a thread-aware
   call tree with search and top-level expansion, sortable hot methods, an
   interactive flame graph, and a **Mods** tab with stack time per mod and
   merged call stacks for the selected mod. Heap reports show type sizes; health
   reports show their statistics windows.

## Sidebar and agent behavior

- The tab is registered as the page type `spark-report` under the
  `@deepseek-ai/dsh-client-ui-sidebar-right` seats. It stays open per Session and
  is restored after reload by asking the Host for the Session's latest report.
- The agent tool is `spark_report_open` and accepts exactly one of `url` (a
  spark link or bare report code) or `file` (a local report path). It returns
  `{ ok, live, reportId, type, sourceKind, url | file, summary }`; `sourceKind`
  is `remote` or `local`, and `live` reports whether the open notification
  reached a connected Session viewer. Its rendered result includes the platform,
  live metrics, the five highest self-time methods, and a type-specific hint for
  what the report tab can show.
- A delegated Agent's request follows subagent lineage to the root Session, so
  the sidebar the user is looking at receives the open request. If no viewer is
  connected, the report is cached and the tool says so instead of claiming it
  already opened.
- An SSE channel (`/spark-viewer/api/events`) carries open requests to the
  Session's mounted watcher. The watcher only receives `{ reportId }`; report
  data itself is read from the authenticated Host route.

## Configuration

Set fields under the plugin row's `config` in the profile:

| Field | Default | Meaning |
|---|---|---|
| `sparkHost` | `spark.lucko.me` | The only report page host accepted by the link parser. |
| `bytebinUrl` | `https://spark-usercontent.lucko.me` | Fixed spark content store used for payload downloads; its host is also accepted in links. |
| `maxReportBytes` | `64 MiB` | Maximum decoded payload size read from the store (capped at 256 MiB). |
| `cacheBytes` | `96 MiB` | Approximate cache budget for decoded viewer models; at most 8 reports are kept. |
| `timeoutMs` | `30000` | Fetch timeout in milliseconds. |

Example:

```yaml
- id: spark-viewer-to-dsh
  name: spark-viewer-to-dsh
  config:
    sparkHost: spark.lucko.me
    bytebinUrl: https://spark-usercontent.lucko.me
    maxReportBytes: 67108864
```

## Skill for the model

The Host registers the packaged `spark-report-viewer` skill as a runtime skill
when the profile has the skill registry. Its route-independent instructions tell
the model when to call `spark_report_open` for a link or local file, how to read
the returned summary and `live` flag, what each sidebar tab offers, and how
execution/lock versus allocation units work. The skill file also remains a
normal `SKILL.md`, so it can be copied into a project or user skill root. The
tool and sidebar still work in profiles without a skill registry.

## Data and limits

- Remote reports are fetched only from the configured `bytebinUrl`; the Host
  never fetches a model-supplied arbitrary URL. HTTP, credentials in links,
  hosts other than the configured spark host, and non-payload content types are
  refused.
- Local report files are read by the Host process from the given path. The
  extension selects the payload type (`.sparkprofile` sampler, `.sparkheap`
  heap, `.sparkhealth` health); other extensions are rejected. Relative paths
  resolve from the Session's working directory, and `file://` URLs and `~/`
  paths are accepted. Reads use the Host process's filesystem permissions and
  the same `maxReportBytes` limit. Local report IDs are SHA-256 content hashes
  (`local-…`), so reopening the same content reuses its cached report. Local
  files are never uploaded or copied; local reports have no spark URL and hide
  the "Open original" link.
- Decoded reports are cached in Host memory, never on disk. The cache and the
  Session's latest-report pointer disappear when the plugin unloads or the Host
  restarts. A browser reload can restore the tab from the live cache, but not
  after a Host restart.
- Only required fields are decoded: report metadata, stack nodes/threads, mod
  source maps (`classSources`, `methodSources`, `lineSources`), heap entries,
  and statistics windows. Sampling-window time filtering, code source views,
  deobfuscation mappings, and live WebSocket refresh from the original spark
  viewer are not included.
- The **Mods** tab resolves each mod independently at its own outermost sampled
  frames, like spark's Sources view, so shares of nested mods can overlap. The
  selected mod's detail merges identical methods under the same parent, supports
  search and top-level expansion, and lists installed mods that have no stack
  samples separately. Reports with no source mappings are distinguished from
  reports with mappings but no sampled mod frames.
- The flame graph lays out the selected thread's inclusive call times. Click a
  frame to zoom into it; the breadcrumb returns to ancestor frames. The graph is
  limited to 8,000 visible frames and the call trees to 2,500 visible rows; a
  zoom, search, or branch collapse reveals omitted deeper content.
- Sampler values follow spark's units: execution and lock profiles store
  milliseconds for call-tree values and microseconds for the sampling interval
  (shown as milliseconds), while allocation profiles store bytes. The tool
  summary and the sidebar use the same unit conversion.
- The client bundle is built for the Web Client. It does not depend on other
  Harness Client packages at runtime; React comes from the browser module table.
- The plugin's HTTP routes use the normal authenticated route policy. The
  viewer itself is a native React tab, not an iframe.

## Build and install

The package is a local DSH bundle. Install the checkout directory from
**Plugins → Add plugin**, or use `plugin_manager` with `install_bundle` and the
absolute package directory. The built `client.js` is committed in this checkout;
runtime installation does not need Node dependencies.

To rebuild the browser artifact:

```sh
npm install
npm run build
```

The build script bundles `src/client/index.tsx` with esbuild and wraps it in the
`window.__ModuleLoader__.load({ id, factory })` format expected by the Web
Client. `react` is the only external runtime import.

## Files

- `index.js` — Host plugin: URL policy, local file loading, download, LRU cache,
  agent tool, HTTP routes, SSE open notifications.
- `spark.js` — dependency-free decoder for spark's protobuf sampler, heap, and
  health payloads, plus the tool summary.
- `src/client/` — native sidebar UI: entry registration, viewer components,
  analysis helpers, locale dictionaries, API client, styles.
- `client.js` — built browser module.
- `locale/*.json`, `icon.svg` — Plugin Manager display metadata and artwork.
- `skills/spark-report-viewer/SKILL.md` — model-facing usage guidance registered
  as the `spark-report-viewer` runtime skill.

## Attribution

The protobuf field numbers and report semantics follow
[`lucko/spark`](https://github.com/lucko/spark) and its `spark-viewer` website
(GPL-3.0). This package is an independent implementation for DeepSeek Harness.
A local development reference checkout may exist as `spark-viewer-master/`; it
is ignored by Git, is not part of the package, and is not loaded by the plugin.
