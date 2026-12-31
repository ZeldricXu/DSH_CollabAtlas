# dsh-collab-atlas — 实现说明与验证记录（v0.1.0 MVP）

> 目标宿主：DSH Desktop `0.3.0-rc.4`；实现日期：2026-12-21。
> 设计基线：[DESIGN.zh.md](DESIGN.zh.md)。本文记录实际实现、与设计的偏差以及验证证据。

## 1. 已实现范围

| 模块 | 实现 | 位置 |
|---|---|---|
| Host 投影 | `collabLens`：每会话一份、纯日志折叠的只读状态 | `src/host/projection.js`、`index.js` |
| 侧栏入口 | `sidebarRightTabs.register({ id:'dsh-collab-atlas', kind:'collab-atlas', priority:'extension', guide:[…] })`，正文注册到 `sidebar.right.pane.tab`（key = id） | `client.js` `apply()` |
| 取数 | 读 `ctx.sessions.list` 共享快照的 `projectionsBySession[id].values`；对未加载的本地下代调用 `ctx.sessions.refreshProjections(id)`（去重、随列表变化自动触发）；根通过 `ctx.sessions.subagentAddress` 链逐级上溯 | `collectRefreshTargets` / `resolveRootId` / `ensureProjections` |
| 读模型 | `buildAtlasModel`：成员/路径/状态/tokens/耗时、血缘/消息/结算/任务关系、合并信号、统计 | `client.js` |
| 协作图 | 稳定 tidy-tree 布局（纯函数）、节点状态卡片、血缘/消息/结算边、最近 12s 消息边、≤1.1s 的一次性光点、任务徽标、选中联动 | `layoutTree` / `GraphStage` |
| 任务视图 | 三列看板、负责人、依赖、阻塞/就绪、写作用域重叠 ⚠、选中展开描述 | `TaskBoard` |
| 事件流 | 类型/节点/搜索过滤、自动跟随、点击联动、隐藏仅供回放的 `tool-start` 内部信号 | `TimelineDock` |
| 回放 | 纯客户端 `deriveReplay(model, t)`；拖动/▶⏸/1×4×16×/回到实时；`LIVE / REPLAY / PAUSED` 徽标 | `deriveReplay` / `AtlasRoot` / `TimelineDock` |
| 节点详情 | 身份、状态、耗时、tokens、最近输出、相关任务、通讯、最近活动；本机子代理「打开会话」（`dsh-resource://subagentchat/session/…` + `sidebarRight.openResource`，与内置 `ui-subagent` 完全同路） | `Inspector` |
| 隐私/可访问性 | text 块白名单（不读 reasoning）、预览截断、工具参数不落投影；键盘按钮/语义角色/`aria-pressed`；`prefers-reduced-motion`；隐藏暂停计时器 | 全部模块 |
| 只读审计 | 静态禁止模型/控制 API；Host 只注册投影；Client 只 `require('react')` | `test/package-static.test.mjs` |

## 2. 数据契约（实现版）

### 2.1 Host `collabLens` 投影

`key: 'collabLens'`，`stateVersion: 1`，`wire.summary: true`，手写 `.parse`（运行时只要求该方法）。

折叠的 Session 事件（仅 `seq >= inheritedEventCount` 的自有事件）：

| 事件 | 处理 |
|---|---|
| `turn/start` | `openTurn{since}`，`phase='model'`，`turnCount++`，`recent += turn-start` |
| `step/start` / `step/end` | 记录/清除 `openStep`；`step/end` 时把未闭合工具记为中止 |
| `tool/call` | 记录 `toolName/toolCallId/toolSince`，`phase='tool'`，`toolCount++`，`recent += tool-start`（仅回放用，时间线隐藏）；**不保存 arguments** |
| `tool/result` | 只用 `message.toolCallId/isError`；闭合匹配工具，`recent += {kind:'tool', label, ms, ok}`，回到 `phase='model'` |
| `assistant/message` | 只取 text 块 → `lastText`（≤180 字符），忽略 reasoning/image/tool 块 |
| `user/message` | 只处理 `source.kind ∈ {agent-message, subagent-settled}`：`inbox += {seq, at, kind, senderSessionId, form, preview, summary, stopReason}`；`agent-message` 去掉运行时前缀 "Agent X sent a message:" |
| `turn/end` | 结算 `outcome = reason.kind`、`outcomeAt`；中止未闭合工具；`phase='idle'`；`recent += turn-end` |
| `team/task` | 记录每次 revision 的紧凑快照到 `taskLog`（含 deleted，供回放时删除/隐藏） |
| 其他/继承事件 | 返回**同一 state 引用**（零下游工作） |

