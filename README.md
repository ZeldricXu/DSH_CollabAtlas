# DSH 协作中心 · Collab Atlas 0.2.0

从 DSH 右侧栏「＋ → 协作中心」打开。适合已委派子代理或启用团队共享任务的会话。普通单人会话显示空状态，插件不会自动创建成员、启动任务或展开侧栏。

## 界面预览

以下示例使用模拟协作数据。

![协作中心概览](docs/center-overview.png)

[深色模式](docs/center-dark.png) · [成员关系图](docs/center-map.png) · [升级设计](docs/COLLAB-CENTER-UPGRADE.zh.md)

## 安装独立版

如果已安装同一插件的 Creator 版本，请先阅读下方的兼容包说明。新用户可以在 PowerShell 中执行以下命令。客户端已构建，可直接加载。

```powershell
git clone https://github.com/ZeldricXu/DSH_CollabAtlas.git
Set-Location DSH_CollabAtlas
$plugin = (Get-Location).Path.Replace('\','/')
dsh plugin --profile desktop add "link:$plugin"
```

保存工作并重启 DSH。请保留本地仓库目录，DSH 会从这里加载插件。

## 怎么用

1. **概览**　先看「需要关注」。例如成员达到输出上限时，点「查看证据」核对记录，点「查看依赖」检查影响，再点「打开会话」进入 DSH 原生成员会话。外部执行没有本地会话入口。
2. **任务**　检查可开始、等待前置、进行中和已完成的任务。选择任务可追踪负责人及前后依赖。缺失前置、循环或状态矛盾需人工核对。写入范围重叠是风险提示，无法证明发生了冲突。
3. **成果**　默认按成员展示最近一次回报，切换「全部轮次」可浏览当前窗口内的历史。展开查看原文，长文本分段复制。勾选本页回报后预览并复制或下载 Markdown 报告。默认不带正文，发布前检查任务标题和敏感信息。
4. **关系**　选择节点看详情，点击消息连线或用 Enter 查看双方往来。
5. **记录**　按类别、成员或关键词筛选，拖动时间轴查看此前状态，点「回到实时」退出。更早消息按接收会话分页读取，不会据此重建完整历史。

目标、持续模式、用量、后台作业和工作区变更随原生数据可用性显示。提示只辅助判断。是否重试、改派、停止或验收仍由用户在 DSH 内决定。非实时状态、不可用来源和部分历史有相应提示。

## 数据边界

- 读取 DSH 会话投影。`collabLens` v2 保存有限的协作摘要和事件引用，不在摘要中复制聊天正文或工具参数。
- 可见的最近交付会请求短预览，展开时读取原文。服务端只接受会话所有者连接，核对根会话、成员来源和事件引用。通知、被省略的正文和成员最近输出单独标注。
- 不调用模型，不发消息，不批准操作，不修改任务、工作区或会话日志。复制、导出由用户触发。忽略提示仅在当前面板生效。
- 并行时长、回放及报告取决于可见窗口。长时间无新记录只提示核查，不能推断卡死。没有运行真实多代理负载基准。

## 开发和发布

源码使用 Node.js 22+。本次验证使用 Node.js 24 与 DSH 0.4.0-rc.1。`src/client` 经 esbuild 生成 `client.js`，运行时使用 DSH 的 React。请勿手改生成文件。

```powershell
npm ci
npm run build
npm test
npm run build:creator
npm pack --pack-destination dist
npm pack ./dist/creator --pack-destination dist
```

可选浏览器回归命令为 `npm run test:browser`。需能加载 Playwright 和 Chromium，可用 `PW_LIB` 指定 Playwright 模块路径，`CHROME_PATH` 指定 Chrome 路径。合成数据截图输出到 `.lab`。

- 新装可使用独立包 `dsh-collab-atlas@0.2.0`。建议在独立 Web 配置中先验证 `dsh plugin --profile web add link:<插件绝对路径>`。
- 本机旧 Creator 入口对应兼容包 `@dsh-local/view-5d5da720-5a5d-46ba-9214-16915b5ce7f6@1.1.0`。与独立包共用源码，沿用 Creator 登记名及页签 ID。**两个版本只启用一个**，两者注册同一投影及 RPC。
- 使用稳定路径登记，保留原目录。请先保存工作，完全退出后重开 DSH 让宿主和客户端一同加载。不要移动已登记的链接目录。

本机 PowerShell 切换示例。使用桌面应用提供的 `dsh` 命令，通用 Node 启动器无法管理桌面配置。其他机器请核对实际 DSH 路径、配置及插件标识。

```powershell
# 仅用于下述旧 Creator 标识。先执行 npm run build:creator，再将 dist/creator 复制到长期保留的目录。
$creator = (Resolve-Path (Read-Host '兼容包的长期保留目录')).Path.Replace('\','/')
dsh plugin --profile desktop add "link:$creator" --offline
```

需要退回 Creator 1.0.0 时使用原目录重新登记并重启 DSH。

```powershell
$old = "$HOME/.dsh/profiles/desktop/created-plugins/5d5da720-5a5d-46ba-9214-16915b5ce7f6"
if (Test-Path "$old/package.json") { dsh plugin --profile desktop add "link:$($old.Replace('\','/'))" --offline }
```

项目的 `docs/COLLAB-CENTER-UPGRADE.zh.md` 记录设计目标及后续规划。实际交付以本说明和测试为准。`references` 为历史资料。
