# dsh-collab-atlas（协作视图）— 插件设计方案

> 版本：v0.1（设计方案，待评审） · 日期：2026-12-21
> 目标宿主：DSH Desktop `0.3.0-rc.4`（`<DSH 安装目录>\resources\app\dsh\package.json`）
> 工作名：包 `dsh-collab-atlas`，界面名「协作视图 / Collaboration view」

---

## 0. 结论摘要

给 DSH 的多智能体协作装一块**只读的「指挥舱玻璃」**：在右侧边栏新增「协作视图」页签，把 **lead → 子代理 → 消息 → 任务** 放在同一张实时画面里，并支持把刚发生的过程倒回去重看。

- **做内置没有的三件事**：协作拓扑图、信箱/事件时间线、回放。
- **v1 纯观察者**：不注册模型工具、不加提示词、不写 Session log、不产生额外模型调用，开关插件对模型零影响、对协作零干预。
- **面向所有子代理树**：spawn / fork / workflow 成员 / 外部后端（Codex、Claude Code、ACP 等）都画；Team 关闭时拓扑照常，有任务数据才叠加任务视图。
- **事实优先于动效**：拓扑、任务、消息来自持久日志与投影，可重建、可回放；运行时心跳只用于"此刻"的氛围光效，不当结论。

---

## 1. 背景与缺口

### 1.1 内置已有的

| 内置能力 | 位置 | 它回答的问题 |
|---|---|---|
| Subagents 列表 | Session 面板，来自 `dsh-client-ui-subagent` | 有哪些子代理、运行/完成/空闲、耗时、token |
| Shared tasks | Session 面板，来自 `dsh-client-ui-agent-team` | 有哪些任务、状态、负责人 |
| workflow-run 节点 | 聊天流内，来自 `dsh-client-ui-workflow-run` | run → phase → member 的折叠树 |
| Trajectory / Session log | 单会话记录 | 某一个会话发生了什么 |

### 1.2 缺口

内置把成员和任务**铺平成列表**，彼此独立；缺的是「关系」与「流动」：

- 谁把任务交给了谁？谁正在跟谁说话？说的是什么？
- 哪个任务阻塞了哪个任务？谁手里同时压着几个？
- 哪个子代理异常结束了？它的结果回到 lead 了吗？
- 整个过程长什么样，能不能回放？

内置 `dsh-client-ui-agent-team` 的 README 也把 **"No mailbox timeline"** 与 **"No lifecycle or workspace controls"** 列为已知限制。本插件只补"看"的部分，不重做列表，不做控制。

### 1.3 设计目标与非目标

**目标**

1. 扫一眼（≤1 秒）回答三个问题：现在谁在干什么？谁把什么交给了谁？哪里卡住了？
2. 能顺着一条消息/一个任务点进去看细节，并一键打开对应子会话。
3. 刷新、重连、重开历史会话都能重建画面；能按时间回放。
4. 大团队（≤40 活跃节点）仍然清晰、稳定、不卡。

**非目标（v1 明确不做）**

- 不提供发消息、认领/改派/完成/删除任务、创建/打断/终止子代理等控制（另立"驾驶舱"设计，见 §8 P3）。
- 不切换 preset、不改 Team 模式、不改任何设置。
- 不做跨机器/多人共享观察；纯本机、复用现有浏览器会话权限。
- 不展示 thinking / 推理内容；不存储新的业务状态。

---

## 2. 用户与场景

| 场景 | 用户想要 | 面板给出的 |
|---|---|---|
| 盯着跑（Monitor） | 委派完想看着团队干活，不想逐个点子会话 | 舞台节点状态 + 消息光点 + 顶部计数 |
| 定位卡点（Diagnose） | 某任务迟迟没完成，是阻塞、待命还是失败？ | 任务泳道 + 依赖箭头 + 异常结算高亮 + 节点「此刻」摘要 |
| 复盘/评审（Review） | 过程怎么演变的？谁先说了什么？ | 回放拖动条 + 事件流筛选 |
| 展示（Demo） | 给别人看多智能体怎么协作 | 全屏展示 + 克制的动效；可选导出快照（P2） |

---

## 3. 信息架构与视觉设计

### 3.1 入口与容器

- 在右侧边栏注册新的页签类型：`ctx.sidebarRightTabs.register({ id: '@scope/dsh-collab-atlas', kind: 'collab-atlas', priority: 'extension', title, guide: [...] })`，并注册 `sidebar.right.pane.tab`（key = 定义 id）的正文组件。这与内置 Timeline 页签（`kind: 'timeline'`，写在 `dsh-timeline/src/client/index.ts`）走的是同一条公开路径。
- 入口：右侧栏「+」添加控件里的 guide 卡片「协作视图」；或由插件命令/按钮调用 `sidebarRight.openTab('collab-atlas')`。P1 不自动打开（可选设置项"团队首次出现时提示"放 P2）。
- 免费获得右侧栏的分栏、浮动、全屏、拖宽与按 Session 保存的布局；同一页签在 docked / floating / fullscreen 间移动不重挂载。
- **作用域**：面板始终展示"当前前景会话所属的那棵代理树的根团队"。若当前就是 root，则根为 `lead`；若当前是某个子代理会话，则画整棵树并高亮当前节点；若当前是普通 fork 出的新 root，它是新团队。历史/离线会话没有活跃根时，展示日志里能重建的历史画面并标 `HISTORY`。