有界缓冲：`inbox ≤ 64`、`recent ≤ 64`、`taskLog ≤ 96`；`wire.view` 只含紧凑活动与这些缓冲（不含 `openTurn` 等内部字段，但含 `runningSince`）。

### 2.2 Client 输入

每个会话的共享投影值：`collabLens`（本插件）、`subagentCatalog`、`subagent`、`subagentTiming`、`tokenUsage`、`agentPreset`；根会话额外 `agentTeam`（`{enabled, tasks, failure?}`）。任务字段按实际 wire：`id, revision, subject, description, status, ownerId?, ownerName?, blockedBy[], writeScopes[], ready, writeScopeWarnings[]`。

### 2.3 读模型与回放

- `buildAtlasModel(list, rootId)` 是纯函数；`deriveReplay(model, t)` 不修改输入（有 JSON 快照对比测试）。
- 回放以模型中的信号为唯一事实：节点在 `createdAt ≤ t` 时可见；`turn-start` → running；`tool-start` → phase=tool（带工具名）；工具完成信号 → 回到 model；`turn-end` → idle/error/stopped；`settled`（父信箱收到的 `subagent-settled`）补充/覆盖终态；任务按 `taskLog` 逐 revision 重建并重新计算 readiness/overlap。
- 时间排序：`at` 升序 → 同 `at` 按会话内 `seq` → id 字典序；跨会话顺序是记录的近似全局顺序。

## 3. 与设计方案的偏差（有意为之 / 留待后续）

| 设计条目 | 实际实现 | 原因 |
|---|---|---|
| 节点显示创建模式 spawn / fork / workflow / external | 显示 catalog 的 `mode`：可续聊 / 一次性 / 外部 / 未知 | 核查 `subagentCatalog`/`SubagentIdentityProjection` 只暴露 `mode`、`name`、`label`、`createdAt`；spawn/fork 不在投影里，不编造 |
| 实时「氛围层」`agent/status`、`subagent/start|end` | 未接入；状态由已提交事件投影驱动（先不做双数据源） | P1 优先只用持久投影；若实测投影帧延迟不足再加只读流 |
| 回放支持任意久远历史（分页读日志） | 回放范围 = 当前投影有界缓冲内保留的信号 | MVP 有界；不额外读未公开的日志接口；上限 64/64/96 条在常规团队足够，超长会话属于后续增强 |
| 任务信号/任务视图仅实时现状 | 根 `collabLens.taskLog` 记录全部 `team/task` revision，时间线与回放均可用 | 实现时发现 `agentTeam` 只给当前快照，补充折叠 |
| workflow phase 泳道、团队容量、导出快照、设置页、Session 面板摘要入口、控制能力 | 未做（P2/P3） | MVP 范围控制 |
| 面板自动按节点数 12/40 切换卡片/药丸/聚簇 | 统一 176×76 卡片 + 画布横纵滚动；无聚簇 | 先保证清晰与稳定；>40 节点性能与聚簇留待 P2（当前布局纯函数可替换） |

## 4. 验证状态

### 已执行（本机）

```powershell
cd <plugin-directory>
node --check index.js; node --check src/host/projection.js; node --check client.js
npm test
```

- `lens-projection.test.mjs`：8 项（定义/版本/schema、生命周期与工具耗时、异常回合中止工具、消息与结算归属分型、任务 revision 记录、fork 继承前缀忽略、环形缓冲裁剪、文本/前缀/截断、推理内容与工具参数不泄漏）。
- `client-model.test.mjs`：10 项（根上溯与环、refresh 目标遍历、拓扑/路径/状态、token/耗时/统计、五类边、信号排序/计数/动作推导、任务归一化与重叠、未知状态不编造、tidy-tree 布局、回放纯函数与时刻重建）。
- `render-smoke.test.mjs`：7 项（apply 注册只含侧栏页签+只读注入面、AtlasRoot 以子会话为入口解析到根并渲染实时图、空团队空态、Inspector 本地/外部分型、TaskBoard 三列/依赖/重叠/选中展开、TimelineDock 过滤与回放控件、GraphStage 流边/光点/选中/减少动效）。
- `package-static.test.mjs`：4 项（包元数据与文件、Host 只读静态审计、Client 禁用 API/仅 React、locale/icon）。
- 合计 **30 项**，全部通过（运行 `node --test --test-reporter=spec test/*.test.mjs` 可复核）。

