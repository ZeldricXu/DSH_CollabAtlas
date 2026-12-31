简体中文 | [English](README.en.md)

# DSH 协作中心 · Collab Atlas

在 DeepSeek Harness 的右侧栏查看多代理协作进度。成员达到输出上限时，你可以直接查到哪些任务受影响、打开对应会话，并复制已经交付的结果。

**独立版 0.2.0** · 已在 DSH 0.4.0-rc.1 验证 · [MIT 许可证](LICENSE)

## 快速开始

新用户请安装独立版。已有 Creator 版的用户请先看[兼容包说明](#creator)。两种版本只能启用一个。

安装前请确认 PowerShell 可以运行 Git 和 DSH 桌面版提供的 `dsh` 命令。仓库已包含构建好的客户端，无需先运行 npm。

```powershell
git clone https://github.com/ZeldricXu/DSH_CollabAtlas.git
Set-Location DSH_CollabAtlas
$plugin = (Get-Location).Path.Replace('\','/')
dsh plugin --profile desktop add "link:$plugin"
```

保存工作，完全退出后重开 DSH。在有子代理或共享任务的会话中，打开右侧栏，选择 **＋ → 协作中心**。请保留仓库目录，DSH 会通过本地链接加载插件。

如果看到「暂无协作记录」，请确认当前会话已委派子代理或已有团队任务。插件不会自动展开侧栏、创建成员或启动任务。

## 从异常追到结果

下图使用模拟数据。`reviewer` 达到输出上限，影响了 1 个后续任务。点击「查看证据」检查该成员的活动，用「查看依赖」定位受影响的任务，再决定是否需要打开会话跟进。

![概览显示成员达到输出上限、写入范围重叠及最近交付](docs/center-overview.png)

[深色模式](docs/center-dark.png) · [成员关系图](docs/center-map.png)

| 页面 | 可以做什么 |
| --- | --- |
| **概览** | 查看「需要关注」、运行中的成员和最近交付。点「打开会话」进入本地成员的原生会话。外部执行没有本地会话入口。 |
| **任务** | 查看负责人和前后依赖，区分可开始、等待前置、进行中和已完成的任务。前置任务缺失、依赖成环或状态矛盾时，检查「依赖待核对」。 |
| **成果** | 默认显示每个成员的最近一次回报。选「全部轮次」浏览当前窗口内的历史，点「查看原文」读取正文。长文本可分段复制。 |
| **关系** | 选择节点查看成员详情。点击消息连线，或聚焦连线后按 Enter，查看双方往来。 |
| **记录** | 按类别、成员或关键词筛选。拖动时间轴回放，点「回到实时」退出。可按接收会话分页查阅更早的消息。 |

**导出协作报告**　进入「成果」，勾选当前页的回报，点「预览报告」，核对后复制或选择「保存 Markdown」。默认不附正文，按需勾选「含正文预览」。分享前请检查任务标题和摘录中的敏感信息。

## 数据来源与限制

- 插件只读 DSH 会话投影。`collabLens` v2 保存有限的摘要和事件引用，不把聊天正文或工具参数写入摘要。目标、持续模式、用量、后台作业和工作区变更按 DSH 提供的数据展示。
- 可见的交付项会请求短预览，展开后读取原文。服务端只接受所有者连接，并校验根会话、成员归属和事件引用。系统通知、缺失的收尾正文和未经确认的最近输出会单独标注。
- 插件不调用模型、不发消息、不批准操作，也不改写任务、工作区或会话日志。忽略提醒只在当前面板生效。重试、改派、停止和验收仍由你在 DSH 中决定。
- 写入范围重叠提示你核查实际改动。长时间没有新记录也可能是正常等待。并行时长、回放和报告受可见记录范围限制，分页读取旧消息不会重建完整历史。尚未进行真实多代理负载基准测试。

## 开发与打包

需要 Node.js 22 或以上版本，已在 Node.js 24 验证。请修改 `src/client` 下的源文件，`npm run build` 会通过 esbuild 生成 `client.js`。运行时使用 DSH 提供的 React。

```powershell
npm ci
npm run build
npm test
npm run build:creator
npm pack --pack-destination dist
npm pack ./dist/creator --pack-destination dist
```

可选的浏览器回归测试 `npm run test:browser` 需要 Playwright 和 Chromium。可用 `PW_LIB` 指定 Playwright 模块路径，`CHROME_PATH` 指定 Chrome 可执行文件。测试用模拟数据生成的截图保存在 `.lab/`。

<a id="creator"></a>

## 旧版 Creator 用户

仅当原插件的登记名与下方完全一致时，才使用 **Creator 兼容包 1.1.0**。

`@dsh-local/view-5d5da720-5a5d-46ba-9214-16915b5ce7f6`

兼容包与独立版共用源码，并沿用旧版的包名和页签 ID。两者注册同一投影和 RPC，请勿同时启用。

1. 保留原 Creator 目录，按上节步骤构建兼容包。
2. 将 `dist/creator` 复制到长期保留的目录。运行下方命令，输入含 `package.json` 的目录路径。
3. 保存工作，完全退出并重启 DSH，确认右侧栏只有一个「协作中心」入口。

```powershell
$creator = (Resolve-Path (Read-Host '兼容包的长期保留目录')).Path.Replace('\','/')
dsh plugin --profile desktop add "link:$creator" --offline
```

如需退回 Creator 1.0.0，确认原目录仍在，执行以下命令并重启 DSH。

```powershell
$old = "$HOME/.dsh/profiles/desktop/created-plugins/5d5da720-5a5d-46ba-9214-16915b5ce7f6"
if (Test-Path "$old/package.json") { dsh plugin --profile desktop add "link:$($old.Replace('\','/'))" --offline }
```

[升级设计与后续规划](docs/COLLAB-CENTER-UPGRADE.zh.md) · [更新日志](CHANGELOG.md)