### 3.2 整体布局

```
┌ 协作视图 · 当前团队              ● LIVE   运行 2/4 · 任务 3/5 · 12.4k tok ┐
│  [ 协作图 ] [ 任务 ] [ 活动 ]                              ⤢ 全屏        │
│                                                                          │
│                        ◉ lead   正在委派：请复核错误处理…                  │
│                   ╱        │               ╲                             │
│          ◉ reviewer    ◉ builder            ◌ tester                      │
│               │        ╱                                               │
│           ◉ checker   ✓ docs                                             │
│                   ···· 消息光点沿连线流动 ····                              │
│  ──────────────────────────────────────────────────────────────────────  │
│  事件流   [全部▾] [仅看 reviewer]  🔎            ▶ 回放 ━━━━●──── LIVE     │
│  16:54:03  lead → reviewer   请复核错误处理…                             │
│  16:54:07  reviewer 认领 T-3 核对边界条件                                │
│  16:54:21  reviewer → lead    发现 2 处问题…                             │
│  16:55:02  ✓ lead 交付 T-1 → 子节点/通知高亮                              │
└──────────────────────────────────────────────────────────────────────────┘
```

- **顶栏**：标题、模式徽标（`LIVE` / `REPLAY` / `PAUSED` / `HISTORY`）、聚合指标（运行 n/总数、任务 done/total、团队 token 小计、可选团队耗时）、全屏由侧栏自有控件提供。
- **主舞台**：`协作图`（默认）/ `任务` / `活动` 三个子视图共用同一选择与过滤状态；选中节点/任务时三处联动高亮。
- **底部 dock**：事件流 + 回放条，可折叠。

### 3.3 舞台：协作图

**布局**

- 根永远在最上/中心（`lead`），后代按完整名字路径（`reviewer/checker`）成层级树；同级按 catalog 记录顺序稳定排布。
- **不用力导向布局**：节点位置只在拓扑变化时重算，状态/任务/消息变化不移动节点——位置稳定才盯得住。
- 布局算法：自上而下 tidy tree（如 Reingold–Tilford 类），边为平滑三次曲线；节点多时允许横向滚动或自动缩放，配小地图（P2）。
- 当前前景节点加"定位环"并可选自动居中。

**节点卡片**

| 信息 | 完整卡片（≤12 节点） | 紧凑药丸（13–40） | 簇（>40） |
|---|---|---|---|
| 名字/路径 | 显示完整路径 + 创建 description | 名字 + 状态 | 父节点折叠，显示子计数，可展开 |
| 状态环 | 呼吸环/虚环/✓/!/? | 小状态点 | 聚合状态 |
| 「此刻」摘要 | `tool: bash · 12s`、`等待子代理`、`已完成 · 3 轮` | 悬停显示 | 悬停显示运行数 |
| token 小计 | 显示 | 隐藏 | 簇合计 |
| 任务徽标 | 当前任务 id/短标题，同色 | 小圆点 | 计数 |

**节点状态词汇**

| 状态 | 判定依据（日志事实） | 视觉 |
|---|---|---|
| 运行中 | 该会话存在未闭合的 `turn/start`（`turn/end` 未到） | 实心环 + 柔和呼吸动画 |
| 空闲待命 | 可继续的子代理，上一轮正常闭合但未结算或等待输入 | 虚线环、低对比 |
| 正常完成 | 有 `subagent-settled` 通知且 `stopReason` 表示正常完成 / 末轮正常结束 | ✓ 落定 |
| 异常结束 | 结算通知或末轮 `turn/end` 的 reason / `stopReason` 明确为 error、cancelled、interrupted 等 | `!` 提示色 |
| 已停止（原因未知） | 记录显示已不活跃，但无终态原因（内置 UI 也无法细分的场景） | `?` 中性色，**不猜失败** |
| 外部一次性代理 | catalog 中 `mode: 'external'`（Codex / Claude Code / ACP / SDK 等） | 虚线边、叶子、无本地会话 |
| 尚未开始 | 已创建尚未进入首轮 | 极淡占位 |

> 原则：不靠"多久没动静"断言失败。若要提示"长时间无进展"，只作为明确标注的启发式提醒（P2，琥珀色小标），不改变状态。

**连线**

