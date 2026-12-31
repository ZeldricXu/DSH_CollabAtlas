[简体中文](README.md) | English

# DSH Collab Atlas

Track multi-agent work in the right sidebar of DeepSeek Harness. When an agent hits its output limit, you can see which tasks depend on it, open the agent’s session, and copy results that are already available.

**Standalone version 0.2.0** · Tested with DSH 0.4.0-rc.1 · [MIT license](LICENSE)

## Quick start

Use the standalone package for a new installation. If you already use the Creator version, read the [compatibility notes](#creator) first. Enable only one version at a time.

Make sure Git and the `dsh` command from DSH Desktop are available in PowerShell. The repository includes the built client, so you can install it without running npm.

```powershell
git clone https://github.com/ZeldricXu/DSH_CollabAtlas.git
Set-Location DSH_CollabAtlas
$plugin = (Get-Location).Path.Replace('\','/')
dsh plugin --profile desktop add "link:$plugin"
```

Save your work, quit DSH completely, and reopen it. In a session with subagents or shared tasks, open the right sidebar and select **＋ → Collaboration center**. Keep the repository in place. DSH loads the plugin through a local link.

If the panel is empty, check that the current session has delegated work or has shared team tasks. The plugin never opens the sidebar, creates agents, or starts work automatically.

## From an alert to a result

In this example, `reviewer` hit its output limit, affecting one downstream task. Select **Inspect** to review the agent’s activity, then **Dependencies** to find the affected task. Open the agent’s session if you need to follow up. The screenshots use simulated data.

![Overview showing an output limit, overlapping write scopes, and recent results](docs/center-overview.en.png)

[Dark mode](docs/center-dark.en.png) · [Agent map](docs/center-map.en.png)

| Tab | What you can do |
| --- | --- |
| **Overview** | Check **Attention**, active agents, and recent results. Select **Open session** to visit a local agent’s native DSH session. External runs have no local session to open. |
| **Tasks** | See owners and dependencies across ready, waiting, active, and completed tasks. Look under **Check dependencies** for missing prerequisites, cycles, or inconsistent states. |
| **Results** | See the latest report from each agent. Choose **All rounds** for earlier reports in the current window. Select **View text** to read the original and copy long results in sections. |
| **Map** | Select a node for agent details. Click a message line, or focus it and press Enter, to review messages between two agents. |
| **Log** | Filter by category, agent, or keyword. Drag the timeline to replay events and select **Back to live** to exit. Browse older messages by receiving session, one page at a time. |

**Export a report** — In **Results**, select reports on the current page and choose **Report** to preview them. Copy the preview or choose **Save Markdown**. Message text is excluded by default. Enable **Include excerpts** if needed, and check task titles and excerpts for sensitive information before sharing.

## Data and limitations

- Collab Atlas reads DSH session projections. The `collabLens` v2 projection keeps bounded summaries and event references without copying message bodies or tool arguments into the summary. Goals, persistent mode, usage, background jobs, and workspace changes appear when DSH provides them.
- Visible results request short previews. Expanding a result fetches its original text. The server accepts only owner connections and checks the root session, agent membership, and event references. The panel flags notices, omitted closing messages, and unconfirmed output.
- The plugin never calls a model, sends messages, approves actions, or writes to tasks, workspaces, or session logs. Dismissing an alert affects only the current panel. You decide when to retry, reassign, stop, or accept work in DSH.
- Overlapping write scopes warrant a closer look at actual edits. A quiet agent may simply be waiting. Parallel time, replay, and reports cover the available event window. Paging through older messages does not reconstruct the entire history. Performance under live multi-agent workloads has yet to be benchmarked.

## Development and packaging

Use Node.js 22 or later. The build was tested on Node.js 24. Edit the source files under `src/client`. The `npm run build` command uses esbuild to generate `client.js`. DSH supplies React at runtime.

```powershell
npm ci
npm run build
npm test
npm run build:creator
npm pack --pack-destination dist
npm pack ./dist/creator --pack-destination dist
```

The optional `npm run test:browser` check requires Playwright and Chromium. Set `PW_LIB` to the Playwright module path and `CHROME_PATH` to the Chrome executable if necessary. Screenshots from the simulated sessions go into `.lab/`.

<a id="creator"></a>

## Existing Creator installations

Use **Creator compatibility package 1.1.0** only if your installed plugin has this exact package name.

`@dsh-local/view-5d5da720-5a5d-46ba-9214-16915b5ce7f6`

The compatibility package shares the standalone source and preserves the original Creator package name and tab ID. Both packages register the same projection and RPC channel. Enable only one.

1. Keep the original Creator directory for rollback. Build the compatibility package using the commands above.
2. Copy `dist/creator` to a permanent directory. Run the command below and enter the path to the directory containing `package.json`.
3. Save your work, quit DSH completely, and restart it. Confirm that the right sidebar has a single **Collaboration center** entry.

```powershell
$creator = (Resolve-Path (Read-Host 'Permanent path to the Creator package')).Path.Replace('\','/')
dsh plugin --profile desktop add "link:$creator" --offline
```

To restore Creator 1.0.0, check that the original directory still exists, run the following commands, and restart DSH.

```powershell
$old = "$HOME/.dsh/profiles/desktop/created-plugins/5d5da720-5a5d-46ba-9214-16915b5ce7f6"
if (Test-Path "$old/package.json") { dsh plugin --profile desktop add "link:$($old.Replace('\','/'))" --offline }
```

[Design and roadmap (Chinese)](docs/COLLAB-CENTER-UPGRADE.zh.md) · [Changelog](CHANGELOG.md)
