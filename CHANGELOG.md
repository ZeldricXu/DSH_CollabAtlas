# Changelog

## 0.2.0 · 协作中心（Creator 兼容包 1.1.0）

- 首页展示需要关注的成员、受影响的任务、执行情况和最近交付。保留图谱及时间轴。
- 使用原生任务与会话状态，支持成员跳转、依赖追踪、往来记录和时间窗口回放。
- 增加只读交付预览、分段原文、复制、Markdown 报告及早期消息分页。
- 增加有界摘要、所有者读取校验、隐藏状态处理、客户端分模块构建与两种包装方式。
- Creator 兼容包沿用旧入口。切勿与独立版同时启用。


## 0.1.0 — first implementation (MVP)

- Host: pure `collabLens` Session projection (per-Session activity phase, open tool, bounded inbox / recent / task-log buffers; fork-inherited events ignored).
- Client: right-sidebar `collab-atlas` page type with guide entry; `AtlasRoot` reads shared Session projections and requests unopened descendants via `sessions.refreshProjections`.
- 协作图: stable tidy-tree layout, status cards, lineage edges, recent message / settlement flow edges with one-shot comets, task badges, node inspector.
- 任务: three status columns, owners, dependencies, readiness, write-scope overlap markers, selected-task details.
- 事件流: merged signals (spawn, agent messages, settlements, tasks, tools, turns), kind/node/search filters, client-side replay scrubber with play/pause, 1×/4×/16× speed and back-to-live.
- Read-only by construction: no tools, no prompt sections, no commands, no log writes, no model calls.
- Tests: projection fold, model assembly, replay purity, layout, SSR render smoke, package/static read-only audit.
- Verified in an isolated disposable DSH web profile: `dsh plugin add link:…` install, Host projection delivered in the WebSocket baseline (`values.collabLens`), Web Client guide entry, tab open, tab switching and light-theme rendering with zero console errors.
- Distributed as `dist/dsh-collab-atlas-0.1.0.tgz` (SHA-256 in `dist/SHA256SUMS.txt`).

## 2026-12-21 — Creator-installed 「协作视图」 visual & flow-pulse upgrade

- Directly upgraded the installed personalised-page build (`created-plugins/5d5da720-…/client.js`) that users actually see in DSH: ambient luminous flow along message/settlement/in-progress-task arcs, event-driven glowing comets with source/target ripples, task-card pulse & ripple, new-member ripples, fresh event-row flash, glass/gradient surfaces, glowing nodes with orbit rings and twin breathing halos.
- Replay steps emit the same pulses while ambient flow pauses; `prefers-reduced-motion` disables packets/animations completely.
- Synced source copy + original backup under `references/creator-plugin-5d5da720/`; full evidence in `docs/FLOW-UPGRADE.md`.

## 2026-12-21 — Pixel work-tool icons × neural-propagation redesign (installed page, final)

- Final avatar direction per user feedback: removed humanoid pixel portraits and replaced them with pure pixel-art WORK-TOOL / badge icons for 9 agent classes, drawn only as inline SVG pixel rects (no emoji, no icon fonts, no external images): lead=gold crown, explorer=emerald magnifier with amber handle, reviewer=sky-blue pixel spectacles, builder=amber open-jaw wrench, checker=teal shield with bright check mark, designer=magenta artist palette with six paint blobs and thumb hole, writer=violet pencil with eraser/ferrule/wood/graphite tip, external=cyan rocket with coral fins/nozzle flame, generic=tinted CPU chip with pins and glowing core (hue varies by id). Generic and class mapping still prefer the leaf segment/label keywords.
- Icons sit in rounded-square cartridges with class-color stroke/glow, square LED status lamp, and a running scanline over the icon (no circular node cores, orbits or pulse rings).
- Kept the second-iteration neural-network redesign: left-to-right layered layout, S-curve synaptic delegation edges, ambient flow on every pathway (delegation/message/settlement/in-progress task), event comets + source/target ripples + task pulses, compact chip-style stats, command-bar filters/replay, smaller event list, empty detail hidden.
- Removed circular micro-dots: edge-count badges and task dots are rounded squares; legend/heading bullets pixelized.
- References: TensorFlow Playground (13,149 stars), AntV G6 (12,436), Transformer Explainer (9,313), react-force-graph (3,398) — design principles only, no runtime dependency.
- Verified in isolated lab (lab-only mock feed, real headless Chrome): class mapping lead/explorer/reviewer/external/checker; 357 icon pixel rects; emoji text scan false; 11–12 flow overlays; 4 comets + 4 fresh rows on arrival; zero console errors. Screenshots: docs/live-pixel-neural.png, docs/live-pixel-neural-steady.png; icon sheet docs/pixel-avatars.png. Details: docs/PIXEL-NEURAL-REDESIGN.md.

## 2026-12-21 — Return to DSH-native shell, restrained data flow (M0–M6 confirmed one by one)