| 类型 | 含义 | 视觉 | 交互 |
|---|---|---|---|
| 血缘 `lineage` | parent → child（来自 `subagentCatalog`） | 实线，样式区分 spawn / fork / workflow / external；线上标注创建 description | 悬停高亮该子树 |
| 消息流 `message` | Agent 自己发出的消息：接收方日志 `user/message`，`source.kind === 'agent-message'` | 每投递一条，一枚光点沿 sender → recipient 走一次（约 900ms） | 悬停/点击看摘要，再点打开详情 |
| 交付回流 `settled` | 运行时结算通知：`source.kind === 'subagent-settled'` | 另一种颜色 + 点划线，箭头指回 parent；带 stopReason | 点击看 summary/stopReason |
| 任务归属 `ownership` | 成员 ↔ 任务（`agentTeam` 的 ownerId/ownerName） | 选中节点或任务视图时出现，颜色与节点一致 | 点击选中任务 |
| 任务依赖 `dependency` | task → task（被依赖 → 依赖它） | 仅在任务视图；箭头指向后继 | 悬停高亮链路 |
| 写作用域重叠 | 两个 in-progress 任务 `writeScopes` 重叠 | 琥珀色虚线，咨询性警告 | 不阻塞、不报错，仅提示 |

> **消息与结算通知必须分开画、分开列**：`agent-message` 是发送方 Agent 自己说的话；`subagent-settled` 是运行时对结果的陈述。DSH 源码（`dsh-subagent/src/continuation-messages.ts`）专门强调两者 `kind` 不同，面板不能混。

**任务叠加**

- 节点徽标与任务视图同色；选中节点只高亮它拥有的任务及其直接前驱/后继依赖；悬停任务高亮负责人节点。
- 任务徽标状态：pending 空心、in_progress 实心点亮、completed 勾、blocked 琥珀小锁（依赖未满足）。

### 3.4 事件流与回放（底部 dock）

**统一信号流**（按记录时间排序，标注为近似全局顺序）：

1. `spawn`：子代理创建（名字、模式、创建 description、来自哪个父）
2. `message`：Agent → Agent（`agent-message`，摘要截断，点击展开）
3. `settled`：交付回流（`subagent-settled`，stopReason、summary、末条输出摘要）
4. `task`：创建 / 认领 / 完成 / 释放 / 重开 / 改派（含任务 id、旧新负责人、revision）
5. `activity`：回合开始/结束、工具调用（名称 + 短摘要 + 耗时）、等待、异常结束
6. `lifecycle`（可选氛围）：`subagent/start|end` 观察事件、`agent/status` 变化

**过滤与联动**

- 类型多选（消息 / 任务 / 交付 / 系统）；节点多选（如"仅看 reviewer"）；关键词搜索（只搜本地已加载摘要，全文按需加载）。
- 点一条信号：舞台对应节点 + 边同时高亮并聚焦；再点空白取消。
- 每条信号显示：时刻、类型图标、主体（彩色 chip）、动作、一行摘要。新信号到达时若用户未停留在回看状态，列表自动跟随并轻微高亮 1 次。

**回放**

- 因为事实都在持久日志里，回放是纯客户端的"按时间点折叠历史"：节点依次出现、消息依次飞过、任务逐步易主、结算点亮。
- 交互：底部回放条拖动游标、播放/暂停、速度 1×/4×/16×、上一条/下一条关键信号（消息、任务变更、结算）；回放只作用于面板，**绝不重启、暂停或影响任何 Agent**。
- 状态徽标永远显式：`LIVE`（实时跟随尾部）→ 拖动或暂停进入 `PAUSED` / `REPLAY` → 「回到实时」一键回尾部并恢复跟随。
- 任意时刻 T 的舞台 = 对每个会话取 T 之前的最后有效快照（节点状态、任务板状态），加上 T 之前已发生的消息光点；同一帧不重复播放旧动画。
- 长会话：投影只保留有界信号窗口，历史按需分页读取日志；回放素材加载完前显示时间轴骨架，不假装完整。

### 3.5 任务视图

- 三列泳道：待办（含阻塞/就绪）、进行中、已完成；任务卡显示 `task-<n>`、标题、负责人 chip（节点同色）、依赖数、写作用域摘要。
- 依赖用箭头连接；未满足依赖的卡片显示阻塞标；已完成/已删除不产生重叠警告。
- 写作用域重叠：仅对 in-progress / pending 任务按投影给出的 advisory 警告显示琥珀色提示；文案明确"咨询性，不阻止操作"。
- 点任务卡展开详情：完整描述、负责人全名、依赖列表（点击跳转）、写作用域、revision；「查看负责人会话」跳转到对应节点详情。
- Team 关闭或无任务：任务子视图隐藏或显示空态；历史任务保留时仍可看。

### 3.6 节点详情

从舞台/事件流选中节点后，右侧（宽屏）或底部抽屉（窄屏）展开：

- **身份**：名字、完整路径、创建模式（root/spawn/fork/workflow/external）、创建 description、preset、模型/effort（若记录里有）。
- **状态**：当前状态、已用/运行时长（来自 `subagentTiming`）、token 四项、回合数。
- **活动**：当前/最近工具调用；最近 3–5 条事件（回合、工具、等待）。
- **任务**：当前负责的任务 + 相关依赖。
- **通讯**：收发的 `agent-message` 列表（对方、时间、摘要）、收到的 `subagent-settled`；全文点击后按需读取。
- **操作**：唯一按钮「打开会话」——复用内置子代理会话打开逻辑（continuable 可继续对话；一次性历史子代理只读；外部叶子不提供）。长文本只在展开时加载，投影里只放截断摘要。