> 测试在 Node 24 下用真实 `react` / `react-dom/server` 渲染静态 HTML；Host 投影用真实折叠函数生成夹具，Client 模型测试消费的是与浏览器相同的 `collabLens` wire 输出。

### 尚未执行 / 需要环境验证

1. **真实多代理团队全链路**：需要在有模型凭据的 DSH 中开启 Agent Teams，让 lead 实际 spawn/fork 子代理、认领任务、互发消息后，目视核对节点状态、光点/边、任务板与内置面板一致，并点击「打开会话」。隔离实验环境没有登录账号，未执行模型调用，也未向用户的真实 profile 注入测试会话。
2. **多窗口/历史只读会话**：`sidebarRightTabs` 与 `ctx.sessions` 在历史只读会话、多窗口共享布局下的细节仅按官方包源码与 README 推导。
3. **性能基线**：40 节点 + 500 信号的目标未在真实浏览器测量。

### 已执行：隔离 DSH 真实 Web 宿主加载验证

在不触碰用户桌面 profile（`desktop` 由 Electron 独占）的前提下，用临时 `DSH_HOME`（位于 `.lab`，验证后已删除）创建了一个可丢弃的 `web` profile：

```powershell
$env:DSH_HOME = '<lab-home>'
node <dsh>/lib/bin.js plugin --profile web add link:<plugin-directory>
node <dsh>/lib/bin.js --profile web --no-open --port 0
```

`dsh plugin add` 自动将 `dsh-collab-atlas` 写入 lab profile 的 `dependencies`（link）与 `dsh.profile.bundles`。随后用无头 Chrome（CDP）连接打印出的本地 URL 进行实测，结果：

| 检查 | 结果 |
|---|---|
| Host 插件加载与投影注册 | 成功。刷新页面时捕获的 WebSocket `baseline` 帧包含 `values.collabLens`，内容为 `{v:1, phase:'idle', tool:null, turns:0, tools:0, lastAt:0, …, inbox:[], recent:[], taskLog:[]}`（与 Host `lensView` 输出一致）；服务端无报错输出 |
| Web Client 模块加载 | 成功。右侧边栏引导面板出现「协作视图 · 只读查看当前团队的多智能体协作画面、事件流与回放。」入口（插件 `guide` 注册生效） |
| 打开页签与空态 | 点击入口后真实渲染出 `.dsh-atlas-root`：标题「协作视图」、`● LIVE`、「运行中 0/1」、页签「协作图 / 任务」、空态文案、事件流工具条；见 `docs/live-lab-empty.png` |
| 真实浏览器交互 | 点击「任务」页签切换成功（`aria-selected` 正确变化，渲染「当前团队还没有共享任务」空态，见 `docs/live-lab-tasks-empty.png`）；切回「协作图」正常 |
| 主题适配 | lab 为浅色主题；实测 `.dsh-atlas-root` 计算样式 `background: rgb(255,255,255)`、`color: rgb(15,17,21)`、宽 640 高 867，说明主题 CSS 变量正确接管而非硬编码暗色 |
| 控制台/运行时错误 | 打开、切页签、刷新后 `Runtime.exceptionThrown` / `console.error|warning` / `Log.entryAdded` 均为 0 |

**证据边界**：该实验验证了「可安装、Host 投影真实注册并下发、Client 模块真实加载、页签可打开、React 交互正常、浅色主题正常、空态正常」。由于 lab 没有模型账号，未验证带真实子代理数据的画面刷新频率、`refreshProjections` 对未打开子会话的推送、以及「打开会话」导航；这些由夹具测试 + 官方 API 同路实现覆盖，仍需在有凭据的真实团队上做最终目视验收。

## 5. 下一步

- P0 实机探针：按上节 1–2 安装并跑一个多代理团队；若 `projectionsBySession` 不携带未打开子会话的 `collabLens`，回退为 Host 只读快照/流适配器（`AtlasSource` 边界已在设计上预留）。
- P2：节点数自适应密度/聚簇、workflow phase 泳道、容量与耗时聚合、导出 SVG/JSON、长历史分页回放、可选的 `agent/status` 只读流增强。