- User kept the pixel work-tool icons; all surrounding UI rebuilt in DSH's own language using only `--dsw-alias-*` / `--dsw-static-*` tokens (verified against shipped `dsh-client-ui-theme` tokens). No custom gradients, starfield, spinning emblem, or neon halos.
- M1 slim 31px single-line header (title + secondary session name + neutral live pill + read-only); M2 removed stat cards, added native segmented filters with counts + ghost replay row with one primary play button (fixed dark-theme icon contrast via `label-primary-foreground`); M3 neutral flat stage + neutral node cartridges (only square status LED + short border flash), DSH semantic edge colours (message=blue-450, settlement=amber-500, delegation=neutral), thin low-opacity flow dashes and 6×6 pixel signal packets with thin trails instead of glowing comets/rings; M4 shared tasks moved below the canvas into a collapsible native list with owner border flash + row highlight; M5 flat event stream (monochrome 16px line icons, 13/12/11px typography, native hover/selection, 2px semantic arrival bar + 9% tint fading in 1.4s) with inline event expansion and compact inspector; M6 compact density and single outer scroll with no nested event scroll.
- Verified in isolated lab with real headless Chrome (light theme and DSH dark tokens): header 31px; stats cards 0; aura/scan nodes 0; message edge rgb(77,147,248)=blue-450; task inspector opens (333px), event inline expand (91px), task collapse works, message filter 21→7; dark primary button text rgb(15,17,21) on rgb(249,250,251); reduced-motion keeps static lines and no packets/fresh highlights; zero console/runtime errors.
- Screenshots: docs/native-light-steady.png, native-light-pulse.png, native-light-inspector.png, native-light-event-expanded.png, native-dark-steady.png, native-dark-list.png. Details and rollback: docs/DSH-NATIVE-UI.md. Pre-native backup: references/creator-plugin-5d5da720/client.pre-native.js.

## 2026-12-21 — Structured inline event details

- User feedback: event stream detail content looked inconvenient; added native `EventStructuredDetail` component for inline expansion instead of generic thread bubbles / raw facts.
- Message: sender/recipient with 18px mini pixel work icons + time facts, dedicated message body block, optional other-messages-in-thread context list (current excluded).
- Settlement: sender/recipient/result status chip/time facts, separate Summary and Notice blocks, optional other settlements context list.
- Member/delegation: avatar card (pixel work icon + name + work class/mode) and facts for work class label, role, status, mode, delegated label, parent with icon, session ID code, created time.
- Task event: complete task title + post-action status, facts for task ID/revision, action, owner, time and optional dependencies/write scopes, task description block and bordered change history timeline with Current chip on the active action.
- Added zh/en labels for work classes and structured fields; no new emoji/humanoid imagery; all tokens native.
- Verified in lab (light + DSH dark tokens): message 3 facts/1 body/173px, settlement 4 facts/2 body blocks/1 context/392px, task 5 facts/description/history/332px, member avatar card/8 facts/285px; multi-message context rows work; dark text/background tokens correct; zero console/runtime errors. Screenshots: docs/detail-message.png, detail-message-context.png, detail-settlement.png, detail-task.png, detail-member.png, detail-message-dark.png. Docs: docs/DSH-NATIVE-UI.md.

## 2026-12-21 — Rename display name to 协作视图 / Collaboration view

- User feedback: 「协作星图」 sounds unnatural. Renamed every user-facing title/guide/error/aria/meta string in the installed Creator plugin to **协作视图 / Collaboration view**; map section title is now **协作关系 / Collaboration map**. Updated plugin locale JSON metadata, package description, host-facing error strings, README, workspace plugin titles/tests, preview script and docs. Internal package/code identifiers (dsh-collab-atlas, .dsh-atlas-*) stay unchanged.

## 2026-12-21 — Restrained motion: message flow pulse, settlement pulse, settlement receipt

- Message flow pulse: live message arcs now carry a 12px round-cap blue segment (dasharray 12 148, width 1.8px, opacity .94) gliding every 2.6s along the faint static line, no blur/glow filter.
- Settlement pulse: amber double-pulse (dasharray 12 18 4 126: 12px main + 3px trailing echo, width 1.8px, 3.0s loop) distinguishes settlement transfer from messages; new settlement signal packets become 7×7 pixel squares with 10px trail + 3.5px echo.
- Settlement effect: on arrival at the recipient tile, a restrained 15×15 pixel receipt badge pops at the top-right (green token outline + pixel check for completed; red for error; amber for other), rising in, holding, fading out over ~1.8s; recipient tile border does an amber double-flash over ~1.5s aligned to arrival. No large rings or neon halos.
- Verified in isolated lab light + dark: computed message flow dasharray 12px/148px 2.6s, settlement flow 12/18/4/126px 3s, both 1.8px; settlement arrival frame has `.node-receipt[data-outcome=completed]` opacity ~0.78–0.85, `.comet-echo`, `.is-flash.is-receipt` on recipient; dark receipt fill rgb(35,35,36) with green rgb(34,197,94) glyph; zero console/runtime errors. Screenshots: docs/pulse-message-light.png, pulse-settlement-light.png, pulse-settlement-dark.png. Docs: docs/DSH-NATIVE-UI.md.