### 3.7 动效与可访问性

- 动效只编码事件：创建＝节点淡入；消息＝光点沿线一次；任务认领＝徽标点亮；交付＝对勾落定；异常＝提示色一次；不作持续粒子背景。
- 尊重 `prefers-reduced-motion`：全部改为静态状态切换 + 事件行高亮。
- 页签不可见（隐藏/切走）时暂停全部动画与计时器（`visibilitychange` + 侧栏可见态）。
- 状态不只靠颜色：形状/图标/文字冗余编码；键盘可遍历节点与事件流（Tab/方向键/Enter/Esc）；焦点明显；对比度遵循主题 token。
- 界面语言跟随 DSH 显示语言（zh-CN / en，其余回退 en）。

### 3.8 密度与响应式

- 侧栏窄（< 520px）：舞台自动变纵向紧凑树/列表混合，节点只显名字+状态；底部 dock 变可切换抽屉。
- 13–40 节点：药丸节点，悬停显示详情；>40：按父节点聚簇 + 计数，点击展开。
- 全屏时舞台占主要面积；时间线仍可保留在底部（高度可拖）。

---

## 4. 数据模型（概念）

> 字段名以实测日志/投影为准，以下为读模型。

### 4.1 实体

```ts
type AtlasNode = {
  id: string                 // Session id；外部执行也同样有 id
  name: string               // "lead" / "reviewer" / "reviewer/checker"；无名时退化为 id
  parentId?: string          // 直接创建者 Session id
  creation: 'root' | 'spawn' | 'fork' | 'workflow' | 'external' | 'unknown'
  label?: string             // 创建时的 description
  local: boolean             // 是否有本地 Session/transcript
  preset?: string
  model?: string
  status: NodeStatus         // 见 §3.3 状态表
  activity: { kind: 'model'|'tool'|'waiting'|'none'; toolName?: string; since?: number }
  turns?: number
  tokens?: { input: number; output: number; cacheRead?: number; cacheWrite?: number }
  durationMs?: number        // 已闭合回合累计
  taskIds: string[]
}

type AtlasTask = {
  id: string                 // "task-<n>"
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed'
  ownerId?: string
  ownerName?: string
  dependsOn: string[]
  writeScopes: string[]
  overlapWarnings?: string[]
  revision: number
  deleted?: boolean
}

type AtlasEdge = {
  id: string
  kind: 'lineage' | 'message' | 'settled' | 'ownership' | 'dependency' | 'overlap'
  from: string; to: string
  at?: number
  summary?: string
  stopReason?: string
  mode?: string
}

type AtlasSignal = {
  id: string
  at: number                 // 记录时间（epoch ms）
  kind: 'spawn' | 'message' | 'settled' | 'task' | 'turn' | 'tool' | 'status' | 'error'
  actorId?: string
  targetId?: string
  taskId?: string
  seq?: number               // 会话内序号，仅同会话内可作因果排序
  preview?: string           // 截断文本，不含推理内容
}
```

### 4.2 边界情况

- **Team 关闭**：普通子代理树照常画；无任务数据时隐藏任务视图。
- **外部代理**：只有父侧 catalog 记录与双向消息/结算可达，无本地会话日志；画为虚线叶子，不提供"打开会话"。
- **一次性历史子代理**：可画、可回放，只读打开。
- **中间创建者离线**：成员仍在同一棵树（Team 身份跟随树根），不要因中间节点不活跃而丢掉其后代。
- **普通 fork**：是一个新团队（新 root），不并入原团队树。
- **子代理未命名/历史记录无名字**：用 Session id 作名字，不伪造。
- **失败/中断**：只有记录明确给出 reason/stopReason 才标异常。
- **同名/改名**：名字在其创建者的子代中唯一且不可变；显示始终用完整路径。

---

## 5. 数据来源：事实层与氛围层

### 5.1 事实层（持久、可重建）

| 信息 | 来源 | 说明 |
|---|---|---|
| 成员与血缘 | 各父会话的 `subagentCatalog` 投影（由 `subagent/catalog` 事件折叠）；Session header/`parentSessionId` | 根固定名 `lead`；条目记录 mode（local/unknown/external）与 name；entry 无执行状态，状态需另行推导 |
| 创建描述 | 子会话的 `subagent/descriptor` 记录 / Session 元数据 | 显示在血缘边与节点副标题 |
| 任务板 | **根会话**的 `agentTeam` 投影（非删除任务视图 + 失败信息） | 字段含 ownerId（Session id）、ownerName（不可变全名）、依赖、writeScopes、revision；Team 开关状态也在该投影 |
| 回合时长/完成 | `subagentTiming` 投影（已闭合回合累计、lastTurnCompleted） | 与前程无关 |
| token | Session 摘要的 `tokenUsage` 四个互不重叠的桶 | 只读 |
| 耗时/运行态 | `turn/start`、`turn/end`、`step/start`、`step/end` | 新投影折叠 |
| 工具活动 | `tool/call`、`tool/result`（`tool/call` 已提交但尚无结果＝进行中；PTC 嵌套有独立事件，可只取顶层） | 只存工具名、callId、起止、耗时；不存输入全文 |
| Agent 之间的消息 | 接收方日志 `user/message` 且 `source.kind === 'agent-message'` → `{ form: 'relay', senderSessionId }` | 发送方、接收方可信来自日志归属；内容为文本/内容块摘要 |
| 完成/异常结算 | 接收方日志 `user/message` 且 `source.kind === 'subagent-settled'` → `{ form: 'notice', summary, stopReason?, senderSessionId }` | 运行时陈述；与上一条严格分型 |
| 初始委派任务 | 子代理首条 `agent-message`（来自父） | 同时是血缘与第一条消息 |
| preset/模型 | 会话的 `agentPreset`、模型选择投影（若有） | 只读展示 |

### 5.2 氛围层（运行时、不落盘，仅可选）

- `subagent/start` / `subagent/end`（`SubagentRunInfo`: `runId, provider, parentSessionId, id, local`；End 追加 `stopReason, lastAssistantMessage?`）：observe-only 生命周期事件，用于即时点亮/落定，不用于回放结论。
- `agent/status`（`idle | running`）：比日志帧更即时的呼吸灯来源。
- 若 P1 实测投影帧延迟已足够（预计是），P1 **完全不接**氛围层，避免双数据源；P3 再作为可选增强。

### 5.3 排序、因果与诚实性

- 每个 Session 有独立连续的 `seq` 与 `time`；**跨会话没有全局序号**。时间线按 `time` 排序，并列时按发现顺序/会话 id；文档与 UI 都只声称"近似全局顺序"。
- 因果以接收方日志为准：消息只有出现在接收方记录里才算已投递（运行时可能接受但崩溃前未落盘的消息不重放）。
- 完成态以持久事实为准，氛围层状态丢掉/重连后从日志重算。

---

## 6. 技术架构

### 6.1 总览

```
Host (index.js)                                   Browser (client.js)
├─ 内建投影 subagentCatalog / agentTeam / … ──┐
│   (由既有包注册并随事件帧广播)              │
├─ 新增投影 collabLens（每会话一份，纯日志折叠）┼─▶ ctx.sessions 共享状态 ─▶ 聚合 store ─▶ React 视图
└─ 不注册工具 / 不写日志 / 不改预设             │           ▲
                                                 └─ (P3 可选) Host 只读实时流 ─┘
```

### 6.2 Host 插件

- 入口形态同现有插件：`cordis.patch.yml` 插入一行 `dsh-collab-atlas`，`index.js` 导出 `name` 与 `apply(ctx, config)`，`export const inject = ['sessionProjections']`。
- `apply` 只做 `await ctx.sessionProjections.register(collabLensProjection)`（注册归插件 fiber，卸载自动释放）。不注册工具、不注册命令（P1 不需要 slash 命令）、不 append 事件、不订阅写操作。
- 若 P0 发现第三方 Client 跨会话读投影不可行：新增一个只读 Remote 服务（查询 + 流）作为 `AtlasSource` 的 Host 端实现；Client 渲染层不变。

### 6.3 `collabLens` 投影草案

依据 `ProjectionDefinition`：`key`、`stateSchema`、`init(header, inheritedEventCount)`、`apply(state, event)` 必须同步纯函数、只折叠已提交的 Session 事件；`wire: { viewSchema, view, summary? }` 的原始返回值用 `Object.is` 比较；`stateVersion` 非负整数。纯 JS 可手写 `{ parse(v){...} }`（运行时只调用 `.parse`），是否需要 zod 视打包而定。

```ts
type LensState = {
  v: 1
  openTurn?: { n: number; since: number }
  openStep?: { n: number; since: number }
  openTool?: { callId: string; name: string; since: number }
  turns: number
  toolCalls: number
  lastEventAt: number
  lastAssistantPreview?: { text: string; at: number }   // 截断 ≤160 字符，不含推理
  inbox: InboxSignal[]                                   // 有界环形缓冲（如 64 条）
  recent: ActivitySignal[]                               // 有界（如 32 条）：回合/工具/等待
}

type InboxSignal = {
  seq: number; at: number
  kind: 'agent-message' | 'subagent-settled'
  senderSessionId: string
  form: 'relay' | 'notice'
  preview: string          // 截断
  stopReason?: string
  summary?: string
}
```

折叠规则（示意）：

- `turn/start` → `openTurn=…`；`turn/end` → 关闭、`turns++`、记录结束原因到 recent。
- `step/start` → `openStep`；`step/end` → 关闭。
- `tool/call` → `openTool`（若已有一个未闭合的，先归档为耗时不明）；`tool/result` → 按 callId 关闭，耗时入 recent。
- `user/message` 且 `source.kind === 'agent-message' | 'subagent-settled'` → 推入 inbox + recent（截断摘要；不保存 thinking/reasoning 块）。
- `assistant/message` → 仅更新最后输出摘要，不清 inbox。
- 其他事件返回同一 state 引用（避免无意义重算/广播）。

`wire.view(state)` 输出紧凑视图：`{ phase, openTool?, counts, lastEventAt, inbox, recent }`，只包含 UI 所需；内容变化才生成新对象。

### 6.4 Client 插件

- 打包：沿用现有插件的 `client.js`（esbuild 产出的 ESM/CJS 形态按 rc.4 实际 loader 要求），`package.json.dsh.client = { platform:'web', inject:[...] }` 只控制模块到达顺序，**不是** Cordis 服务注入；插件导出 `inject` 声明 `slots`、`sessions` 等实际服务，并用 `ctx.slots.inject(target, () => ctx.slots.register(...))` 等待 slot 声明。
- 注册：
  - `ctx.sidebarRightTabs.register({ id, kind:'collab-atlas', guide:[…] })`；正文用 `ctx.slots.register({ name:'sidebar.right.pane.tab', key:id }, Root)`；拿到 `useTabInfo()` 的 `sidebar/panel/tab`（`tab.visible`、`tab.actions.openResource/openTab` 等），按可见性暂停动画。
  - 可能加一个 `sessionPanelActivities` 轻量摘要行（"协作视图 · 运行 2/4"）作入口提示（P2）。
- 取数：`ctx.sessions` 的共享 Session 对象层（内置 Subagents 面板与面包屑只看 `projectionsBySession`；它合并列表缓存、显式读取与 Host 控制流）。封装 `AtlasSource`：
  - `getTree(rootId)`：按 catalog 逐层发现（懒加载未缓存层级，失败可重试，与内置 `prepareCatalog` 同思路）；
  - `getNodeLens(sessionId)`：读 `collabLens`；
  - `getTasks(rootId)`：读 `agentTeam`；
  - `getSummary/timing/tokens`：读会话摘要与 `subagentTiming`。
- 聚合 store（纯 TS，无 React）：把上述片段归一为 `AtlasModel { nodes, edges, tasks, signals, stats, mode }`；派生：
  - 状态机（§3.3）；
  - 信号合并排序；
  - 选择性订阅/差分发布（只在影响视图的字段变化时通知组件）。
- 渲染：React 组件（`GraphStage`、`NodeCard`、`EdgeLayer`、`TimelineDock`、`ReplayBar`、`TaskBoard`、`Inspector`）；SVG 画边与节点层（便于命中测试与导出），DOM 叠卡片文字或用 `<foreignObject>` 需验证 Electron/Chromium 字体与可访问性，备选纯 DOM 绝对定位。
- 「打开会话」：读子会话用内置子代理会话地址/动作（`dsh-resource://subagentchat/session/<child>?parent=<parent>&mode=<mode>` 由 `dsh-client-ui-subagent` 注册的 tab 类型承接；或调用其导航入口），不复制聊天界面。

### 6.5 回放引擎

- 输入：按时间排序的 `AtlasSignal[]` + 节点/任务的生命周期快照。
- 基础事实不可变；回放指针 `cursorSeq/at`。`stageAt(t)`：
  - 节点集合 = `spawn/首次出现` 时间 ≤ t 的节点；状态 = 该节点在 t 之前最后一条状态信号；任务同理。
  - 边：血缘常驻（子出现后可见）；`message/settled` 仅在时间窗内（或作为最近 N 条淡出）显示；`ownership` 按任务最后归属事件。
- 实时模式 = 游标始终在尾部；用户拖动/暂停 → `REPLAY/PAUSED`，此时新信号仍写入 store（不丢），只是舞台不跟随；「回到实时」追平。数据缺口显式提示（如历史未加载/读取失败）。

### 6.6 性能预算（目标值，P1 实测校准）

| 项 | 目标 |
|---|---|
| 事件提交 → 舞台/时间线更新（本机） | ≤ 500ms 感知延迟（取决于投影帧到达） |
| 单会话投影 wire 大小 | 通常 < 4KB；上限由有界 inbox/recent 保证 |
| 活跃节点 | 常规 ≤ 40；>40 聚簇 |
| 时间线 | 虚拟滚动，DOM 行数 ≤ 60 |
| 动画 | 只对变化的边；每帧最多同时 20 枚光点；隐藏即停 |
| 布局重算 | 仅拓扑变化；≤ 40 节点 < 10ms |

### 6.7 目录结构

```
dsh-collab-atlas/
  package.json
  cordis.patch.yml
  index.js                 # Host 入口
  client.js                # Client 打包产物（或指向 dist/client.js）
  src/
    host/projection.ts     # collabLens 定义
    shared/fold.ts         # 信号/状态折叠纯函数（与宿主无关，可单测）
    shared/model.ts        # AtlasNode/Task/Edge/Signal 类型与派生
    shared/layout.ts       # 稳定树布局（纯函数）
    shared/replay.ts       # stageAt(t) 纯函数
    client/index.ts        # 注册 tab/slot/locale
    client/source.ts       # AtlasSource（ctx.sessions 适配）
    client/store.ts        # 聚合 store
    client/components/…    # GraphStage / TimelineDock / TaskBoard / Inspector / ReplayBar
    client/locale/…        # zh-CN / en
  locale/*.json
  docs/DESIGN.zh.md, DETAIL.zh.md, preview.svg, spike-notes.md
  test/                    # 折叠单测、布局/回放纯函数、真实日志夹具、client-static 测试
```

---

## 7. 安全、隐私与只读承诺

- 面板是观察者：**不注册模型工具、不加系统提示词、不新增业务日志事件、不调用模型、不改 preset/Team/任务/权限**。可写测试断言：开关插件前后同一脚本会话的模型可见装配、Session 事件序列完全一致。
- 只读范围：日志里的 Agent 自述消息、运行时结算通知、任务记录、工具名/耗时与用量；**绝不读取或显示 thinking / reasoning 内容**；`assistant/message` 仅取最终文本的截断预览。
- 纯本机：所有数据来自本机 DSH 宿主与本地浏览器状态；不发网络请求、不上传、不写工作区文件。
- 复用现有登录/会话权限：不新开 RPC 能力时不涉及越权；若 P0 后加 Host 只读 RPC，方法仅接受已授权可见的 Session id 并沿用现有访问控制。
- 任何"操作"能力（发消息、认领、打断等）不进入本插件 v1；未来若做，另立插件/独立开关，直接复用 Host 原有带权限校验的服务，不绕过、不伪造。

---

## 8. 里程碑

| 阶段 | 内容 | 规模 |
|---|---|---|
| **P0 探针** | 写脚本/手工造 4–5 成员团队（root + spawn + fork + 嵌套 + 外部叶子；消息、结算、任务阻塞、写作用域重叠、一次失败）。采集日志夹具；验证 rc.4 下第三方 Client 从 `ctx.sessions` 读多会话投影与推送的可行性、延迟、未加载层级如何取；产出 `docs/spike-notes.md` 与 `AtlasSource` 结论 | S（约 0.5–1 天） |
| **P1 MVP** | 插件骨架；`collabLens` 投影 + 折叠纯函数与测试；右侧页签注册；稳定树布局；节点状态与卡片；血缘/消息/结算边与光点；底部事件流与过滤；节点详情 + 打开会话；zh/en；减少动效；重连/刷新重建 | M（约 3–5 天） |
| **P2 深度** | 任务泳道 + 依赖 DAG + 写作用域重叠警告 + 负责人联动；回放拖动条/速度/关键信号跳转；工作流 phase 泳道；团队指标（容量、耗时段）；长时无进展启发式；导出快照（SVG/JSON）；可选 Session 面板摘要入口 | M–L |
| **P3 可选** | Host 只读实时流做更细「此刻」脉冲（若投影粒度不够）；手动固定节点位置；如确需控制，另设"驾驶舱"模式，复用现有 Host 能力与权限，独立于只读面板 | L |

---

## 9. 验收标准与测试夹具

**夹具场景（真实日志或规范化样本）**

1. lead 用 `subagent` spawn `reviewer`，`subagent_fork` 派生 `builder`；`reviewer` 再派 `checker`（嵌套、完整路径）。
2. 一个外部一次性子代理（catalog `mode:'external'`，无本地会话）。
3. 消息：lead→reviewer 初始委派；reviewer→lead 汇报；runtime→lead 的正常 `subagent-settled`；一个 error/cancelled 的 `subagent-settled`。
4. 任务：T-1、T-2 依赖 T-1、T-3 被 reviewer 认领后完成、一次改派、一个 writeScopes 重叠的 advisory 警告、一个阻塞中的 pending 任务。
5. 一个子代理收到后续消息后空闲转运行（多轮）。
6. Team 关闭但有普通子代理树的会话；以及一个普通 fork 会话（独立团队）。

**验收清单**

- [ ] **零模型影响**：插件启停对比，模型可见工具 schema、提示词段落一致；插件不增加任何模型请求；不新增 Session 事件（除内建行为本身）。
- [ ] **投影确定性**：同一夹具从空重放与增量折叠得到相同 `collabLens` 视图；窗口满后旧信号正确淘汰；无关事件不产生新 wire 视图。
- [ ] **事实重建**：刷新、断线重连、切换到历史会话后，拓扑/任务/消息/结算与关闭前一致；未知原因显示为未知。
- [ ] **回放正确**：任意游标位置的节点/任务集合与状态等于该时刻事实；回放不影响任何 Agent 或任务；回到 LIVE 后追平最新。
- [ ] **实时性**：本地脚本化团队运行时，事件提交到舞台/时间线可见目标 ≤ 500ms；40 节点 + 500 信号仍流畅。
- [ ] **可访问性**：键盘可达全部节点/信号/过滤；状态非仅颜色；`prefers-reduced-motion` 无动画；页签隐藏时停止动画/计时。
- [ ] **边界**：外部叶子不显示"打开会话"；历史一次性只读；中间创建者离线后其后代仍显示；Team 关闭无任务空态正常；普通 fork 独立成树。
- [ ] **隐私**：投影与界面不出现 thinking/reasoning 文本；无网络请求；无工作区写入。

---

## 10. 风险与对策

| 风险 | 影响 | 对策 |
|---|---|---|
| 第三方插件跨会话读取投影/共享状态在 rc.4 有未公开限制 | Client 聚合拿不到完整树或实时帧 | P0 第一天验证；`AtlasSource` 可切换为 Host 只读快照 + 流（自建 Remote/Typert 通道）；渲染与回放纯函数不变 |
| 投影每事件广播导致负载 | 高频会话卡顿/流量大 | 投影只放紧凑状态与有界摘要；`apply` 对无关事件返回同引用；布局/渲染差分；长文本懒加载 |
| 跨会话没有全局序号 | 时间线"顺序"被误解为严格因果 | 只按记录时间近似排序并在 UI/文档说明；同会话按 seq；消息生效以接收方日志为准 |
| 状态语义误导 | 把空闲/未知当失败，或反之 | 状态表只写日志能证明的；异常必须来自明确 stopReason/reason；启发式提醒显著标注 |
| 外部代理/历史一次性子代理信息少 | 画面残缺被当作 bug | 虚线叶子 + 明确"无本地会话"；只展示已有消息/结算 |
| DSH 快速迭代（当前 rc.4）API 漂移 | 升级后失效 | 沿用现有插件的 spike-notes + 真实日志夹具 + client-static 回归；版本白名单/兼容声明；纯函数与平台适配层隔离 |
| 范围膨胀成控制台 | 破坏只读承诺、引入风险 | 控制类能力单列 P3 且另设插件/开关，复用 Host 权限路径 |
| 视觉过度设计 | 干扰聊天、费性能 | 稳定布局、动效只编码事件、隐藏即停、减少动效全静态 |

---

## 11. 待确认决策（附默认建议）

| 决策 | 选项 | 默认建议 |
|---|---|---|
| 面板入口 | 仅右侧栏页签 / 另加 Session 面板摘要行 / 两者 | P1 只做右侧栏页签；P2 加轻量摘要入口 |
| v1 是否严格只读 | 严格只读 / 顺带提供打断等控制 | **严格只读**（与 DSH 现有权限模型解耦，零风险） |
| 默认子视图 | 协作图 / 任务 / 事件流 | 协作图（有任务时徽标提示） |
| workflow 成员 | P1 纳入 / P2 做 phase 泳道 | P1 能通过 catalog 出现即可；P2 专做 phase 泳道 |
| 中文名 | 协作视图 / 协作全景 / 团队指挥舱 | **协作视图**（包名 `dsh-collab-atlas`） |
| 历史回放范围 | 当前根团队全部历史 / 仅最近 N 条 | 进入回放时按需分页加载当前根团队全部可得历史 |

---

## 12. 参考（本机已查证的包与源码）

- `@deepseek-ai/dsh-agent-team` README（任务板、ownerId/ownerName、依赖、writeScopes、projection 说明；Team 开关与限制）
- `@deepseek-ai/dsh-client-ui-agent-team` README（Shared tasks 面板；"No mailbox timeline" 限制；只读展示）
- `@deepseek-ai/dsh-subagent`：
  - `README.md`（catalog、恢复、生命周期、外部/一次性、容量/深度、消息归属、结算通知与模型体验）
  - `src/continuation-messages.ts`（`AgentMessageSource`、`SubagentSettledMessageSource` 字段）
  - `src/index.ts`（`subagent/start|end` 观察事件与 `SubagentRunInfo`）
  - `src/types.ts`（`SubagentRunInfo`、`SubagentRunEndInfo`）
- `@deepseek-ai/dsh-client-ui-subagent` README（Subagents 面板、共享投影读取、子会话打开地址与资源）
- `@deepseek-ai/dsh-client-ui-sidebar-right` README 与 `docs/subsystems/sidebar-right.md`（`sidebarRightTabs.register`、`openTab`、正文 slot、挂载保留、布局持久化）
- `@deepseek-ai/dsh-timeline` `src/client/index.ts`（右侧栏页签 + guide 的公开范例）
- `@deepseek-ai/dsh-agent` `src/runtime-types.ts`（`AgentStatus = 'idle' | 'running'`；`agent/status` 事件）
- `@deepseek-ai/dsh-session` `known-event-types.ts` / `types.ts`（`turn/start|end`、`step/start|end`、`tool/call|result`、`assistant/message`、`user/message`）
- 本工作区 `dsh-persistent-mode/docs/spike-notes.md`（rc.2 起可复用的 Projection/Client 约束：只折日志、纯函数、`useProjection` 链路、`dsh.client.inject` 非服务注入、slot 注册注意点）
