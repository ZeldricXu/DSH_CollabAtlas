// Generated from src/client by npm run build.
window.__ModuleLoader__.load({ id: "dsh-collab-atlas", factory(require) {
  const React = require("react"), h = React.createElement;
  const { useCallback, useEffect, useMemo, useRef, useState } = React;
  const ATLAS_CSS = '.dsh-atlas-root{--atlas-bg:var(--dsw-alias-bg-base,#15171c);--atlas-layer:var(--dsw-alias-bg-layer-1,#1d2027);--atlas-layer2:var(--dsw-alias-bg-layer-2,#252a34);--atlas-border:var(--dsw-alias-border-l1,rgba(255,255,255,.09));--atlas-border2:var(--dsw-alias-border-l2,rgba(255,255,255,.16));--atlas-text:var(--dsw-alias-label-primary,#e6e9f0);--atlas-text2:var(--dsw-alias-label-secondary,#a9b1c1);--atlas-text3:var(--dsw-alias-label-tertiary,#7d8699);--atlas-brand:var(--dsw-alias-brand-primary,#6ea8fe);--atlas-ok:var(--dsw-alias-state-success-primary,#3fb950);--atlas-warn:var(--dsw-alias-state-warn-primary,#d29922);--atlas-err:var(--dsw-alias-state-error-primary,#f85149);--atlas-idle:var(--dsw-alias-state-idle,#8b949e);height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;background:var(--atlas-bg);color:var(--atlas-text);font-family:var(--dsw-font-family,system-ui,-apple-system,"Segoe UI",sans-serif);font-size:12px;line-height:1.45;position:relative}\n.dsh-atlas-root *{box-sizing:border-box}\n.dsh-atlas-header{flex:0 0 auto;padding:9px 12px 6px;display:flex;flex-direction:column;gap:5px}\n.dsh-atlas-title-row{display:flex;align-items:center;gap:7px;min-width:0}\n.dsh-atlas-mark{color:var(--atlas-brand);font-size:13px}\n.dsh-atlas-title{font-size:13.5px;font-weight:650;letter-spacing:.01em;white-space:nowrap}\n.dsh-atlas-mode{font-size:10px;font-weight:650;letter-spacing:.06em;padding:1px 6px;border-radius:999px;border:1px solid var(--atlas-border2);color:var(--atlas-text2);white-space:nowrap}\n.dsh-atlas-mode-live{color:var(--atlas-ok);border-color:color-mix(in srgb,var(--atlas-ok) 45%,transparent)}\n.dsh-atlas-mode-replay{color:var(--atlas-brand);border-color:color-mix(in srgb,var(--atlas-brand) 50%,transparent)}\n.dsh-atlas-mode-paused{color:var(--atlas-warn);border-color:color-mix(in srgb,var(--atlas-warn) 50%,transparent)}\n.dsh-atlas-stats{display:flex;flex-wrap:wrap;gap:4px 6px}\n.dsh-atlas-stat{font-size:11px;color:var(--atlas-text2);background:var(--atlas-layer);border:1px solid var(--atlas-border);border-radius:6px;padding:1px 7px;white-space:nowrap}\n.dsh-atlas-tabs{flex:0 0 auto;display:flex;gap:4px;padding:0 10px 6px;border-bottom:1px solid var(--atlas-border)}\n.dsh-atlas-tab{appearance:none;background:transparent;border:1px solid transparent;border-radius:7px;padding:3px 10px;color:var(--atlas-text2);font:inherit;font-size:12px;font-weight:550;cursor:pointer;display:inline-flex;align-items:center;gap:5px}\n.dsh-atlas-tab:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.06));color:var(--atlas-text)}\n.dsh-atlas-tab.is-active{background:var(--atlas-layer2);border-color:var(--atlas-border2);color:var(--atlas-text)}\n.dsh-atlas-count{font-size:10.5px;color:var(--atlas-text3);font-weight:500}\n.dsh-atlas-main{flex:1 1 auto;min-height:0;position:relative;overflow:hidden;display:flex;flex-direction:column}\n.dsh-atlas-stage{flex:1 1 auto;min-height:0;overflow:auto;position:relative;background-image:radial-gradient(circle,var(--atlas-border) 1px,transparent 1.4px);background-size:22px 22px;background-position:11px 11px}\n.dsh-atlas-canvas{position:relative;margin:0 auto}\n.dsh-atlas-svg{position:absolute;inset:0;pointer-events:none;overflow:visible}\n.dsh-atlas-edge{fill:none;stroke-linecap:round}\n.dsh-atlas-edge-lineage{stroke:var(--atlas-border2);stroke-width:1.4}\n.dsh-atlas-edge-lineage.is-active{stroke:var(--atlas-brand);stroke-width:1.9}\n.dsh-atlas-edge-message{stroke:var(--atlas-brand);stroke-width:1.3;stroke-dasharray:3 4}\n.dsh-atlas-edge-settled{stroke:var(--atlas-warn);stroke-width:1.4;stroke-dasharray:2 4}\n.dsh-atlas-edge.is-active{stroke-width:2}\n.dsh-atlas-comet-message{fill:var(--atlas-brand)}\n.dsh-atlas-comet-settled{fill:var(--atlas-warn)}\n.dsh-atlas-node{position:absolute;width:176px;height:76px;appearance:none;display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:3px;padding:7px 10px 7px 11px;border:1px solid var(--atlas-border2);border-left:3px solid var(--atlas-owner-color,var(--atlas-border2));border-radius:10px;background:var(--atlas-layer);color:var(--atlas-text);font:inherit;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.18);transition:border-color .15s,box-shadow .15s,transform .15s}\n.dsh-atlas-node:hover{border-color:var(--atlas-brand);transform:translateY(-1px)}\n.dsh-atlas-node:focus-visible{outline:2px solid var(--atlas-brand);outline-offset:2px}\n.dsh-atlas-node.is-selected{border-color:var(--atlas-brand);box-shadow:0 0 0 2px color-mix(in srgb,var(--atlas-brand) 35%,transparent)}\n.dsh-atlas-node-running{border-top-color:var(--atlas-brand)}\n.dsh-atlas-node-error{border-top-color:var(--atlas-err)}\n.dsh-atlas-node-stopped{border-top-color:var(--atlas-warn)}\n.dsh-atlas-node-external{border-style:dashed;border-left-style:dashed}\n.dsh-atlas-node-unknown{opacity:.78}\n.dsh-atlas-node-top{display:flex;align-items:center;gap:6px;min-width:0}\n.dsh-atlas-node-name{font-size:12px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1 1 auto;min-width:0}\n.dsh-atlas-node-activity{font-size:11px;color:var(--atlas-text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dsh-atlas-node-meta{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:10.5px;color:var(--atlas-text3);white-space:nowrap}\n.dsh-atlas-node-status{overflow:hidden;text-overflow:ellipsis}\n.dsh-atlas-dot{width:8px;height:8px;border-radius:50%;flex:0 0 8px;display:inline-block;background:var(--atlas-idle)}\n.dsh-atlas-node-running .dsh-atlas-dot{background:var(--atlas-brand);box-shadow:0 0 0 0 color-mix(in srgb,var(--atlas-brand) 60%,transparent);animation:dsh-atlas-pulse 1.6s ease-out infinite}\n.dsh-atlas-node-idle .dsh-atlas-dot{background:var(--atlas-ok)}\n.dsh-atlas-node-error .dsh-atlas-dot{background:var(--atlas-err)}\n.dsh-atlas-node-stopped .dsh-atlas-dot{background:var(--atlas-warn)}\n.dsh-atlas-node-external .dsh-atlas-dot{background:transparent;border:1.5px dashed var(--atlas-text2)}\n.dsh-atlas-node-unknown .dsh-atlas-dot{background:transparent;border:1.5px solid var(--atlas-text3)}\n.dsh-atlas-node:not(.dsh-atlas-node-running) .dsh-atlas-dot{animation:none}\n@keyframes dsh-atlas-pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--atlas-brand) 55%,transparent)}70%{box-shadow:0 0 0 6px transparent}100%{box-shadow:0 0 0 0 transparent}}\n.dsh-atlas-taskchip{margin-left:auto;font-size:9.5px;font-weight:650;color:var(--atlas-lead,#7c5cff);background:color-mix(in srgb,var(--atlas-lead,#7c5cff) 18%,transparent);border:1px solid color-mix(in srgb,var(--atlas-lead,#7c5cff) 40%,transparent);border-radius:999px;padding:0 5px;line-height:15px;flex:0 0 auto}\n.dsh-atlas-empty{flex:1 1 auto;min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:22px 18px;text-align:center;color:var(--atlas-text2)}\n.dsh-atlas-empty-title{font-size:13px;font-weight:600;color:var(--atlas-text)}\n.dsh-atlas-empty-body{font-size:11.5px;color:var(--atlas-text3);max-width:300px;line-height:1.55}\n.dsh-atlas-inspector{position:absolute;top:8px;right:8px;bottom:8px;width:min(280px,88%);display:flex;flex-direction:column;background:var(--atlas-layer);border:1px solid var(--atlas-border2);border-radius:12px;box-shadow:var(--dsw-shadow-lv3,0 8px 28px rgba(0,0,0,.38));overflow:hidden;z-index:5}\n.dsh-atlas-insp-head{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid var(--atlas-border);min-width:0}\n.dsh-atlas-insp-head strong{font-size:12px;white-space:nowrap}\n.dsh-atlas-insp-path{flex:1 1 auto;min-width:0;font-size:10.5px;color:var(--atlas-text3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.dsh-atlas-x{appearance:none;background:transparent;border:0;color:var(--atlas-text2);font-size:16px;line-height:1;cursor:pointer;padding:1px 4px;border-radius:5px}\n.dsh-atlas-x:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08));color:var(--atlas-text)}\n.dsh-atlas-insp-body{flex:1 1 auto;overflow:auto;padding:8px 10px 12px;display:flex;flex-direction:column;gap:5px}\n.dsh-atlas-insp-status{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-weight:600;font-size:11.5px;margin-bottom:2px}\n.dsh-atlas-insp-status.dsh-atlas-status-running .dsh-atlas-dot{background:var(--atlas-brand)}\n.dsh-atlas-insp-status.dsh-atlas-status-idle .dsh-atlas-dot{background:var(--atlas-ok)}\n.dsh-atlas-insp-status.dsh-atlas-status-error .dsh-atlas-dot{background:var(--atlas-err)}\n.dsh-atlas-insp-status.dsh-atlas-status-stopped .dsh-atlas-dot{background:var(--atlas-warn)}\n.dsh-atlas-insp-status.dsh-atlas-status-unknown .dsh-atlas-dot{background:transparent;border:1.5px solid var(--atlas-text3)}\n.dsh-atlas-insp-activity{font-weight:400;color:var(--atlas-text2);font-size:11px}\n.dsh-atlas-kv{display:flex;gap:8px;font-size:11px}\n.dsh-atlas-k{flex:0 0 68px;color:var(--atlas-text3)}\n.dsh-atlas-v{flex:1 1 auto;min-width:0;color:var(--atlas-text);word-break:break-word}\n.dsh-atlas-insp-section{border-top:1px solid var(--atlas-border);padding-top:6px;margin-top:3px;display:flex;flex-direction:column;gap:4px}\n.dsh-atlas-insp-title{font-size:10.5px;font-weight:650;color:var(--atlas-text3);letter-spacing:.04em;text-transform:uppercase}\n.dsh-atlas-insp-quote{font-size:11px;color:var(--atlas-text2);border-left:2px solid var(--atlas-border2);padding-left:7px;white-space:pre-wrap;word-break:break-word}\n.dsh-atlas-muted{font-size:11px;color:var(--atlas-text3)}\n.dsh-atlas-linkrow,.dsh-atlas-comm{appearance:none;background:transparent;border:0;padding:2px 0;color:var(--atlas-text);font:inherit;font-size:11px;text-align:left;cursor:pointer;display:flex;gap:6px;align-items:baseline;line-height:1.45}\n.dsh-atlas-linkrow:hover,.dsh-atlas-comm:hover{color:var(--atlas-brand)}\n.dsh-atlas-comm-dir{flex:0 0 auto;font-size:9.5px;padding:0 4px;border-radius:4px;background:var(--atlas-layer2);color:var(--atlas-text2)}\n.dsh-atlas-comm-peer{flex:0 0 auto;font-weight:600;color:var(--atlas-text2);max-width:88px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.dsh-atlas-comm-text{flex:1 1 auto;min-width:0;color:var(--atlas-text2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.dsh-atlas-comm-settled .dsh-atlas-comm-dir{color:var(--atlas-warn)}\n.dsh-atlas-insp-recent{display:flex;gap:6px;font-size:10.5px;color:var(--atlas-text2);line-height:1.4}\n.dsh-atlas-mono{font-variant-numeric:tabular-nums;color:var(--atlas-text3);flex:0 0 auto}\n.dsh-atlas-open{appearance:none;margin-top:4px;align-self:flex-start;background:var(--dsw-alias-button-primary-fill,var(--atlas-brand));color:var(--dsw-alias-label-primary-foreground,#0b1020);border:0;border-radius:7px;padding:4px 10px;font:inherit;font-size:11.5px;font-weight:650;cursor:pointer}\n.dsh-atlas-open:hover{filter:brightness(1.07)}\n.dsh-atlas-insp-error{font-size:10.5px;color:var(--atlas-err)}\n.dsh-atlas-tasks{flex:1 1 auto;min-height:0;overflow:auto;padding-bottom:10px}\n.dsh-atlas-banner{font-size:11px;color:var(--atlas-err);background:color-mix(in srgb,var(--atlas-err) 12%,transparent);border-bottom:1px solid var(--atlas-border);padding:5px 10px}\n.dsh-atlas-task-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:9px 10px;align-items:start}\n.dsh-atlas-task-col{background:var(--atlas-layer);border:1px solid var(--atlas-border);border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:5px;min-width:0}\n.dsh-atlas-task-col-head{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:650;color:var(--atlas-text2);padding:1px 3px 3px}\n.dsh-atlas-task{--atlas-owner-color:var(--atlas-idle);background:var(--atlas-bg);border:1px solid var(--atlas-border2);border-left:3px solid var(--atlas-owner-color,#8b949e);border-radius:8px;padding:6px 7px;display:flex;flex-direction:column;gap:4px;cursor:pointer;outline:none}\n.dsh-atlas-task:hover,.dsh-atlas-task:focus-visible{border-color:var(--atlas-brand)}\n.dsh-atlas-task.is-selected{box-shadow:0 0 0 2px color-mix(in srgb,var(--atlas-brand) 32%,transparent)}\n.dsh-atlas-task.is-blocked{border-left-color:var(--atlas-warn)}\n.dsh-atlas-task-top{display:flex;align-items:center;flex-wrap:wrap;gap:4px}\n.dsh-atlas-task-id{font-size:10px;font-weight:650;color:var(--atlas-brand);font-variant-numeric:tabular-nums}\n.dsh-atlas-pill{font-size:9.5px;line-height:15px;padding:0 5px;border-radius:999px;border:1px solid var(--atlas-border2);color:var(--atlas-text2);white-space:nowrap}\n.dsh-atlas-pill-warn{color:var(--atlas-warn);border-color:color-mix(in srgb,var(--atlas-warn) 45%,transparent)}\n.dsh-atlas-task-subject{font-size:11.5px;font-weight:600;color:var(--atlas-text);word-break:break-word}\n.dsh-atlas-owner{appearance:none;background:transparent;border:0;padding:0;font:inherit;font-size:10.5px;color:var(--atlas-text2);display:inline-flex;align-items:center;gap:4px;cursor:pointer;max-width:100%;text-align:left}\n.dsh-atlas-owner:hover{color:var(--atlas-text)}\n.dsh-atlas-owner-dot{width:7px;height:7px;border-radius:50%;background:var(--atlas-owner-color);flex:0 0 7px}\n.dsh-atlas-task-deps,.dsh-atlas-task-scopes{display:flex;flex-wrap:wrap;align-items:center;gap:3px;font-size:10px;color:var(--atlas-text3);word-break:break-all}\n.dsh-atlas-depchip{font-size:9.5px;padding:0 4px;border-radius:4px;background:var(--atlas-layer2);color:var(--atlas-text2);font-variant-numeric:tabular-nums}\n.dsh-atlas-task-desc{font-size:11px;color:var(--atlas-text2);white-space:pre-wrap;word-break:break-word;border-top:1px solid var(--atlas-border);padding-top:4px}\n.dsh-atlas-timeline{flex:0 0 auto;max-height:40%;min-height:118px;display:flex;flex-direction:column;border-top:1px solid var(--atlas-border2);background:var(--atlas-layer);min-width:0}\n.dsh-atlas-tl-head{flex:0 0 auto;display:flex;align-items:center;gap:4px;flex-wrap:wrap;padding:5px 8px 3px}\n.dsh-atlas-tl-title{font-size:11px;font-weight:650;color:var(--atlas-text2);margin-right:2px}\n.dsh-atlas-select{appearance:auto;max-width:104px;background:var(--atlas-bg);color:var(--atlas-text);border:1px solid var(--atlas-border2);border-radius:5px;font:inherit;font-size:10.5px;padding:1px 3px;height:22px}\n.dsh-atlas-search{flex:1 1 70px;min-width:60px;height:22px;background:var(--atlas-bg);color:var(--atlas-text);border:1px solid var(--atlas-border2);border-radius:5px;font:inherit;font-size:10.5px;padding:1px 6px}\n.dsh-atlas-search::placeholder{color:var(--atlas-text3)}\n.dsh-atlas-tl-replay{flex:0 0 auto;display:flex;align-items:center;gap:4px;padding:0 8px 4px;min-width:0}\n.dsh-atlas-btn{appearance:none;height:22px;min-width:24px;background:var(--atlas-bg);color:var(--atlas-text);border:1px solid var(--atlas-border2);border-radius:5px;font:inherit;font-size:11px;cursor:pointer;padding:0 5px;white-space:nowrap}\n.dsh-atlas-btn:hover:not(:disabled){border-color:var(--atlas-brand)}\n.dsh-atlas-btn:disabled{opacity:.45;cursor:default}\n.dsh-atlas-btn-live{color:var(--atlas-ok);border-color:color-mix(in srgb,var(--atlas-ok) 45%,transparent)}\n.dsh-atlas-range{flex:1 1 auto;min-width:40px;height:16px;margin:0;accent-color:var(--atlas-brand)}\n.dsh-atlas-speed{max-width:52px}\n.dsh-atlas-tl-time{font-size:10px;color:var(--atlas-text3);font-variant-numeric:tabular-nums;white-space:nowrap;flex:0 0 auto}\n.dsh-atlas-tl-list{flex:1 1 auto;min-height:44px;overflow:auto;border-top:1px solid var(--atlas-border);padding:2px 0}\n.dsh-atlas-tl-empty{padding:12px 10px;font-size:11px;color:var(--atlas-text3);text-align:center}\n.dsh-atlas-sig{appearance:none;width:100%;background:transparent;border:0;color:var(--atlas-text);font:inherit;font-size:11px;line-height:1.4;display:grid;grid-template-columns:58px 14px 1fr;gap:4px;align-items:baseline;text-align:left;padding:2px 8px;cursor:pointer}\n.dsh-atlas-sig:hover,.dsh-atlas-sig:focus-visible{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.055));outline:none}\n.dsh-atlas-sig-time{font-size:10px;color:var(--atlas-text3);font-variant-numeric:tabular-nums}\n.dsh-atlas-sig-icon{font-size:10px;text-align:center;color:var(--atlas-text3)}\n.dsh-atlas-sig-message .dsh-atlas-sig-icon{color:var(--atlas-brand)}\n.dsh-atlas-sig-settled .dsh-atlas-sig-icon{color:var(--atlas-warn)}\n.dsh-atlas-sig-task .dsh-atlas-sig-icon{color:var(--atlas-lead,#a78bfa)}\n.dsh-atlas-sig-spawn .dsh-atlas-sig-icon{color:var(--atlas-ok)}\n.dsh-atlas-sig-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--atlas-text2)}\n.dsh-atlas-sig-message .dsh-atlas-sig-text,.dsh-atlas-sig-settled .dsh-atlas-sig-text{color:var(--atlas-text)}\n.dsh-atlas-sig-k-turn-end .dsh-atlas-sig-text{color:var(--atlas-text3)}\n.dsh-atlas-reduce *,.dsh-atlas-reduce *::before,.dsh-atlas-reduce *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}\n@media (prefers-reduced-motion: reduce){.dsh-atlas-root *{animation:none!important;transition:none!important}}\n.ca{--atlas-bg:var(--dsw-alias-bg-base,#fff);--atlas-layer:var(--dsw-alias-bg-layer-1,#f8f9fb);--atlas-layer2:var(--dsw-alias-bg-layer-2,#edf0f5);--atlas-text:var(--dsw-alias-label-primary,#212329);--atlas-text2:var(--dsw-alias-label-secondary,#606672);--atlas-text3:var(--dsw-alias-label-tertiary,#737885);--atlas-brand:var(--dsw-alias-brand-primary,#275ed0);--atlas-border:var(--dsw-alias-border-l1,#e8e9ed);--atlas-border2:var(--dsw-alias-border-l2,#d9dce1);--atlas-err:#c3383e;--atlas-warn:#ae6710;--atlas-ok:#199962;font-size:13px;line-height:1.55;container:atlas / inline-size}\nbody[data-ds-dark-theme] .ca{--atlas-bg:#212225;--atlas-layer:#292a2e;--atlas-layer2:#34353b;--atlas-text:#f0f1f4;--atlas-text2:#bfc2ca;--atlas-text3:#a5aab4;--atlas-brand:#8bb2ff;--atlas-border:#383a40;--atlas-border2:#474b53;--atlas-err:#ff9094;--atlas-warn:#f2be70;--atlas-ok:#56d29b}\n.ca :is(button,summary){cursor:pointer}\n.ca button:disabled{opacity:.5;cursor:default}\n.ca :focus-visible{outline:2px solid var(--atlas-brand);outline-offset:-2px}\n.ca :is(.ca-link,.ca-btn,.ca-refresh,.ca-task,.ca-person,nav button){color:inherit;background:transparent;border:0;border-radius:6px;font:inherit;text-align:left;min-width:0;padding:3px 6px;overflow-wrap:anywhere}\n.ca :is(button,summary):hover:not(:disabled){background-color:var(--atlas-layer2)}\n.ca .ca-btn{border:1px solid var(--atlas-border2);font-size:12px;padding:4px 9px}\n.ca .ca-link{color:var(--atlas-brand);font-size:12px;font-weight:500}\n.ca .ca-line,.ca-actions,.ca h3,.ca-meta,.ca-person{display:flex;align-items:center;gap:8px;min-width:0}\n.ca-line,.ca-actions,.ca-meta{flex-wrap:wrap}\n.ca .ca-result>b{margin-right:auto}\n.ca .ca-result svg{margin:0}\n.ca .ca-line:not(.ca-result)>:first-child{margin-right:auto}\n.ca .ca-line>b{overflow-wrap:anywhere}\n.ca h3 .ca-link{margin-left:auto}\n.ca .ca-header{padding:8px 13px;flex-wrap:nowrap;gap:4px}\n.ca-header b{font-size:14px}\n.ca .ca-health{color:var(--atlas-text2);font-size:11px}\n.ca-health:before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--atlas-warn);margin:0 5px 1px}\n.ca-health[data-live=true]:before{background:var(--atlas-ok)}\n.ca .ca-refresh{font-size:17px;line-height:1}\n.ca nav{display:flex;flex:none;padding:0 10px;border-bottom:1px solid var(--atlas-border)}\n.ca nav button{flex:1;text-align:center;color:var(--atlas-text2);padding:6px 1px 8px;font-size:12px;border-radius:4px 4px 0 0}\n.ca nav button[aria-pressed=true]{box-shadow:inset 0 -2px var(--atlas-brand);color:var(--atlas-brand);font-weight:600}\n.ca-scroll{overflow:auto;min-height:0;flex:1;padding:0 15px 20px;overflow-wrap:anywhere;scrollbar-width:thin}\n.ca h3{font-size:13px;margin:17px 0 4px;font-weight:650}\n.ca :is(small,time),.ca-meta,.ca p,.ca summary{color:var(--atlas-text2);font-size:12px;font-weight:400}\n.ca time,.ca-meta{font-variant-numeric:tabular-nums;font-size:11px}\n.ca .ca-metrics{padding:16px 0 9px;border-bottom:1px solid var(--atlas-border)}\n.ca .ca-metrics strong{font-size:19px;line-height:1.2;letter-spacing:-.5px}\n.ca .ca-metrics .ca-line:not(.ca-result)>b{margin:0}\n.ca .ca-metrics small{margin-left:auto}\n.ca progress{display:block;appearance:none;width:100%;border:0;height:5px;margin:10px 0 5px;overflow:hidden;border-radius:4px}\n.ca progress::-webkit-progress-bar{background:var(--atlas-layer2)}\n.ca progress::-webkit-progress-value{background:var(--atlas-brand);border-radius:5px}\n.ca article{padding:10px 0;border-bottom:1px solid var(--atlas-border)}\n.ca p{margin:5px 0;white-space:pre-wrap}\n.ca .ca-actions{gap:5px;margin:5px 0 0 -4px}\n.ca article.ca-alert,.ca article.ca-detail{background:color-mix(in srgb,var(--tone,var(--atlas-brand)) 6%,var(--atlas-bg));border:1px solid color-mix(in srgb,var(--tone,var(--atlas-brand)) 22%,var(--atlas-bg));margin:8px 0;border-radius:10px;padding:10px 12px}\n.ca .ca-alert{--tone:var(--atlas-warn)}\n.ca .ca-danger{--tone:var(--atlas-err)}\n.ca-alert b,.ca-banner{color:var(--tone,var(--atlas-warn))}\n.ca-alert .ca-actions time{margin-left:auto}\n.ca-banner{background:var(--atlas-layer);padding:5px 12px;font-size:12px}\n.ca .ca-person{padding:2px;flex:1 1 128px}\n.ca .ca-person>span{display:grid;min-width:0;gap:1px}\n.ca .ca-person :is(b,small){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.ca svg{flex:none}\n.ca .ca-meta{margin-top:4px;gap:5px 12px}\n.ca article .ca-meta{padding-left:40px}\n.ca-meta [data-state=running]{color:var(--atlas-ok)}\n.ca .ca-task{display:block;width:100%;padding:8px 5px;border-bottom:1px solid var(--atlas-border);border-radius:0}\n.ca .ca-task>small{display:block}\n.ca .ca-task[aria-pressed=true],.ca .ca-btn[aria-pressed=true]{background:var(--atlas-layer2)}\n.ca details{padding:6px 0}\n.ca summary{padding:6px 2px;font-weight:500}\n.ca .ca-body,.ca textarea{display:block;background:var(--atlas-layer);white-space:pre-wrap;overflow-wrap:anywhere;max-height:260px;overflow:auto;width:100%;margin:6px 0;padding:10px;border-radius:8px;border:1px solid var(--atlas-border);font:inherit;color:var(--atlas-text)}\n.ca .ca-preview{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}\n.ca .ca-level{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}\n.ca .ca-level+.ca-level:before{display:block;content:"↓";width:100%;text-align:center;color:var(--atlas-text3)}\n.ca .ca-graph{padding:0;display:flex;flex-direction:column}\n.ca .dsh-atlas-stage{min-height:155px}\n.ca .dsh-atlas-inspector{box-shadow:none;border-radius:0;position:static;max-height:48%;width:100%;overflow:auto;flex:none}\n.ca-evidence{max-height:22%;overflow:auto;flex:none}\n.ca-records .dsh-atlas-timeline{max-height:none;height:65vh;min-height:270px;margin:0 -8px}\n.ca select{max-width:100%;color:var(--atlas-text);background:var(--atlas-layer);border:1px solid var(--atlas-border2)}\n.ca .dsh-atlas-tl-replay{flex-wrap:wrap}\n.ca .dsh-atlas-tl-list{scrollbar-width:thin}\n.ca .dsh-atlas-dot{animation:none}\n@container atlas (width < 350px){.ca-scroll:not(.ca-graph){padding-inline:10px}.ca nav button{font-size:11px}.ca .ca-alert .ca-actions time{display:none}}\n\n.ca .dsh-atlas-btn{color:var(--atlas-text)}\n.ca .dsh-atlas-node-meta{line-height:1.2}\n.ca .dsh-atlas-stage{background-image:none}\n\n.ca .dsh-atlas-edge[role=button]:is(:hover,:focus-visible){stroke-width:3px;opacity:1!important}\n.ca .dsh-atlas-edge[role=button]{stroke-width:1.8px}\n.ca .ca-evidence{padding:4px 12px}\n';
  const TAB_ID = "dsh-collab-atlas";
  const TAB_KIND = "collab-atlas";
  const COMET_MS = 1100;
  const MESSAGE_EDGE_MS = 12e3;
  const TICK_MS = 1e3;
  const NODE_W = 176;
  const NODE_H = 76;
  const GAP_X = 28;
  const GAP_Y = 50;
  const PAD_X = 18;
  const PAD_Y = 16;
  const STRINGS = {
    zh: {
      "tab.title": "协作中心",
      "tab.description": "定位阻塞与异常，打开成员会话，查看交付成果。",
      "header.live": "LIVE",
      "header.replay": "REPLAY",
      "header.paused": "PAUSED",
      "header.running": "运行中 {running}/{total}",
      "header.tasks": "任务 {done}/{total}",
      "header.tokens": "{n} tok",
      "tab.graph": "协作图",
      "tab.tasks": "任务",
      "badge.root": "Lead",
      "empty.title": "暂无协作记录",
      "empty.body": "委派子代理后，可在这里跟踪执行情况和交付结果。启用团队协作后，还能查看共享任务。",
      "empty.loading": "正在读取团队信息…",
      "empty.error": "无法读取该会话的投影数据。",
      "empty.noSignals": "还没有协作事件",
      "empty.noMatch": "没有匹配的事件",
      "status.running": "运行中",
      "status.idle": "已完成",
      "status.idleRoot": "空闲",
      "status.error": "异常结束",
      "status.stopped": "已停止",
      "status.pending": "尚未开始",
      "status.external": "外部代理",
      "status.unknown": "等待数据…",
      "act.thinking": "生成中…",
      "act.tool": "工具 · {name}",
      "act.waiting": "等待中…",
      "act.error": "异常结束 · {reason}",
      "act.stopped": "已停止 · {reason}",
      "act.idle": "轮次已结束",
      "act.pending": "尚未开始",
      "act.external": "已委派 · 等待外部回报",
      "act.externalDone": "外部执行 · {reason}",
      "act.unknown": "等待投影…",
      "mode.root": "Lead · 团队根",
      "mode.continuable": "可续聊子代理",
      "mode.one-shot": "一次性子代理",
      "mode.external": "外部一次性代理",
      "mode.unknown": "未知类型",
      "outcome.completed": "完成",
      "outcome.error": "异常",
      "outcome.aborted": "中止",
      "outcome.interrupted": "中断",
      "outcome.blocked": "阻塞",
      "outcome.max-tokens": "达到输出上限",
      "outcome.refusal": "拒绝",
      "outcome.forked": "分叉",
      "outcome.unknown": "未知",
      "insp.title": "节点详情",
      "insp.close": "关闭",
      "insp.openSession": "打开会话",
      "insp.openFailed": "无法打开该子会话",
      "insp.identity": "身份",
      "insp.name": "路径",
      "insp.mode": "类型",
      "insp.label": "委派说明",
      "insp.preset": "Preset",
      "insp.state": "状态",
      "insp.elapsed": "耗时",
      "insp.tokens": "Tokens",
      "insp.activity": "最近活动",
      "insp.lastOutput": "最近输出",
      "insp.comm": "通讯",
      "insp.noComm": "还没有与其他代理的消息往来",
      "insp.tasks": "相关任务",
      "insp.noTasks": "未负责任务",
      "insp.sent": "发出",
      "insp.received": "收到",
      "insp.noActivity": "暂无活动记录",
      "task.pending": "待办",
      "task.in_progress": "进行中",
      "task.completed": "已完成",
      "tasks.empty": "当前团队还没有共享任务",
      "tasks.emptyHint": "启用 Agent Teams 后，成员可以在共享任务板上认领和完成任务。",
      "tasks.owner": "负责人",
      "tasks.unowned": "未认领",
      "tasks.blocked": "阻塞中",
      "tasks.ready": "就绪",
      "tasks.deps": "依赖",
      "tasks.scopes": "写作用域",
      "tasks.overlap": "写作用域重叠",
      "tasks.failure": "任务投影异常：{message}",
      "taskact.created": "创建了任务",
      "taskact.claimed": "认领了任务",
      "taskact.completed": "完成了任务",
      "taskact.reopened": "重新打开了任务",
      "taskact.released": "释放了任务",
      "taskact.reassigned": "改派了任务",
      "taskact.deleted": "删除了任务",
      "taskact.updated": "更新了任务",
      "tl.title": "事件流",
      "tl.allKinds": "全部类型",
      "tl.allNodes": "全部节点",
      "tl.search": "搜索摘要…",
      "tl.play": "播放",
      "tl.pause": "暂停",
      "tl.speed": "速度",
      "tl.live": "回到实时",
      "tl.replay": "回放进度",
      "tl.cursor": "回放至 {time}",
      "sig.spawn": "{actor} 委派了 {target}",
      "sig.message": "{actor} → {target}：{preview}",
      "sig.messageEmpty": "{actor} → {target} · 消息",
      "sig.settled": "{actor} → {target} 结算 · {reason}",
      "sig.tool": "{actor} 调用 {tool}{ms}{bad}",
      "sig.turnStart": "{actor} 开始回合 {label}",
      "sig.turnEnd": "{actor} 回合结束 · {reason}",
      "sig.task": "{actor} {action} {taskId} {subject}",
      "sig.notOwner": "未认领",
      "sig.teamActor": "团队",
      "kind.message": "消息",
      "kind.settled": "交付",
      "kind.task": "任务",
      "kind.activity": "活动",
      "kind.spawn": "创建",
      "unknownActor": "未知节点",
      "tool.error": " · 失败",
      "tool.aborted": " · 被中断"
    },
    en: {
      "tab.title": "Collaboration center",
      "tab.description": "Read-only view of multi-agent collaboration, signals and replay for this team.",
      "header.live": "LIVE",
      "header.replay": "REPLAY",
      "header.paused": "PAUSED",
      "header.running": "Running {running}/{total}",
      "header.tasks": "Tasks {done}/{total}",
      "header.tokens": "{n} tok",
      "tab.graph": "Graph",
      "tab.tasks": "Tasks",
      "badge.root": "Lead",
      "empty.title": "No collaboration to show yet",
      "empty.body": "Once the lead delegates to a subagent, the collaboration graph appears here. Enable Agent Teams to also see shared tasks.",
      "empty.loading": "Loading team data…",
      "empty.error": "Unable to read projection data for this session.",
      "empty.noSignals": "No collaboration signals yet",
      "empty.noMatch": "No matching signals",
      "status.running": "Running",
      "status.idle": "Done",
      "status.idleRoot": "Idle",
      "status.error": "Failed",
      "status.stopped": "Stopped",
      "status.pending": "Not started",
      "status.external": "External",
      "status.unknown": "Waiting for data…",
      "act.thinking": "Generating…",
      "act.tool": "tool: {name}",
      "act.waiting": "Waiting…",
      "act.error": "Failed · {reason}",
      "act.stopped": "Stopped · {reason}",
      "act.idle": "Turn finished",
      "act.pending": "Not started",
      "act.external": "External run · no local session",
      "act.externalDone": "External run · {reason}",
      "act.unknown": "Waiting for projection…",
      "mode.root": "Lead · team root",
      "mode.continuable": "Continuable subagent",
      "mode.one-shot": "One-shot subagent",
      "mode.external": "External one-shot",
      "mode.unknown": "Unknown kind",
      "outcome.completed": "completed",
      "outcome.error": "error",
      "outcome.aborted": "aborted",
      "outcome.interrupted": "interrupted",
      "outcome.blocked": "blocked",
      "outcome.max-tokens": "max tokens",
      "outcome.refusal": "refused",
      "outcome.forked": "forked",
      "outcome.unknown": "unknown",
      "insp.title": "Node details",
      "insp.close": "Close",
      "insp.openSession": "Open session",
      "insp.openFailed": "Could not open this child session",
      "insp.identity": "Identity",
      "insp.name": "Path",
      "insp.mode": "Kind",
      "insp.label": "Delegation label",
      "insp.preset": "Preset",
      "insp.state": "Status",
      "insp.elapsed": "Elapsed",
      "insp.tokens": "Tokens",
      "insp.activity": "Recent activity",
      "insp.lastOutput": "Latest output",
      "insp.comm": "Messages",
      "insp.noComm": "No messages with other agents yet",
      "insp.tasks": "Related tasks",
      "insp.noTasks": "No owned tasks",
      "insp.sent": "sent",
      "insp.received": "received",
      "insp.noActivity": "No activity recorded",
      "task.pending": "To do",
      "task.in_progress": "In progress",
      "task.completed": "Completed",
      "tasks.empty": "This team has no shared tasks yet",
      "tasks.emptyHint": "With Agent Teams enabled, members can claim and complete tasks on the shared board.",
      "tasks.owner": "Owner",
      "tasks.unowned": "Unowned",
      "tasks.blocked": "Blocked",
      "tasks.ready": "Ready",
      "tasks.deps": "Depends on",
      "tasks.scopes": "Write scopes",
      "tasks.overlap": "Write scopes overlap",
      "tasks.failure": "Task projection failed: {message}",
      "taskact.created": "created",
      "taskact.claimed": "claimed",
      "taskact.completed": "completed",
      "taskact.reopened": "reopened",
      "taskact.released": "released",
      "taskact.reassigned": "reassigned",
      "taskact.deleted": "deleted",
      "taskact.updated": "updated",
      "tl.title": "Signals",
      "tl.allKinds": "All kinds",
      "tl.allNodes": "All nodes",
      "tl.search": "Search previews…",
      "tl.play": "Play",
      "tl.pause": "Pause",
      "tl.speed": "Speed",
      "tl.live": "Back to live",
      "tl.replay": "Replay position",
      "tl.cursor": "Replay at {time}",
      "sig.spawn": "{actor} delegated to {target}",
      "sig.message": "{actor} → {target}: {preview}",
      "sig.messageEmpty": "{actor} → {target} · Message",
      "sig.settled": "{actor} → {target} settled · {reason}",
      "sig.tool": "{actor} called {tool}{ms}{bad}",
      "sig.turnStart": "{actor} started turn {label}",
      "sig.turnEnd": "{actor} turn ended · {reason}",
      "sig.task": "{actor} {action} {taskId} {subject}",
      "sig.notOwner": "unowned",
      "sig.teamActor": "team",
      "kind.message": "Message",
      "kind.settled": "Settled",
      "kind.task": "Task",
      "kind.activity": "Activity",
      "kind.spawn": "Spawn",
      "unknownActor": "unknown",
      "tool.error": " · failed",
      "tool.aborted": " · aborted"
    }
  };
  function languageFromEnvironment() {
    try {
      const docLang = typeof document !== "undefined" && document.documentElement ? document.documentElement.lang : "";
      const nav = typeof navigator !== "undefined" && typeof navigator.language === "string" ? navigator.language : "";
      const tag = (docLang || nav || "en").toLowerCase();
      return tag.startsWith("zh") ? "zh" : "en";
    } catch (_error) {
      return "en";
    }
  }
  function translator(lang) {
    const table = STRINGS[lang] || STRINGS.en;
    return (key, params) => {
      let text = Object.prototype.hasOwnProperty.call(table, key) ? table[key] : key;
      if (params !== void 0) {
        for (const name of Object.keys(params)) {
          text = text.split(`{${name}}`).join(String(params[name]));
        }
      }
      return text;
    };
  }
  function formatDuration(ms) {
    if (!Number.isFinite(ms) || ms < 0) return "—";
    if (ms < 1e3) return `${Math.round(ms)}ms`;
    if (ms < 6e4) return `${(ms / 1e3).toFixed(ms < 1e4 ? 1 : 0)}s`;
    const minutes = Math.floor(ms / 6e4);
    const seconds = Math.floor(ms % 6e4 / 1e3);
    if (minutes < 60) return `${minutes}m${seconds.toString().padStart(2, "0")}s`;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return `${hours}h${rest.toString().padStart(2, "0")}m`;
  }
  function formatTokens(n) {
    if (!Number.isFinite(n) || n <= 0) return "0";
    if (n < 1e3) return String(Math.round(n));
    if (n < 1e6) return `${(n / 1e3).toFixed(n < 1e4 ? 1 : 0)}k`;
    return `${(n / 1e6).toFixed(2)}M`;
  }
  function formatClock(at) {
    if (!Number.isFinite(at) || at <= 0) return "--:--:--";
    try {
      const d = new Date(at);
      const pad = (value) => String(value).padStart(2, "0");
      return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    } catch (_error) {
      return "--:--:--";
    }
  }
  function formatTaskId(id) {
    return typeof id === "string" && id.startsWith("task-") ? `T-${id.slice(5)}` : String(id ?? "");
  }
  function tokenTotal(usage) {
    if (usage === null || typeof usage !== "object") return 0;
    const values = [usage.uncachedInputTokens, usage.outputTokens, usage.cacheReadTokens, usage.cacheWriteTokens];
    let sum = 0;
    for (const value of values) if (Number.isFinite(value) && value > 0) sum += value;
    return sum;
  }
  function hashHue(id) {
    let hash = 0;
    const text = String(id ?? "");
    for (let i = 0; i < text.length; i += 1) hash = (hash << 5) - hash + text.charCodeAt(i) | 0;
    return Math.abs(hash) % 360;
  }
  function colorFor(id) {
    return `hsl(${hashHue(id)} 68% 64%)`;
  }
  function isTerminalOutcome(outcome) {
    return outcome === "error" || outcome === "refusal" || outcome === "aborted";
  }
  function statusFromStopReason(stopReason, mode) {
    if (mode === "external") return "external";
    if (stopReason === "max-tokens") return "error";
    if (stopReason === "completed") return "idle";
    if (stopReason === "aborted") return "stopped";
    if (stopReason === "error" || stopReason === "refusal") return "error";
    return "idle";
  }
  function statusFromOutcome(outcome) {
    if (["error", "max-tokens", "refusal"].includes(outcome)) return "error";
    if (outcome === "aborted" || outcome === "interrupted") return "stopped";
    if (outcome === "completed" || outcome === "blocked" || outcome === "max-tokens") return "idle";
    return "idle";
  }
  function statusLabel(node, tr) {
    if (node.status === "idle") return tr(node.mode === "root" ? "status.idleRoot" : "status.idle");
    return tr(`status.${node.status}`);
  }
  function activityText(node, tr, now, lang) {
    const reason = (key) => tr(`outcome.${key || "unknown"}`);
    if (node.status === "running") {
      if (node.tool && node.tool.name) {
        const name = node.tool.name;
        if (typeof name === "string" && /(^|_)wait/i.test(name)) return tr("act.waiting");
        return tr("act.tool", { name });
      }
      return tr("act.thinking");
    }
    if (node.status === "error") return tr("act.error", { reason: reason(node.outcome) });
    if (node.status === "stopped") return tr("act.stopped", { reason: reason(node.outcome) });
    if (node.status === "external") {
      if (node.outcome) return tr("act.externalDone", { reason: reason(node.outcome) });
      return tr("act.external");
    }
    if (node.status === "pending") return tr("act.pending");
    if (node.status === "unknown") return tr("act.unknown");
    if (node.status === "idle") {
      if (node.outcome && node.outcome !== "completed") return tr("act.idle") + " · " + reason(node.outcome);
      return tr("act.idle");
    }
    return "";
  }
  function nodeElapsed(node, now) {
    let ms = Number.isFinite(node.settledMs) ? node.settledMs : 0;
    if (node.runningSince !== null && Number.isFinite(node.runningSince)) {
      ms += Math.max(0, now - node.runningSince);
    }
    return ms;
  }
  function resolveRootId(currentId, addressOf) {
    if (typeof currentId !== "string" || currentId === "") return currentId;
    const path = /* @__PURE__ */ new Set();
    let cursor = currentId;
    for (let guard = 0; guard < 64; guard += 1) {
      if (path.has(cursor)) break;
      path.add(cursor);
      let address;
      try {
        address = typeof addressOf === "function" ? addressOf(cursor) : void 0;
      } catch (_error) {
        address = void 0;
      }
      const parent = address && typeof address.parentSessionId === "string" ? address.parentSessionId : null;
      if (!parent || parent === cursor) break;
      cursor = parent;
    }
    return cursor;
  }
  function collectRefreshTargets(list, rootId) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const projections = list && list.projectionsBySession || {};
    const walk = (id) => {
      if (typeof id !== "string" || id === "" || seen.has(id)) return;
      seen.add(id);
      if (list.byId?.[id]?.formatStatus === "migration-required") return;
      const snap = projections[id];
      if (snap === void 0 || snap.state === "idle") out.push(id);
      if (snap === void 0 || snap.state !== "ready") return;
      const catalog = snap.values && snap.values.subagentCatalog;
      if (!Array.isArray(catalog)) return;
      for (const entry of catalog) {
        if (entry && typeof entry.id === "string" && !["unknown", "external"].includes(entry.mode)) walk(entry.id);
      }
    };
    walk(rootId);
    return out;
  }
  function normalizeTask(raw) {
    if (raw === null || typeof raw !== "object" || typeof raw.id !== "string") return null;
    if (raw.status === "deleted") return null;
    const status = raw.status === "in_progress" || raw.status === "completed" ? raw.status : "pending";
    return {
      id: raw.id,
      revision: Number.isFinite(raw.revision) ? raw.revision : 0,
      subject: typeof raw.subject === "string" ? raw.subject : raw.id,
      description: typeof raw.description === "string" ? raw.description : "",
      status,
      ownerId: typeof raw.ownerId === "string" ? raw.ownerId : null,
      ownerName: typeof raw.ownerName === "string" ? raw.ownerName : null,
      blockedBy: Array.isArray(raw.blockedBy) ? raw.blockedBy.filter((value) => typeof value === "string") : [],
      writeScopes: Array.isArray(raw.writeScopes) ? raw.writeScopes.filter((value) => typeof value === "string") : [],
      ready: raw.ready !== false,
      writeScopeWarnings: Array.isArray(raw.writeScopeWarnings) ? raw.writeScopeWarnings.filter((value) => typeof value === "string") : [],
      overlap: false
    };
  }
  function scopesIntersect(a, b) {
    for (const left of a) {
      for (const right of b) {
        if (left === right) return true;
        const l = left.endsWith("/") ? left : `${left}/`;
        const r = right.endsWith("/") ? right : `${right}/`;
        if (l.startsWith(r) || r.startsWith(l)) return true;
      }
    }
    return false;
  }
  function annotateOverlaps(tasks) {
    const active = tasks.filter((task) => task.status === "in_progress");
    for (const task of tasks) {
      task.overlap = task.writeScopeWarnings && task.writeScopeWarnings.length > 0;
      if (task.overlap) continue;
      if (task.status === "completed") continue;
      task.overlap = active.some((other) => other !== task && scopesIntersect(task.writeScopes, other.writeScopes));
    }
    return tasks;
  }
  function taskActionOf(prev, next) {
    if (!prev) return "created";
    if (prev.status !== next.status) {
      if (prev.status === "pending" && next.status === "in_progress") return "claimed";
      if (next.status === "completed") return "completed";
      if (prev.status === "completed" && next.status === "pending") return "reopened";
      if (prev.status === "in_progress" && next.status === "pending") return "released";
      if (next.status === "deleted") return "deleted";
    }
    if (prev.ownerId !== next.ownerId) return next.ownerId ? "reassigned" : "released";
    return "updated";
  }
  function emptyStats() {
    return { running: 0, total: 0, tasksDone: 0, tasksTotal: 0, tokens: 0 };
  }
  function buildAtlasModel(list, rootId, statuses) {
    const byId = list && list.byId || {};
    const projections = list && list.projectionsBySession || {};
    const rootSnap = projections[rootId];
    const rootValues = { ...byId[rootId]?.projectionValues, ...rootSnap?.state === "ready" ? rootSnap.values : {} };
    const nodes = [];
    const nodeMap = /* @__PURE__ */ new Map();
    const lensMap = /* @__PURE__ */ new Map();
    const edges = [];
    const signals = [];
    const visited = /* @__PURE__ */ new Set();
    const visit = (id, parent, entry, depth) => {
      if (typeof id !== "string" || id === "" || visited.has(id)) return;
      visited.add(id);
      const isRoot = parent === null;
      const snap = projections[id];
      const state = snap ? snap.state : "missing";
      const values = { ...byId[id]?.projectionValues, ...snap?.state === "ready" ? snap.values : {} };
      const sess = byId[id] || {};
      const lens = values.collabLens?.v === 2 ? values.collabLens : null;
      const timing = values.subagentTiming && typeof values.subagentTiming === "object" ? values.subagentTiming : null;
      const identity = values.subagent && typeof values.subagent === "object" ? values.subagent : null;
      const entryMode = entry && typeof entry.mode === "string" ? entry.mode : null;
      const mode = isRoot ? "root" : entryMode || identity && identity.mode || "unknown";
      const segment = isRoot ? "lead" : entry && typeof entry.name === "string" && entry.name || id;
      const fullName = isRoot ? "lead" : parent.fullName === "lead" ? segment : `${parent.fullName}/${segment}`;
      const label = isRoot ? sess.displayTitle || sess.title || rootId : entry && typeof entry.label === "string" && entry.label || identity && typeof identity.label === "string" && identity.label || "";
      let status;
      let outcome = null;
      let outcomeAt = 0;
      let phase = null;
      let tool = null;
      let runningSince = null;
      if (mode === "external") {
        status = "external";
      } else if (lens !== null) {
        phase = typeof lens.phase === "string" ? lens.phase : "idle";
        outcome = typeof lens.outcome === "string" ? lens.outcome : null;
        outcomeAt = Number.isFinite(lens.outcomeAt) ? lens.outcomeAt : 0;
        runningSince = lens.runningSince === null || lens.runningSince === void 0 ? null : lens.runningSince;
        tool = lens.tool && typeof lens.tool === "object" ? { name: lens.tool.name, since: lens.tool.since } : null;
        if (phase !== "idle") status = "running";
        else if (outcome === null) status = "pending";
        else status = statusFromOutcome(outcome);
      } else {
        status = sess.running === true ? "running" : "unknown";
      }
      const running = statuses?.get(id)?.running ?? sess.running;
      if (mode !== "external") {
        if (running === true) {
          status = "running";
          runningSince = timing?.active?.since ?? runningSince;
          outcome = null;
        } else if (phase && phase !== "idle") {
          status = running === false ? "stopped" : "unknown";
          runningSince = tool = phase = null;
        } else if (!lens && timing?.lastTurnCompleted) status = "idle";
      }
      const usage = values.tokenUsage || null;
      const totalTokens = tokenTotal(usage);
      const parsedPreset = typeof values.agentPreset === "string" ? values.agentPreset : null;
      const node = {
        id,
        name: segment,
        fullName,
        parentId: isRoot ? null : parent.id,
        depth,
        mode,
        label,
        title: sess.displayTitle || sess.title || id,
        createdAt: isRoot ? 0 : entry && Number.isFinite(entry.createdAt) ? entry.createdAt : 0,
        status,
        phase,
        tool,
        runningSince,
        outcome,
        outcomeAt,
        settledOutcome: null,
        settled: null,
        turns: lens && Number.isFinite(lens.turns) ? lens.turns : 0,
        tools: lens && Number.isFinite(lens.tools) ? lens.tools : 0,
        lastAt: lens && Number.isFinite(lens.lastAt) ? lens.lastAt : 0,
        lastText: lens && typeof lens.lastText === "string" ? lens.lastText : null,
        lastTextAt: lens && Number.isFinite(lens.lastTextAt) ? lens.lastTextAt : 0,
        inbox: lens && Array.isArray(lens.inbox) ? lens.inbox : [],
        recent: lens && Array.isArray(lens.recent) ? lens.recent : [],
        taskLog: lens && Array.isArray(lens.taskLog) ? lens.taskLog : [],
        settledMs: timing && Number.isFinite(timing.settledMs) ? timing.settledMs + (!running && timing.active ? Math.max(0, timing.active.through - timing.active.since) : 0) : lens?.completedMs ?? 0,
        timing,
        tokenTotal: totalTokens,
        usage,
        lens,
        running,
        identity,
        inherited: lens?.inherited,
        preset: parsedPreset,
        projectionState: state,
        taskIds: [],
        childrenIds: []
      };
      nodes.push(node);
      nodeMap.set(id, node);
      if (lens !== null) lensMap.set(id, lens);
      if (!isRoot) {
        edges.push({ id: `lineage:${id}`, kind: "lineage", from: parent.id, to: id, mode, label });
        parent.childrenIds.push(id);
      }
      if (["external", "unknown"].includes(mode) || depth >= 64) return;
      const catalog = Array.isArray(values.subagentCatalog) ? values.subagentCatalog : [];
      for (const childEntry of catalog) {
        if (childEntry && typeof childEntry.id === "string") visit(childEntry.id, node, childEntry, depth + 1);
      }
    };
    if (typeof rootId === "string" && rootId !== "") visit(rootId, null, null, 0);
    for (const node of nodes) {
      if (node.id === rootId) continue;
      signals.push({
        id: `spawn:${node.id}`,
        at: node.createdAt || 0,
        kind: "spawn",
        actorId: node.parentId,
        targetId: node.id,
        preview: node.label || ""
      });
    }
    const settledMap = /* @__PURE__ */ new Map();
    for (const node of nodes) {
      const lens = lensMap.get(node.id);
      if (!lens) continue;
      for (const entry of node.inbox) {
        if (entry === null || typeof entry !== "object") continue;
        const sender = typeof entry.senderSessionId === "string" ? entry.senderSessionId : null;
        if (entry.kind === "agent-message") {
          const sig = {
            id: `msg:${node.id}:${entry.seq}:${entry.index ?? 0}`,
            at: Number.isFinite(entry.at) ? entry.at : 0,
            seq: entry.seq,
            ref: { sessionId: node.id, seq: entry.seq, index: entry.index, messageId: entry.messageId, sender, kind: entry.kind === "agent-message" ? "message" : "settled" },
            kind: "message",
            actorId: sender,
            targetId: node.id,
            preview: entry.preview || ""
          };
          signals.push(sig);
          if (sender && nodeMap.has(sender)) {
            edges.push({ id: `message:${sender}:${node.id}:${entry.seq}:${entry.index ?? 0}`, kind: "message", from: sender, to: node.id, at: sig.at, summary: sig.preview });
          }
        } else if (entry.kind === "subagent-settled") {
          const sig = {
            id: `settled:${node.id}:${entry.seq}:${entry.index ?? 0}`,
            at: Number.isFinite(entry.at) ? entry.at : 0,
            seq: entry.seq,
            ref: { sessionId: node.id, seq: entry.seq, index: entry.index, messageId: entry.messageId, sender, kind: entry.kind === "agent-message" ? "message" : "settled" },
            kind: "settled",
            actorId: sender,
            targetId: node.id,
            preview: entry.preview || "",
            summary: entry.summary || "",
            stopReason: entry.stopReason || null
          };
          signals.push(sig);
          if (sender && nodeMap.has(sender)) {
            edges.push({ id: `settled:${sender}:${node.id}:${entry.seq}:${entry.index ?? 0}`, kind: "settled", from: sender, to: node.id, at: sig.at, summary: sig.summary || sig.preview, stopReason: sig.stopReason });
            const prev = settledMap.get(sender);
            if (!prev || sig.at >= prev.at) settledMap.set(sender, sig);
          }
        }
      }
      for (const recent of node.recent) {
        if (recent === null || typeof recent !== "object" || !Number.isFinite(recent.at)) continue;
        if (recent.kind === "tool-start") {
          signals.push({
            id: `tool-start:${node.id}:${recent.seq}:${recent.call ?? 0}`,
            at: recent.at,
            seq: recent.seq,
            kind: "tool-start",
            actorId: node.id,
            tool: recent.label || "tool"
          });
        } else if (recent.kind === "tool") {
          signals.push({
            id: `tool:${node.id}:${recent.seq}:${recent.call ?? 0}`,
            at: recent.at,
            seq: recent.seq,
            kind: "tool",
            actorId: node.id,
            tool: recent.label || "tool",
            ms: Number.isFinite(recent.ms) ? recent.ms : null,
            ok: recent.ok !== false,
            aborted: recent.aborted === true,
            call: recent.call
          });
        } else if (recent.kind === "turn-start") {
          signals.push({ id: `turn-start:${node.id}:${recent.seq}:${recent.call ?? 0}`, at: recent.at, seq: recent.seq, kind: "turn-start", actorId: node.id, preview: recent.label || "" });
        } else if (recent.kind === "turn-end") {
          signals.push({ id: `turn-end:${node.id}:${recent.seq}:${recent.call ?? 0}`, at: recent.at, seq: recent.seq, kind: "turn-end", actorId: node.id, outcome: recent.outcome || "completed", ok: recent.ok !== false });
        }
      }
      const previousTasks = /* @__PURE__ */ new Map();
      for (const task of node.taskLog) {
        if (!task || typeof task.id !== "string") continue;
        const previous = previousTasks.get(task.id) || null;
        const action = taskActionOf(previous, task);
        previousTasks.set(task.id, task);
        signals.push({
          id: `task:${node.id}:${task.seq}:${task.id}`,
          at: Number.isFinite(task.at) ? task.at : 0,
          seq: task.seq,
          kind: "task",
          actorId: task.ownerId || previous && previous.ownerId || null,
          ownerId: task.ownerId || null,
          ownerName: task.ownerName || null,
          targetId: task.id,
          taskId: task.id,
          taskAction: action,
          task,
          preview: task.subject || task.id
        });
      }
    }
    for (const node of nodes) {
      const settled = settledMap.get(node.id);
      if (!settled) continue;
      node.settled = { stopReason: settled.stopReason, summary: settled.summary || settled.preview, at: settled.at };
      if (node.mode === "external") {
        node.outcome = settled.stopReason || node.outcome;
        node.settledOutcome = settled.stopReason || null;
        node.outcomeAt = Math.max(node.outcomeAt, settled.at);
      } else if (node.status !== "running" && settled.at >= node.outcomeAt) {
        if (settled.stopReason !== null) {
          node.outcome = settled.stopReason;
          node.settledOutcome = settled.stopReason;
          node.outcomeAt = settled.at;
          node.status = statusFromStopReason(settled.stopReason, node.mode);
        }
      }
    }
    const rawTeam = rootValues.agentTeam && typeof rootValues.agentTeam === "object" ? rootValues.agentTeam : null;
    const tasks = annotateOverlaps((rawTeam && Array.isArray(rawTeam.tasks) ? rawTeam.tasks : []).map(normalizeTask).filter((task) => task !== null));
    const taskMap = new Map(tasks.map((task) => [task.id, task]));
    for (const task of tasks) {
      if (task.ownerId && nodeMap.has(task.ownerId)) {
        edges.push({ id: `ownership:${task.ownerId}:${task.id}`, kind: "ownership", from: task.ownerId, to: task.id });
        if (task.status !== "completed" && !nodeMap.get(task.ownerId).taskIds.includes(task.id)) nodeMap.get(task.ownerId).taskIds.push(task.id);
      }
      for (const dep of task.blockedBy) {
        if (taskMap.has(dep)) edges.push({ id: `dependency:${dep}:${task.id}`, kind: "dependency", from: dep, to: task.id });
      }
    }
    signals.sort(compareSignals);
    const stats = computeStats(nodes, tasks);
    return {
      rootId,
      rootState: rootSnap ? rootSnap.state : "missing",
      nodes,
      nodeMap,
      edges,
      tasks,
      taskMap,
      signals,
      team: {
        enabled: rawTeam ? rawTeam.enabled === true : false,
        failure: rawTeam && typeof rawTeam.failure === "string" ? rawTeam.failure : null
      },
      stats
    };
  }
  function compareSignals(a, b) {
    const at = (a.at || 0) - (b.at || 0);
    if (at !== 0) return at;
    const seq = (a.seq || 0) - (b.seq || 0);
    if (seq !== 0) return seq;
    const ai = String(a.id || "");
    const bi = String(b.id || "");
    return ai < bi ? -1 : ai > bi ? 1 : 0;
  }
  function computeStats(nodes, tasks) {
    let running = 0;
    let tokens = 0;
    for (const node of nodes) {
      if (node.status === "running") running += 1;
      tokens += Number.isFinite(node.tokenTotal) ? node.tokenTotal : 0;
    }
    let tasksDone = 0;
    for (const task of tasks) if (task.status === "completed") tasksDone += 1;
    return { running, total: nodes.length, tasksDone, tasksTotal: tasks.length, tokens };
  }
  function deriveReplay(model, cutAt) {
    const t = Number.isFinite(cutAt) ? cutAt : 0;
    const byId = /* @__PURE__ */ new Map();
    for (const node of model.nodes) {
      const visible = node.id === model.rootId || node.createdAt <= t;
      if (!visible) continue;
      const copy = {
        ...node,
        lens: null,
        tokenTotal: null,
        timing: null,
        usage: null,
        settledMs: 0,
        lastText: null,
        lastAt: 0,
        tools: 0,
        turns: 0,
        recent: [],
        taskLog: [],
        inbox: [],
        lastTextAt: 0,
        running: null,
        childrenIds: [],
        status: node.mode === "external" ? "external" : "unknown",
        phase: null,
        tool: null,
        runningSince: null,
        outcome: null,
        outcomeAt: 0,
        settledOutcome: null,
        settled: null,
        taskIds: []
      };
      byId.set(node.id, copy);
    }
    const tools = /* @__PURE__ */ new Map();
    const tasks = /* @__PURE__ */ new Map();
    const signals = [];
    for (const sig of model.signals) {
      if (sig.at > t) continue;
      signals.push(sig);
      const actor = sig.actorId ? byId.get(sig.actorId) : void 0;
      if (sig.kind === "turn-start") {
        if (actor) {
          actor.status = actor.mode === "external" ? "external" : "running";
          actor.phase = "model";
          actor.tool = null;
          actor.runningSince = sig.at;
          actor.turns++;
          tools.set(actor.id, /* @__PURE__ */ new Map());
          actor.outcome = null;
        }
      } else if (sig.kind === "tool-start") {
        if (actor && actor.status === "running") {
          actor.phase = "tool";
          actor.tool = { name: sig.tool || "tool", since: sig.at };
          actor.tools++;
          tools.get(actor.id)?.set(sig.seq, actor.tool);
        }
      } else if (sig.kind === "tool") {
        if (actor && actor.status === "running") {
          const calls = tools.get(actor.id);
          calls?.delete(sig.call);
          actor.tool = calls ? [...calls.values()].at(-1) ?? null : null;
          actor.phase = actor.tool ? "tool" : "model";
        }
      } else if (sig.kind === "turn-end") {
        if (actor) {
          actor.phase = "idle";
          actor.tool = null;
          if (actor.runningSince !== null) actor.settledMs += Math.max(0, sig.at - actor.runningSince);
          actor.runningSince = null;
          actor.outcome = sig.outcome || "completed";
          actor.outcomeAt = sig.at;
          actor.status = actor.mode === "external" ? "external" : statusFromOutcome(actor.outcome);
        }
      } else if (sig.kind === "settled") {
        if (actor && actor.status !== "running") {
          actor.settled = { stopReason: sig.stopReason, summary: sig.summary || sig.preview || "", at: sig.at };
          actor.settledOutcome = sig.stopReason || null;
          if (actor.mode !== "external" && sig.stopReason) {
            actor.outcome = sig.stopReason;
            actor.outcomeAt = sig.at;
            actor.status = statusFromStopReason(sig.stopReason, actor.mode);
          } else if (sig.stopReason) {
            actor.outcome = sig.stopReason;
            actor.outcomeAt = sig.at;
          }
        }
      } else if (sig.kind === "task" && sig.task) {
        tasks.set(sig.task.id, { ...sig.task, blockedBy: [...sig.task.blockedBy || []], writeScopes: [...sig.task.writeScopes || []] });
      }
    }
    const taskList = [];
    for (const task of tasks.values()) {
      if (task.status === "deleted") continue;
      const ready = task.status === "pending" && task.blockedBy.every((dep) => tasks.get(dep) && tasks.get(dep).status === "completed");
      taskList.push({
        id: task.id,
        revision: task.revision,
        subject: task.subject,
        description: task.description,
        status: task.status,
        ownerId: task.ownerId,
        ownerName: task.ownerName,
        blockedBy: task.blockedBy,
        writeScopes: task.writeScopes,
        ready,
        writeScopeWarnings: [],
        overlap: false
      });
    }
    annotateOverlaps(taskList);
    const taskMap = new Map(taskList.map((task) => [task.id, task]));
    const nodes = [...byId.values()];
    for (const task of taskList) {
      if (task.ownerId && byId.has(task.ownerId) && task.status !== "completed") byId.get(task.ownerId).taskIds.push(task.id);
    }
    const edges = [];
    for (const edge of model.edges) {
      if (edge.kind === "lineage") {
        if (byId.has(edge.from) && byId.has(edge.to)) edges.push(edge);
      } else if (edge.kind === "message" || edge.kind === "settled") {
        if (edge.at <= t && byId.has(edge.from) && byId.has(edge.to)) edges.push(edge);
      }
    }
    for (const task of taskList) {
      if (task.ownerId && byId.has(task.ownerId)) edges.push({ id: `ownership:${task.ownerId}:${task.id}`, kind: "ownership", from: task.ownerId, to: task.id });
      for (const dep of task.blockedBy) if (taskMap.has(dep)) edges.push({ id: `dependency:${dep}:${task.id}`, kind: "dependency", from: dep, to: task.id });
    }
    return { nodes, nodeMap: byId, tasks: taskList, taskMap, edges, signals, stats: computeStats(nodes, taskList) };
  }
  function layoutTree(nodes) {
    const positions = {};
    const byId = new Map(nodes.map((node) => [node.id, node]));
    const children = /* @__PURE__ */ new Map();
    for (const node of nodes) {
      const key = node.parentId && byId.has(node.parentId) ? node.parentId : null;
      if (!children.has(key)) children.set(key, []);
      children.get(key).push(node.id);
    }
    const roots = children.get(null) || [];
    let nextLeaf = 0;
    let maxDepth = 0;
    const place = (id, depth) => {
      if (depth > maxDepth) maxDepth = depth;
      const kids = children.get(id) || [];
      let xIndex;
      if (kids.length === 0) {
        xIndex = nextLeaf;
        nextLeaf += 1;
      } else {
        const xs = kids.map((kid) => place(kid, depth + 1));
        xIndex = (Math.min(...xs) + Math.max(...xs)) / 2;
      }
      positions[id] = {
        x: PAD_X + xIndex * (NODE_W + GAP_X),
        y: PAD_Y + depth * (NODE_H + GAP_Y),
        depth,
        xIndex
      };
      return xIndex;
    };
    for (const root of roots) place(root, 0);
    const cols = Math.max(1, nextLeaf);
    return {
      positions,
      width: Math.max(280, PAD_X * 2 + cols * NODE_W + (cols - 1) * GAP_X),
      height: Math.max(180, PAD_Y * 2 + (maxDepth + 1) * NODE_H + maxDepth * GAP_Y + 12)
    };
  }
  function lineagePath(from, to) {
    if (!from || !to) return "";
    const x1 = from.x + NODE_W / 2;
    const y1 = from.y + NODE_H;
    const x2 = to.x + NODE_W / 2;
    const y2 = to.y;
    const dy = Math.max(20, y2 - y1);
    return `M ${x1} ${y1} C ${x1} ${y1 + dy * 0.48}, ${x2} ${y2 - dy * 0.48}, ${x2} ${y2}`;
  }
  function messagePath(from, to) {
    if (!from || !to) return "";
    const ax = from.x + NODE_W / 2;
    const ay = from.y + NODE_H / 2;
    const bx = to.x + NODE_W / 2;
    const by = to.y + NODE_H / 2;
    const dx = bx - ax;
    const dy = by - ay;
    const length = Math.hypot(dx, dy) || 1;
    const bow = Math.min(64, Math.max(24, length * 0.16)) * (ax <= bx ? 1 : -1);
    const mx = (ax + bx) / 2 + -dy / length * bow;
    const my = (ay + by) / 2 + dx / length * bow;
    return `M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`;
  }
  function actorName(id, map, tr) {
    if (!id) return tr("unknownActor");
    const node = map.get(id);
    return node ? node.fullName : id;
  }
  function outcomeLabel(outcome, tr) {
    return tr(`outcome.${outcome || "unknown"}`);
  }
  function describeSignal(sig, map, tr) {
    const actor = actorName(sig.actorId, map, tr);
    const target = actorName(sig.targetId, map, tr);
    switch (sig.kind) {
      case "spawn":
        return tr("sig.spawn", { actor, target });
      case "message":
        return sig.preview ? tr("sig.message", { actor, target, preview: sig.preview }) : tr("sig.messageEmpty", { actor, target });
      case "settled":
        return tr("sig.settled", { actor, target, reason: outcomeLabel(sig.stopReason, tr), preview: sig.summary || sig.preview || "" });
      case "task": {
        const owner = sig.ownerName || (sig.ownerId ? actorName(sig.ownerId, map, tr) : tr(sig.taskAction === "created" ? "sig.teamActor" : "sig.notOwner"));
        return tr("sig.task", { actor: owner, action: tr(`taskact.${sig.taskAction || "updated"}`), taskId: formatTaskId(sig.taskId), subject: sig.preview || "" });
      }
      case "tool": {
        const ms = Number.isFinite(sig.ms) ? ` · ${formatDuration(sig.ms)}` : "";
        const bad = sig.aborted ? tr("tool.aborted") : sig.ok === false ? tr("tool.error") : "";
        return tr("sig.tool", { actor, tool: sig.tool || "tool", ms, bad });
      }
      case "turn-start":
        return tr("sig.turnStart", { actor, label: sig.preview || "" });
      case "turn-end":
        return tr("sig.turnEnd", { actor, reason: outcomeLabel(sig.outcome, tr) });
      default:
        return sig.preview || sig.kind;
    }
  }
  function signalCategory(sig) {
    if (sig.kind === "message") return "message";
    if (sig.kind === "settled") return "settled";
    if (sig.kind === "task") return "task";
    if (sig.kind === "spawn") return "spawn";
    return "activity";
  }
  function signalIcon(sig) {
    switch (signalCategory(sig)) {
      case "message":
        return "✉";
      case "settled":
        return "⚑";
      case "task":
        return "☑";
      case "spawn":
        return "＋";
      default:
        return sig.kind === "turn-end" && sig.outcome && sig.outcome !== "completed" ? "!" : "·";
    }
  }
  const AVATAR_ROLES = ["lead", "explorer", "reviewer", "builder", "checker", "designer", "writer", "external", "generic"];
  const COMMON = {
    K: "#0e1220",
    W: "#ffffff",
    R: "#fb7185",
    G: "#fcd34d",
    g: "#d97706",
    M: "#94a3b8",
    m: "#475569",
    S: "#0b1220",
    O: "#fb923c"
  };
  const ROLE_STYLE = {
    lead: { P: "#8b5cf6", p: "#c4b5fd", D: "#4c1d95", A: "#fbbf24", a: "#fef08a", G: "#fcd34d", g: "#b45309" },
    explorer: { P: "#10b981", p: "#6ee7b7", D: "#065f46", A: "#f59e0b", a: "#fde68a", G: "#fcd34d", g: "#b45309", C: "#67e8f9" },
    reviewer: { P: "#0ea5e9", p: "#7dd3fc", D: "#075985", A: "#38bdf8", a: "#e0f2fe", C: "#bae6fd" },
    builder: { P: "#f59e0b", p: "#fde68a", D: "#92400e", A: "#38bdf8", a: "#e0f2fe", M: "#cbd5e1", m: "#64748b" },
    checker: { P: "#14b8a6", p: "#5eead4", D: "#115e59", A: "#fde047", a: "#fef9c3" },
    designer: { P: "#ec4899", p: "#f9a8d4", D: "#831843", A: "#a855f7", a: "#e9d5ff", G: "#fbbf24", C: "#22d3ee", L: "#a3e635", O: "#fb923c", R: "#fb7185", W: "#ffffff" },
    writer: { P: "#a855f7", p: "#d8b4fe", D: "#581c87", A: "#fbbf24", a: "#fef3c7", G: "#fcd34d", g: "#b45309", R: "#fb7185", O: "#fdba74" },
    external: { P: "#22d3ee", p: "#a5f3fc", D: "#0e7490", A: "#fb7185", a: "#fecdd3", G: "#fbbf24", g: "#f97316", O: "#fb923c", M: "#94a3b8", m: "#475569", W: "#ffffff", S: "#0b1220", R: "#fb7185" },
    generic: { P: "#6366f1", p: "#c7d2fe", D: "#312e81", A: "#fbbf24", a: "#fde68a", G: "#fcd34d", g: "#d97706", M: "#cbd5e1", m: "#64748b" }
  };
  const GENERIC_HUES = [
    { P: "#6366f1", p: "#c7d2fe", D: "#3730a3" },
    { P: "#0ea5e9", p: "#bae6fd", D: "#075985" },
    { P: "#14b8a6", p: "#99f6e4", D: "#115e59" },
    { P: "#f59e0b", p: "#fde68a", D: "#92400e" },
    { P: "#f43f5e", p: "#fecdd3", D: "#9f1239" }
  ];
  function hashString(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }
  function avatarRoleFor(node) {
    if (!node || typeof node !== "object") return "generic";
    if (node.role === "lead") return "lead";
    if (node.mode === "external") return "external";
    const leaf = node.segment || String(node.name || "").split("/").pop() || "";
    const hay = `${leaf} ${node.label || ""} ${node.sessionTitle || ""}`.toLowerCase();
    const rules = [
      ["designer", /design|visual|style|\bui\b|\bux\b|art\b|视觉|设计|美术|样式|配色|动效/],
      ["explorer", /explor|research|search|investigat|survey|调研|探索|搜索|检索|梳理|资料|收集/],
      ["reviewer", /review|audit|critique|inspect|审阅|审查|评审|复核|点评|校对/],
      ["checker", /check|verif|\btest|qa\b|validat|核对|校验|检查|测试|验收|质检/],
      ["builder", /build|implement|develop|coder|engineer|program|frontend|backend|开发|实现|构建|编写|修复|编码/],
      ["writer", /docs?\b|readme|write|content|copy|文档|写作|说明|记录|整理/]
    ];
    for (const [key, pattern] of rules) if (pattern.test(hay)) return key;
    return "generic";
  }
  function avatarPalette(roleKey, seed = "") {
    const hash = hashString(`${roleKey}:${seed}`);
    const style = roleKey === "generic" ? { ...ROLE_STYLE.generic, ...GENERIC_HUES[hash % GENERIC_HUES.length] } : { ...ROLE_STYLE[roleKey] || ROLE_STYLE.generic };
    const palette = { ...COMMON, ...style, K: COMMON.K };
    return { palette, primary: palette.P, accent: palette.A };
  }
  function makeGrid() {
    return Array.from({ length: 16 }, () => Array(16).fill(null));
  }
  function put(g, x, y, c) {
    if (x >= 0 && x < 16 && y >= 0 && y < 16) g[y][x] = c;
  }
  function rect(g, x, y, w, h2, c) {
    for (let yy = y; yy < y + h2; yy += 1) for (let xx = x; xx < x + w; xx += 1) put(g, xx, yy, c);
  }
  function drawAscii(g, rows, p) {
    rows.forEach((row, y) => {
      for (let x = 0; x < Math.min(16, row.length); x += 1) {
        const ch = row[x];
        if (ch === "." || ch === " ") continue;
        const color = p[ch] || COMMON[ch];
        if (color) put(g, x, y, color);
      }
    });
  }
  function roundRect(g, x, y, w, h2, c, cut = 1) {
    for (let yy = 0; yy < h2; yy += 1) {
      for (let xx = 0; xx < w; xx += 1) {
        const edgeX = Math.min(xx, w - 1 - xx);
        const edgeY = Math.min(yy, h2 - 1 - yy);
        if (edgeX + edgeY < cut) continue;
        put(g, x + xx, y + yy, c);
      }
    }
  }
  function drawLead(g, p) {
    drawAscii(g, [
      "................",
      "................",
      "................",
      "..G....GG....G..",
      "..G...GGGG...G..",
      "..GG..GGGG..GG..",
      "..GGGGGGGGGGGG..",
      "..GGgGaaGGgGG...".slice(0, 16),
      "..GGGGGGGGGGGG..",
      "..gggggggggggg..",
      "..GGGGGGGGGGGG..",
      "...gggggggggg...",
      "....GGGGGGGG....",
      "................",
      "................",
      "................"
    ], p);
    put(g, 5, 7, p.A);
    put(g, 7, 7, p.a);
    put(g, 8, 7, p.a);
    put(g, 10, 7, p.A);
    put(g, 1, 4, p.a);
    put(g, 14, 5, p.a);
  }
  function drawExplorer(g, p) {
    drawAscii(g, [
      "................",
      ".....pppp.......",
      "...ppPPPPpp.....",
      "..pPP....PPp....",
      "..pP..W...Pp....",
      "..pP.W....Pp....",
      "..pP......Pp....",
      "..pPP....PPp....",
      "...ppPPPPpp.....",
      ".....ppppAAA....",
      "........pAAAA...",
      ".........pAAA...",
      "..........pAAA..",
      "...........pAA..",
      "............pp..",
      "................"
    ], p);
    put(g, 9, 9, p.A);
    put(g, 10, 9, p.A);
    put(g, 11, 9, p.A);
    put(g, 10, 10, p.A);
    put(g, 11, 10, p.A);
    put(g, 12, 10, p.A);
    put(g, 11, 11, p.A);
    put(g, 12, 11, p.A);
    put(g, 13, 11, p.A);
    put(g, 12, 12, p.A);
    put(g, 13, 12, p.A);
    put(g, 13, 13, p.A);
    put(g, 14, 13, p.A);
    put(g, 6, 5, p.W);
    put(g, 5, 6, p.W);
    put(g, 7, 4, p.C);
  }
  function drawReviewer(g, p) {
    for (const [x0, glintX] of [[1, 2], [9, 10]]) {
      roundRect(g, x0, 3, 6, 6, p.P, 1);
      rect(g, x0 + 1, 4, 4, 4, p.p);
      put(g, x0, 3, null);
      put(g, x0 + 5, 3, p.D);
      put(g, x0, 8, p.D);
      put(g, x0 + 5, 8, null);
      put(g, x0 + 1, 3, p.P);
      put(g, x0 + 4, 3, p.P);
      put(g, x0 + 1, 8, p.P);
      put(g, x0 + 4, 8, p.P);
      put(g, glintX, 4, p.W);
      put(g, glintX + 1, 5, p.W);
      put(g, glintX + 2, 6, p.C);
    }
    rect(g, 7, 4, 2, 1, p.P);
    rect(g, 7, 5, 2, 1, p.A);
    put(g, 7, 4, p.p);
    put(g, 8, 4, p.p);
    put(g, 0, 4, p.P);
    put(g, 15, 4, p.P);
  }
  function drawBuilder(g, p) {
    drawAscii(g, [
      "................",
      "....PPP..PPP....",
      "...PPPP..PPPP...",
      "...PPPP..PPPP...",
      "...PPP....PPP...",
      "...PPPPPPPPPP...",
      "....pPPPPPPp....",
      ".....pPPPPp.....",
      "......pPPp......",
      "......pWPp......",
      "......pPPp......",
      "......pPPp......",
      "......pPPp......",
      "......pPPp......",
      ".......pp.......",
      "................"
    ], p);
  }
  function drawChecker(g, p) {
    drawAscii(g, [
      "................",
      "..pPPPPPPPPPPp..",
      "..pPPPPPPPPPPp..",
      "..pPPPPPPPPPPp..",
      "..pPPPPPPPPPPp..",
      "..pPPPPPPPPPPp..",
      "..pPPPPPPPPPPp..",
      "...pPPPPPPPPp...",
      "...pPPPPPPPPp...",
      "....pPPPPPPp....",
      ".....pPPPPp.....",
      "......pPPp......",
      ".......pp.......",
      "................",
      "................",
      "................"
    ], p);
    for (const [x, y] of [
      [4, 6],
      [4, 7],
      [5, 7],
      [5, 8],
      [6, 8],
      [6, 9],
      [7, 9],
      [7, 10],
      [8, 10],
      [8, 9],
      [9, 9],
      [9, 8],
      [10, 8],
      [10, 7],
      [11, 7],
      [11, 6],
      [12, 6],
      [12, 5],
      [13, 5]
    ]) put(g, x, y, p.a);
    for (const [x, y] of [[8, 10], [8, 11], [9, 9]]) put(g, x, y, p.A);
  }
  function drawDesigner(g, p) {
    for (let y = 1; y <= 14; y += 1) {
      for (let x = 1; x <= 14; x += 1) {
        const dx = (x - 7.5) / 6.1;
        const dy = (y - 7.6) / 5.6;
        const d = dx * dx + dy * dy;
        if (d > 1) continue;
        let c = p.P;
        if (d > 0.76 && x + y < 15) c = p.p;
        else if (d > 0.78 && x > 9 && y > 9) c = p.D;
        put(g, x, y, c);
      }
    }
    const blobs = [
      [p.G, [[4, 4], [5, 4], [4, 5], [5, 5]]],
      [p.C, [[8, 3], [9, 3], [8, 4], [9, 4]]],
      [p.W, [[11, 5], [12, 5], [11, 6]]],
      [p.A, [[10, 7], [11, 7], [10, 8]]],
      [p.L, [[5, 8], [6, 8], [5, 9], [6, 9]]],
      [p.O, [[4, 11], [5, 11], [4, 12]]]
    ];
    for (const [color, cells] of blobs) for (const [x, y] of cells) put(g, x, y, color);
    put(g, 6, 2, p.W);
    put(g, 4, 3, p.W);
    for (const [x, y] of [[9, 9], [10, 9], [11, 9], [9, 10], [10, 10], [11, 10], [10, 11]]) put(g, x, y, null);
    put(g, 10, 12, p.D);
    put(g, 11, 11, p.D);
  }
  function drawWriter(g, p) {
    rect(g, 6, 1, 4, 1, p.R);
    rect(g, 5, 2, 6, 1, p.R);
    put(g, 6, 1, p.p);
    rect(g, 5, 3, 6, 1, p.M);
    put(g, 5, 3, p.m);
    put(g, 10, 3, p.m);
    for (let y = 4; y <= 11; y += 1) {
      put(g, 5, y, p.P);
      put(g, 6, y, p.p);
      put(g, 7, y, p.P);
      put(g, 8, y, p.P);
      put(g, 9, y, p.P);
      put(g, 10, y, p.D);
    }
    rect(g, 6, 12, 4, 1, p.a);
    put(g, 9, 12, p.g || p.D);
    rect(g, 6, 13, 4, 1, p.O);
    put(g, 9, 13, p.g || p.D);
    put(g, 6, 13, p.a);
    put(g, 7, 14, p.m);
    put(g, 8, 14, p.m);
    put(g, 7, 15, p.K);
    put(g, 8, 15, p.D);
  }
  function drawExternal(g, p) {
    rect(g, 7, 1, 2, 1, p.A);
    rect(g, 6, 2, 4, 1, p.A);
    rect(g, 6, 3, 4, 1, p.P);
    for (let y = 4; y <= 10; y += 1) {
      put(g, 5, y, p.p);
      put(g, 6, y, p.P);
      put(g, 7, y, p.P);
      put(g, 8, y, p.P);
      put(g, 9, y, p.P);
      put(g, 10, y, p.D);
    }
    rect(g, 7, 5, 2, 2, p.W);
    put(g, 7, 7, p.C);
    put(g, 8, 7, p.D);
    rect(g, 4, 7, 1, 3, p.A);
    rect(g, 11, 7, 1, 3, p.A);
    rect(g, 3, 8, 2, 2, p.A);
    rect(g, 11, 8, 2, 2, p.A);
    put(g, 3, 8, p.R);
    put(g, 12, 8, p.R);
    put(g, 4, 10, p.D);
    put(g, 11, 10, p.D);
    rect(g, 6, 11, 4, 1, p.D);
    put(g, 6, 11, p.P);
    rect(g, 6, 12, 4, 1, p.M);
    put(g, 6, 12, p.m);
    put(g, 9, 12, p.m);
    put(g, 6, 13, p.O);
    put(g, 7, 13, p.G);
    put(g, 8, 13, p.G);
    put(g, 9, 13, p.O);
    put(g, 7, 14, p.g);
    put(g, 8, 14, p.g);
    put(g, 7, 15, p.O);
    put(g, 8, 15, p.O);
  }
  function drawGeneric(g, p) {
    for (const x of [4, 7, 10]) {
      rect(g, x, 1, 2, 2, p.M);
      put(g, x, 1, p.m);
      rect(g, x, 13, 2, 2, p.M);
      put(g, x + 1, 14, p.m);
    }
    for (const y of [4, 7, 10]) {
      rect(g, 1, y, 2, 2, p.M);
      put(g, 1, y, p.m);
      rect(g, 13, y, 2, 2, p.M);
      put(g, 14, y + 1, p.m);
    }
    roundRect(g, 3, 3, 10, 10, p.P, 2);
    roundRect(g, 4, 4, 8, 8, p.D, 1);
    rect(g, 5, 5, 6, 6, p.P);
    rect(g, 6, 6, 4, 4, p.D);
    rect(g, 7, 7, 2, 2, p.A);
    put(g, 7, 7, p.a);
    put(g, 8, 8, p.p);
    put(g, 4, 4, p.p);
    put(g, 11, 4, p.p);
    put(g, 4, 11, p.D);
    put(g, 11, 11, p.D);
    put(g, 6, 6, p.A);
    put(g, 9, 6, p.A);
    put(g, 6, 9, p.A);
    put(g, 9, 9, p.A);
  }
  function drawIcon(g, roleKey, p) {
    switch (roleKey) {
      case "lead":
        drawLead(g, p);
        break;
      case "explorer":
        drawExplorer(g, p);
        break;
      case "reviewer":
        drawReviewer(g, p);
        break;
      case "builder":
        drawBuilder(g, p);
        break;
      case "checker":
        drawChecker(g, p);
        break;
      case "designer":
        drawDesigner(g, p);
        break;
      case "writer":
        drawWriter(g, p);
        break;
      case "external":
        drawExternal(g, p);
        break;
      default:
        drawGeneric(g, p);
        break;
    }
  }
  function outline(g, ink) {
    const marks = [];
    for (let y = 0; y < 16; y += 1) {
      for (let x = 0; x < 16; x += 1) {
        if (g[y][x] !== null) continue;
        const near = x > 0 && g[y][x - 1] !== null || x < 15 && g[y][x + 1] !== null || y > 0 && g[y - 1][x] !== null || y < 15 && g[y + 1][x] !== null;
        if (near) marks.push([x, y]);
      }
    }
    for (const [x, y] of marks) g[y][x] = ink;
  }
  function makeAvatar(roleKey, seed = "") {
    const key = AVATAR_ROLES.includes(roleKey) ? roleKey : "generic";
    const { palette: p, primary, accent } = avatarPalette(key, seed);
    const g = makeGrid();
    if (key === "generic" && p.K) {
      p.K = COMMON.K;
    }
    drawIcon(g, key, p);
    outline(g, COMMON.K);
    const rects = [];
    for (let y = 0; y < 16; y += 1) {
      let x = 0;
      while (x < 16) {
        const c = g[y][x];
        if (c === null || typeof c !== "string") {
          x += 1;
          continue;
        }
        let end = x + 1;
        while (end < 16 && g[y][end] === c) end += 1;
        rects.push({ x, y, w: end - x, h: 1, fill: c });
        x = end;
      }
    }
    return { roleKey: key, primary, accent, rects, grid: g };
  }
  function pixelAvatarForNode(node) {
    const roleKey = avatarRoleFor(node);
    return makeAvatar(roleKey, `${node?.id || node?.name || ""}`);
  }
  function useReducedMotion() {
    const [reduced, setReduced] = useState(() => {
      try {
        return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch (_error) {
        return false;
      }
    });
    useEffect(() => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") return void 0;
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      const update = () => setReduced(media.matches === true);
      update();
      if (typeof media.addEventListener === "function") {
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
      }
      return void 0;
    }, []);
    return reduced;
  }
  function useTicker(active) {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
      if (!active) return void 0;
      setNow(Date.now());
      const timer = setInterval(() => setNow(Date.now()), TICK_MS);
      return () => clearInterval(timer);
    }, [active]);
    return now;
  }
  function EmptyState({ loading, failed, tr }) {
    return h(
      "div",
      { className: "dsh-atlas-empty", role: "status" },
      h("div", { className: "dsh-atlas-empty-title" }, tr(loading ? "empty.loading" : failed ? "empty.error" : "empty.title")),
      !loading && !failed ? h("div", { className: "dsh-atlas-empty-body" }, tr("empty.body")) : null
    );
  }
  function GraphStage({ nodes, edges, signals, selectedNodeId, onSelectNode, tr, mode, now, reducedMotion, rootId, tasks, onThread }) {
    const topoKey = nodes.map((node) => `${node.id}:${node.parentId}`).join("|");
    const layout = useMemo(() => layoutTree(nodes), [topoKey]);
    const map = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
    const edgeClock = now;
    const threads = /* @__PURE__ */ new Map();
    for (const e of edges) if (e.kind === "message" || e.kind === "settled") {
      const key = JSON.stringify([e.kind, e.from, e.to]);
      const prev = threads.get(key);
      if (!prev || prev.at <= e.at) threads.set(key, e);
    }
    const visibleFlow = [...edges.filter((e) => e.kind === "lineage"), ...threads.values()].filter((edge) => {
      if (edge.kind === "lineage") return layout.positions[edge.from] && layout.positions[edge.to];
      if (edge.kind === "message" || edge.kind === "settled") {
        return layout.positions[edge.from] && layout.positions[edge.to] && edge.at <= edgeClock;
      }
      return false;
    });
    const comets = !reducedMotion && mode === "live" ? signals.filter((sig) => (sig.kind === "message" || sig.kind === "settled") && sig.at <= now && now - sig.at <= COMET_MS && layout.positions[sig.actorId] && layout.positions[sig.targetId]) : [];
    const hasSelection = selectedNodeId !== null && map.has(selectedNodeId);
    return h(
      "div",
      { className: "dsh-atlas-stage", "data-atlas-stage": "graph" },
      h(
        "div",
        {
          className: "dsh-atlas-canvas",
          style: { width: `${layout.width}px`, height: `${layout.height}px` },
          onClick: (event) => {
            if (event.target === event.currentTarget) onSelectNode(null);
          }
        },
        h(
          "svg",
          {
            className: "dsh-atlas-svg",
            width: layout.width,
            height: layout.height,
            viewBox: `0 0 ${layout.width} ${layout.height}`,
            "aria-hidden": onThread ? void 0 : "true",
            focusable: "false"
          },
          visibleFlow.map((edge) => {
            const from = layout.positions[edge.from];
            const to = layout.positions[edge.to];
            if (edge.kind === "lineage") {
              const active2 = hasSelection && (edge.from === selectedNodeId || edge.to === selectedNodeId);
              return h("path", { key: edge.id, d: lineagePath(from, to), className: `dsh-atlas-edge dsh-atlas-edge-lineage${active2 ? " is-active" : ""}` });
            }
            const d = messagePath(from, to);
            const active = hasSelection && (edge.from === selectedNodeId || edge.to === selectedNodeId);
            const age = Math.max(0, edgeClock - edge.at);
            const opacity = active ? 1 : Math.max(0.34, 1 - age / MESSAGE_EDGE_MS);
            const selectPair = () => onThread?.(edge);
            const title = actorName(edge.from, map, tr) + " → " + actorName(edge.to, map, tr) + " · " + tr("kind." + edge.kind);
            return h("path", {
              key: edge.id,
              d,
              className: `dsh-atlas-edge dsh-atlas-edge-${edge.kind}${active ? " is-active" : ""}`,
              style: { opacity, pointerEvents: "stroke", cursor: "pointer" },
              "data-edge-kind": edge.kind,
              role: onThread ? "button" : void 0,
              tabIndex: onThread ? 0 : void 0,
              "aria-label": title,
              onClick: selectPair,
              onKeyDown: (e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  selectPair();
                }
              }
            });
          }),
          comets.map((sig) => {
            const d = messagePath(layout.positions[sig.actorId], layout.positions[sig.targetId]);
            return h("circle", {
              key: `comet:${sig.id}`,
              r: 3.6,
              className: `dsh-atlas-comet dsh-atlas-comet-${sig.kind}`
            }, h("animateMotion", { dur: `${COMET_MS}ms`, fill: "freeze", path: d }));
          })
        ),
        nodes.map((node) => {
          const pos = layout.positions[node.id];
          if (!pos) return null;
          const selected = node.id === selectedNodeId;
          const elapsed = nodeElapsed(node, now);
          const metaRight = node.mode === "external" || !node.usage && !node.timing && !node.turns ? "—" : node.tokenTotal > 0 ? tr("header.tokens", { n: formatTokens(node.tokenTotal) }) : formatDuration(elapsed);
          return h(
            "button",
            {
              key: node.id,
              type: "button",
              className: `dsh-atlas-node dsh-atlas-node-${node.status}${selected ? " is-selected" : ""}`,
              style: { left: `${pos.x}px`, top: `${pos.y}px`, "--atlas-owner-color": colorFor(node.id) },
              "data-node-id": node.id,
              "data-status": node.status,
              "aria-pressed": selected,
              title: `${node.fullName}${node.label ? ` — ${node.label}` : ""}`,
              onClick: (event) => {
                event.stopPropagation();
                onSelectNode(selected ? null : node.id);
              }
            },
            h(
              "span",
              { className: "dsh-atlas-node-top" },
              h("span", { className: "dsh-atlas-dot", "aria-hidden": "true" }),
              h(Avatar, { node, size: 18 }),
              h("span", { className: "dsh-atlas-node-name" }, node.id === rootId ? "lead" : node.fullName),
              node.taskIds && node.taskIds.length > 0 ? h("span", { className: "dsh-atlas-taskchip", title: node.taskIds.map(formatTaskId).join(", ") }, formatTaskId(node.taskIds[0])) : null
            ),
            h("span", { className: "dsh-atlas-node-activity" }, activityText(node, tr, now)),
            h(
              "span",
              { className: "dsh-atlas-node-meta" },
              h("span", { className: "dsh-atlas-node-status" }, statusLabel(node, tr)),
              h("span", null, metaRight)
            )
          );
        })
      )
    );
  }
  function Inspector({ node, tasks, signals, map, onClose, onSelectNode, onSelectTask, openChild, tr, now = Date.now() }) {
    const [openError, setOpenError] = useState(false);
    useEffect(() => {
      if (typeof window === "undefined" || typeof window.addEventListener !== "function") return void 0;
      const onKey = (event) => {
        if (event.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);
    if (!node) return null;
    const owned = tasks.filter((task) => task.ownerId === node.id);
    const relatedSignals = signals.filter((sig) => (sig.kind === "message" || sig.kind === "settled") && (sig.actorId === node.id || sig.targetId === node.id)).slice(-14);
    const recent = node.recent.slice(-7);
    const canOpen = ["continuable", "one-shot"].includes(node.mode) && node.projectionState === "ready" && !!openChild;
    const handleOpen = () => {
      let ok = false;
      try {
        ok = openChild(node.id) === true;
      } catch (_error) {
        ok = false;
      }
      setOpenError(!ok);
    };
    const row = (label, value) => h(
      "div",
      { className: "dsh-atlas-kv" },
      h("span", { className: "dsh-atlas-k" }, label),
      h("span", { className: "dsh-atlas-v" }, value)
    );
    return h(
      "aside",
      { className: "dsh-atlas-inspector", "aria-label": tr("insp.title"), "data-node-id": node.id },
      h(
        "div",
        { className: "dsh-atlas-insp-head" },
        h("strong", null, tr("insp.title")),
        h("span", { className: "dsh-atlas-insp-path" }, node.fullName),
        h("button", { type: "button", className: "dsh-atlas-x", onClick: onClose, "aria-label": tr("insp.close"), title: tr("insp.close") }, "×")
      ),
      h(
        "div",
        { className: "dsh-atlas-insp-body" },
        h(
          "div",
          { className: `dsh-atlas-insp-status dsh-atlas-status-${node.status}` },
          h("span", { className: "dsh-atlas-dot", "aria-hidden": "true" }),
          h("span", null, statusLabel(node, tr)),
          h("span", { className: "dsh-atlas-insp-activity" }, activityText(node, tr, now))
        ),
        row(tr("insp.name"), node.fullName),
        ...(node.lens?.jobs ?? []).filter((j) => j.status === "failed").slice(-3).map((j) => h("div", { key: j.seq }, j.label + " · " + j.status + " · " + formatClock(j.at))),
        row(tr("insp.mode"), tr(`mode.${node.mode}`)),
        node.label ? row(tr("insp.label"), node.label) : null,
        node.preset ? row(tr("insp.preset"), node.preset) : null,
        row(tr("insp.elapsed"), node.mode === "external" || !node.turns && !node.timing ? "—" : formatDuration(nodeElapsed(node, now))),
        row(tr("insp.tokens"), node.usage ? formatTokens(node.tokenTotal) : "—"),
        node.outcome ? row(tr("insp.state"), outcomeLabel(node.outcome, tr)) : null,
        node.lastText ? h(
          "div",
          { className: "dsh-atlas-insp-section" },
          h("div", { className: "dsh-atlas-insp-title" }, tr("insp.lastOutput")),
          h("div", { className: "dsh-atlas-insp-quote" }, node.lastText)
        ) : null,
        canOpen ? h("button", {
          type: "button",
          className: "dsh-atlas-open",
          onClick: handleOpen
        }, tr("insp.openSession")) : null,
        openError ? h("div", { className: "dsh-atlas-insp-error", role: "status" }, tr("insp.openFailed")) : null,
        h(
          "div",
          { className: "dsh-atlas-insp-section" },
          h("div", { className: "dsh-atlas-insp-title" }, tr("insp.tasks")),
          owned.length === 0 ? h("div", { className: "dsh-atlas-muted" }, tr("insp.noTasks")) : owned.map((task) => h("button", {
            key: task.id,
            type: "button",
            className: "dsh-atlas-linkrow",
            onClick: () => {
              onSelectTask(task.id);
            }
          }, `${formatTaskId(task.id)} · ${task.subject} · ${tr(`task.${task.status}`)}`))
        ),
        h(
          "div",
          { className: "dsh-atlas-insp-section" },
          h("div", { className: "dsh-atlas-insp-title" }, tr("insp.comm")),
          relatedSignals.length === 0 ? h("div", { className: "dsh-atlas-muted" }, tr("insp.noComm")) : relatedSignals.map((sig) => {
            const sent = sig.actorId === node.id;
            const peer = actorName(sent ? sig.targetId : sig.actorId, map, tr);
            return h(
              "button",
              {
                key: sig.id,
                type: "button",
                className: `dsh-atlas-comm dsh-atlas-comm-${sig.kind}`,
                onClick: () => {
                  const peerId = sent ? sig.targetId : sig.actorId;
                  if (map.has(peerId)) onSelectNode(peerId);
                }
              },
              h("span", { className: "dsh-atlas-comm-dir" }, tr(sent ? "insp.sent" : "insp.received")),
              h("span", { className: "dsh-atlas-comm-peer" }, peer),
              h("span", { className: "dsh-atlas-comm-text" }, sig.preview || sig.summary || formatClock(sig.at))
            );
          })
        ),
        h(
          "div",
          { className: "dsh-atlas-insp-section" },
          h("div", { className: "dsh-atlas-insp-title" }, tr("insp.activity")),
          recent.length === 0 ? h("div", { className: "dsh-atlas-muted" }, tr("insp.noActivity")) : recent.map((entry) => {
            let text;
            if (entry.kind === "tool") {
              text = tr("sig.tool", {
                actor: "",
                tool: entry.label || "tool",
                ms: Number.isFinite(entry.ms) ? ` · ${formatDuration(entry.ms)}` : "",
                bad: entry.ok === false ? tr("tool.error") : ""
              }).trim();
            } else if (entry.kind === "turn-start") {
              text = tr("sig.turnStart", { actor: "", label: entry.label || "" }).trim();
            } else if (entry.kind === "turn-end") {
              text = tr("sig.turnEnd", { actor: "", reason: outcomeLabel(entry.outcome, tr) }).trim();
            } else {
              text = entry.kind === "tool-start" ? tr("act.tool", { name: entry.label }) : String(entry.kind);
            }
            return h(
              "div",
              { key: `${entry.seq}:${entry.call ?? ""}:${entry.kind}:${entry.at}`, className: "dsh-atlas-insp-recent" },
              h("span", { className: "dsh-atlas-mono" }, formatClock(entry.at)),
              h("span", null, text)
            );
          })
        )
      )
    );
  }
  function TaskBoard({ tasks, map, selectedTaskId, onSelectTask, onSelectNode, tr, team, mode }) {
    const columns = ["pending", "in_progress", "completed"];
    return h(
      "div",
      { className: "dsh-atlas-tasks", "data-atlas-stage": "tasks" },
      team && team.failure ? h("div", { className: "dsh-atlas-banner", role: "status" }, tr("tasks.failure", { message: team.failure })) : null,
      tasks.length === 0 ? h(
        "div",
        { className: "dsh-atlas-empty" },
        h("div", { className: "dsh-atlas-empty-title" }, tr("tasks.empty")),
        h("div", { className: "dsh-atlas-empty-body" }, tr("tasks.emptyHint"))
      ) : h(
        "div",
        { className: "dsh-atlas-task-cols" },
        columns.map((status) => {
          const list = tasks.filter((task) => task.status === status);
          return h(
            "section",
            { key: status, className: "dsh-atlas-task-col", "data-column": status },
            h("div", { className: "dsh-atlas-task-col-head" }, h("span", null, tr(`task.${status}`)), h("span", { className: "dsh-atlas-count" }, list.length)),
            list.map((task) => {
              const selected = task.id === selectedTaskId;
              const ownerNode = task.ownerId ? map.get(task.ownerId) : null;
              const ownerLabel = task.ownerName || (ownerNode ? ownerNode.fullName : null) || tr("tasks.unowned");
              const blocked = task.status === "pending" && task.ready === false;
              return h(
                "div",
                {
                  key: task.id,
                  role: "button",
                  tabIndex: 0,
                  className: `dsh-atlas-task${selected ? " is-selected" : ""}${blocked ? " is-blocked" : ""}${task.overlap ? " is-overlap" : ""}`,
                  style: { "--atlas-owner-color": colorFor(task.ownerId || task.id) },
                  "data-task-id": task.id,
                  "aria-pressed": selected,
                  onClick: () => onSelectTask(selected ? null : task.id),
                  onKeyDown: (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectTask(selected ? null : task.id);
                    }
                  }
                },
                h(
                  "div",
                  { className: "dsh-atlas-task-top" },
                  h("span", { className: "dsh-atlas-task-id" }, formatTaskId(task.id)),
                  blocked ? h("span", { className: "dsh-atlas-pill dsh-atlas-pill-warn" }, tr("tasks.blocked")) : task.status === "pending" && task.ready !== false ? h("span", { className: "dsh-atlas-pill" }, tr("tasks.ready")) : null,
                  task.overlap ? h("span", { className: "dsh-atlas-pill dsh-atlas-pill-warn", title: task.writeScopeWarnings.join("\n") || tr("tasks.overlap") }, "⚠") : null
                ),
                h("div", { className: "dsh-atlas-task-subject" }, task.subject),
                h("button", {
                  type: "button",
                  className: "dsh-atlas-owner",
                  "data-owner-id": task.ownerId || "",
                  onClick: (event) => {
                    event.stopPropagation();
                    if (task.ownerId && map.has(task.ownerId)) onSelectNode(task.ownerId);
                  },
                  title: tr("tasks.owner")
                }, h("span", { className: "dsh-atlas-owner-dot", "aria-hidden": "true" }), ownerLabel),
                task.blockedBy.length > 0 ? h(
                  "div",
                  { className: "dsh-atlas-task-deps" },
                  h("span", { className: "dsh-atlas-muted" }, tr("tasks.deps") + ":"),
                  task.blockedBy.map((dep) => h("span", { key: dep, className: "dsh-atlas-depchip" }, formatTaskId(dep)))
                ) : null,
                task.writeScopes.length > 0 ? h(
                  "div",
                  { className: "dsh-atlas-task-scopes", title: task.writeScopes.join("\n") },
                  h("span", { className: "dsh-atlas-muted" }, tr("tasks.scopes") + ": "),
                  task.writeScopes.slice(0, 2).join(" · ") + (task.writeScopes.length > 2 ? " …" : "")
                ) : null,
                selected && task.description ? h("div", { className: "dsh-atlas-task-desc" }, task.description) : null
              );
            })
          );
        })
      )
    );
  }
  function TimelineDock({
    signals,
    allSignals,
    map,
    tr,
    cursorAt,
    bounds,
    liveEdge,
    mode,
    playing,
    onScrub,
    onTogglePlay,
    onLive,
    speed,
    onSpeed,
    onSelectSignal,
    visible
  }) {
    const [kindFilter, setKindFilter] = useState("all");
    const [nodeFilter, setNodeFilter] = useState("all");
    const [search, setSearch] = useState("");
    const listRef = useRef(null);
    const follow = useRef(true);
    const nodes = useMemo(() => [...map.values()], [map]);
    const visibleSignals = signals.filter((sig) => sig.kind !== "tool-start");
    const visibleAll = allSignals.filter((sig) => sig.kind !== "tool-start");
    const query = search.trim().toLowerCase();
    const filtered = visibleSignals.filter((sig) => {
      const category = signalCategory(sig);
      if (kindFilter !== "all") {
        if (kindFilter === "activity") {
          if (category !== "activity") return false;
        } else if (category !== kindFilter) return false;
      }
      if (nodeFilter !== "all" && sig.actorId !== nodeFilter && sig.targetId !== nodeFilter) return false;
      if (query) {
        const hay = `${sig.preview || ""} ${sig.summary || ""} ${sig.tool || ""} ${sig.stopReason || ""} ${actorName(sig.actorId, map, tr)} ${actorName(sig.targetId, map, tr)}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
    const [offset, setOffset] = useState(0);
    useEffect(() => setOffset(0), [kindFilter, nodeFilter, search, mode]);
    const end = Math.max(0, filtered.length - offset);
    const signature = `${filtered.length}:${kindFilter}:${nodeFilter}:${query}`;
    useEffect(() => {
      if (!visible || typeof listRef.current === "undefined" || listRef.current === null) return;
      if (mode === "live" && follow.current) listRef.current.scrollTop = listRef.current.scrollHeight;
    }, [signature, mode, visible]);
    const min = bounds ? bounds.min : allSignals.length ? allSignals[0].at : 0;
    const max = bounds ? bounds.max : liveEdge;
    const value = cursorAt === null ? liveEdge : cursorAt;
    const disabled = allSignals.length === 0;
    return h(
      "section",
      { className: "dsh-atlas-timeline", "aria-label": tr("tl.title") },
      h(
        "div",
        { className: "dsh-atlas-tl-head" },
        h("span", { className: "dsh-atlas-tl-title" }, tr("tl.title")),
        h("span", { className: "dsh-atlas-count" }, `${filtered.length}/${visibleSignals.length}`),
        h(
          "select",
          {
            className: "dsh-atlas-select",
            "aria-label": tr("tl.allKinds"),
            value: kindFilter,
            onChange: (event) => setKindFilter(event.target.value)
          },
          h("option", { value: "all" }, tr("tl.allKinds")),
          ["message", "settled", "task", "activity", "spawn"].map((kind) => h("option", { key: kind, value: kind }, tr(`kind.${kind}`)))
        ),
        h(
          "select",
          {
            className: "dsh-atlas-select",
            "aria-label": tr("tl.allNodes"),
            value: nodeFilter,
            onChange: (event) => setNodeFilter(event.target.value)
          },
          h("option", { value: "all" }, tr("tl.allNodes")),
          nodes.map((node) => h("option", { key: node.id, value: node.id }, node.fullName))
        ),
        h("input", {
          className: "dsh-atlas-search",
          type: "search",
          value: search,
          placeholder: tr("tl.search"),
          "aria-label": tr("tl.search"),
          onChange: (event) => setSearch(event.target.value)
        })
      ),
      h(
        "div",
        { className: "dsh-atlas-tl-replay" },
        h("button", {
          type: "button",
          className: "dsh-atlas-btn",
          disabled,
          onClick: onTogglePlay,
          title: playing || mode === "replay" ? tr("tl.pause") : tr("tl.play")
        }, playing ? "⏸" : "▶"),
        h("input", {
          className: "dsh-atlas-range",
          type: "range",
          min,
          max: Math.max(min, max),
          step: 100,
          value: Math.max(min, Math.min(Math.max(min, max), value)),
          disabled,
          "aria-label": tr("tl.replay"),
          onChange: (event) => onScrub(Number(event.target.value))
        }),
        h("select", {
          className: "dsh-atlas-select dsh-atlas-speed",
          "aria-label": tr("tl.speed"),
          value: String(speed),
          onChange: (event) => onSpeed(Number(event.target.value))
        }, [1, 4, 16].map((item) => h("option", { key: item, value: String(item) }, `${item}×`))),
        h("span", { className: "dsh-atlas-tl-time", title: mode }, cursorAt === null ? formatClock(liveEdge) : tr("tl.cursor", { time: formatClock(cursorAt) })),
        cursorAt === null ? null : h("button", { type: "button", className: "dsh-atlas-btn dsh-atlas-btn-live", onClick: onLive }, tr("tl.live"))
      ),
      filtered.length > 100 && h(
        "div",
        { className: "ca-actions" },
        h("button", { type: "button", className: "ca-link", disabled: end <= 100, onClick: () => setOffset(offset + 100) }, "←"),
        h("small", null, Math.max(1, end - 99) + "–" + end + " / " + filtered.length),
        h("button", { type: "button", className: "ca-link", disabled: !offset, onClick: () => setOffset(Math.max(0, offset - 100)) }, "→")
      ),
      h(
        "div",
        { className: "dsh-atlas-tl-list", ref: listRef, onScroll: ({ currentTarget: e }) => {
          follow.current = e.scrollHeight - e.scrollTop - e.clientHeight < 24;
        }, role: "log", "aria-live": mode === "live" ? "polite" : "off" },
        filtered.length === 0 ? h("div", { className: "dsh-atlas-tl-empty" }, tr(visibleAll.length === 0 ? "empty.noSignals" : "empty.noMatch")) : filtered.slice(Math.max(0, end - 100), end).map((sig) => h(
          "button",
          {
            key: sig.id,
            type: "button",
            className: `dsh-atlas-sig dsh-atlas-sig-${signalCategory(sig)} dsh-atlas-sig-k-${sig.kind}`,
            "data-signal-kind": sig.kind,
            title: describeSignal(sig, map, tr),
            onClick: () => onSelectSignal(sig)
          },
          h("span", { className: "dsh-atlas-sig-time" }, formatClock(sig.at)),
          h("span", { className: "dsh-atlas-sig-icon", "aria-hidden": "true" }, signalIcon(sig)),
          h("span", { className: "dsh-atlas-sig-text" }, describeSignal(sig, map, tr))
        ))
      )
    );
  }
  const failedOutcomes = /* @__PURE__ */ new Set(["max-tokens", "refusal", "error", "blocked"]);
  const localMember = (node) => node && ["continuable", "one-shot"].includes(node.mode);
  const isReadable = (node) => localMember(node) && node.projectionState === "ready" && (!node.identity || node.identity.mode === node.mode);
  const toSignal = (item) => ({
    id: JSON.stringify([item.sessionId, item.seq, item.index]),
    at: item.at,
    actorId: item.senderSessionId,
    targetId: item.sessionId,
    kind: item.kind === "agent-message" ? "message" : "settled",
    stopReason: item.stopReason,
    ref: {
      kind: item.kind === "agent-message" ? "message" : "settled",
      sessionId: item.sessionId,
      seq: item.seq,
      index: item.index,
      messageId: item.messageId,
      sender: item.senderSessionId
    }
  });
  function dependencies(tasks) {
    const byId = new Map(tasks.map((t) => [t.id, t]));
    const next = new Map(tasks.map((t) => [t.id, []]));
    for (const t of tasks) for (const dep of t.blockedBy) {
      if (t.status !== "completed") next.get(dep)?.push(t.id);
    }
    return new Map(tasks.map((t) => {
      const missing = t.blockedBy.filter((id) => !byId.has(id));
      const waiting = t.blockedBy.filter((id) => byId.has(id) && byId.get(id).status !== "completed");
      const affected = /* @__PURE__ */ new Set(), queue = [...next.get(t.id)];
      let cycle = false;
      while (queue.length) {
        const id = queue.pop();
        if (id === t.id) {
          cycle = true;
          continue;
        }
        if (affected.has(id)) continue;
        affected.add(id);
        queue.push(...next.get(id));
      }
      const mismatch = t.status === "pending" && t.ready !== (waiting.length === 0);
      const state = t.status !== "pending" ? t.status : cycle || missing.length || mismatch ? "check" : waiting.length ? "waiting" : "ready";
      return [t.id, { state, missing, waiting, affected: [...affected], cycle }];
    }));
  }
  function diagnose(model, now, stale = false, graph = dependencies(model.tasks)) {
    const alerts = [];
    if (stale) return alerts;
    const reliable = !model.team.failure && model.team.enabled;
    const pending = reliable ? model.tasks.filter((t) => t.status !== "completed") : [];
    for (const node of model.nodes) {
      if (node.mode === "root" || node.mode !== "external" && !isReadable(node)) continue;
      const tasks = pending.filter((t) => t.ownerId === node.id);
      const impact = new Set(tasks.flatMap((t) => graph.get(t.id).affected)).size;
      const add = (rule, at, priority, other = {}) => alerts.push({
        rule,
        priority,
        at,
        impact,
        node,
        tasks,
        key: JSON.stringify([rule, node.id, at]),
        ...other
      });
      const latestJobs = /* @__PURE__ */ new Map();
      for (const job of node.lens?.jobs ?? []) latestJobs.set(job.id, job);
      const failedJob = [...latestJobs.values()].reverse().find((job) => job.status === "failed" && job.callId && job.at >= (node.runningSince ?? 0) && tasks.some((t) => t.status === "in_progress" && model.nodeMap.get(model.rootId).taskLog.some((e) => e.id === t.id && e.revision === t.revision && e.at <= job.at)));
      if (node.status !== "running") {
        if (failedOutcomes.has(node.outcome)) {
          add("failure", node.outcomeAt, 0);
          continue;
        }
        if (node.outcomeAt && now - node.outcomeAt >= 3e4 && tasks.some((t) => {
          const change = model.nodeMap.get(model.rootId).taskLog.find((e) => e.id === t.id && e.revision === t.revision);
          return t.status === "in_progress" && change && change.at < node.outcomeAt;
        })) add("unfinished", node.outcomeAt, 1);
        continue;
      }
      const counts = /* @__PURE__ */ new Map();
      for (const e of node.recent.slice().reverse()) {
        if (e.kind === "turn-start" || e.kind === "turn-end") break;
        if (e.kind !== "tool") continue;
        if (e.ok || e.aborted) counts.set(e.label, -Infinity);
        else counts.set(e.label, (counts.get(e.label) || 0) + 1);
        if (counts.get(e.label) === 3) {
          add("failures", e.at, 1, { tool: e.label });
          break;
        }
      }
      if (failedJob && !alerts.some((a) => a.node === node && a.rule === "failures"))
        add("job", failedJob.at, 1, { job: failedJob.label });
      if (node.running && node.lastAt && now - node.lastAt >= 3e5 && !node.lens?.truncated && !/wait|approval|question/i.test(node.tool?.name ?? ""))
        add("quiet", node.lastAt, 3);
    }
    const pairs = /* @__PURE__ */ new Set();
    for (const task of pending) {
      if (!task.overlap) continue;
      const others = pending.filter((other) => other !== task && other.status === "in_progress" && scopesIntersect(task.writeScopes, other.writeScopes));
      for (const other of others.length ? others : [null]) {
        const tasks = [task, other].filter(Boolean);
        const key = JSON.stringify(tasks.map((t) => t.id + ":" + t.revision).sort());
        if (pairs.has(key)) continue;
        pairs.add(key);
        alerts.push({ key, rule: "overlap", priority: 2, impact: 0, tasks, at: 0 });
      }
    }
    return alerts.sort((a, b) => a.priority - b.priority || b.impact - a.impact || b.at - a.at);
  }
  function deliveriesFor(model) {
    const items = model.signals.filter((s) => s.kind === "settled").slice();
    for (const node of model.nodes) {
      if (!localMember(node) || node.status === "running") continue;
      const output = node.lens?.lastOutput;
      if (output && (!node.settled || output.at > node.settled.at)) items.push({
        kind: "output",
        id: "output:" + node.id + ":" + output.seq,
        actorId: node.id,
        at: output.at,
        ref: { kind: "output", sessionId: node.id, seq: output.seq }
      });
    }
    return items.sort((a, b) => b.at - a.at);
  }
  function parallelTime(nodes, now) {
    const endpoints = [];
    for (const node of nodes.filter(localMember)) {
      let start = null;
      for (const e of node.recent) {
        if (e.kind === "turn-start") start = e.at;
        if (e.kind === "turn-end" && start !== null) {
          if (e.at > start) endpoints.push([start, 1], [e.at, -1]);
          start = null;
        }
      }
      if (start !== null && node.status === "running" && now > start) endpoints.push([start, 1], [now, -1]);
    }
    let active = 0, previous = 0, ms = 0;
    for (const [at, delta] of endpoints.sort((a, b) => a[0] - b[0])) {
      if (active >= 2) ms += at - previous;
      previous = at;
      active += delta;
    }
    return endpoints.length ? ms : null;
  }
  const Avatar = React.memo(function Avatar2({ node, size = 30 }) {
    const icon = useMemo(() => pixelAvatarForNode({ ...node, role: node.mode === "root" ? "lead" : "agent" }), [node.id, node.label, node.mode, node.name]);
    return /* @__PURE__ */ h("svg", { width: size, height: size, "aria-hidden": "true", viewBox: "0 0 16 16", shapeRendering: "crispEdges" }, icon.rects.map((r, i) => /* @__PURE__ */ h("rect", { key: i, x: r.x, y: r.y, fill: r.fill, width: r.w, height: r.h })));
  });
  const noopSubscribe = () => () => {
  };
  function useSource(source, enabled = true) {
    const listen = useCallback((cb) => enabled && source ? source.subscribe(cb) : noopSubscribe(), [source, enabled]);
    const read = useCallback(() => source?.getSnapshot() ?? null, [source]);
    return React.useSyncExternalStore(listen, read, read);
  }
  function AtlasRoot(props) {
    const { sessionId, sessionList, statusSource, useTabInfo, addressOf } = props;
    const info = useTabInfo?.();
    const [hidden, setHidden] = useState(false);
    const [lang, setLang] = useState(languageFromEnvironment);
    useEffect(() => {
      const visibility = () => setHidden(document.hidden);
      visibility();
      document.addEventListener("visibilitychange", visibility);
      const observer = new MutationObserver(() => setLang(languageFromEnvironment()));
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", visibility);
      };
    }, []);
    const visible = !hidden && info?.tab?.visible !== false && info?.sidebar?.expanded !== false;
    const generation = useSource(props.generation);
    const list = useSource(sessionList, visible) ?? {};
    const statuses = useSource(statusSource, visible);
    const rootId = resolveRootId(sessionId, addressOf);
    const model = useMemo(() => buildAtlasModel(list, rootId, statuses), [list, rootId, statuses]);
    const tr = useMemo(() => translator(lang), [lang]);
    const l = useCallback((zh, en) => lang === "zh" ? zh : en, [lang]);
    useEffect(() => {
      if (!visible || !rootId) return;
      const targets = collectRefreshTargets(list, rootId);
      if (targets.length) props.refreshProjections(targets);
    }, [visible, rootId, list, props.refreshProjections]);
    return /* @__PURE__ */ h(
      Center,
      {
        key: JSON.stringify([sessionId, rootId, generation?.id]),
        disconnected: !!props.generation && !generation,
        ...props,
        model,
        l,
        tr,
        visible,
        values: list.projectionsBySession?.[rootId]?.values ?? {}
      }
    );
  }
  function CopyText({ body, l, partial = false }) {
    const [state, set] = useState("");
    useEffect(() => {
      set("");
    }, [body]);
    return /* @__PURE__ */ h(React.Fragment, null, /* @__PURE__ */ h("button", { className: "ca-btn", disabled: !body, onClick: async () => {
      try {
        await navigator.clipboard.writeText(body);
        set("ok");
      } catch {
        set("manual");
      }
    } }, state === "ok" ? l("已复制", "Copied") : partial ? l("复制当前片段", "Copy excerpt") : l("复制结果", "Copy")), state === "manual" && /* @__PURE__ */ h(
      "textarea",
      {
        "aria-label": l("手动复制", "Copy manually"),
        readOnly: true,
        value: body,
        onFocus: (e) => e.target.select(),
        autoFocus: true
      }
    ));
  }
  function PreviousMessage({ item, rpc, rootId, l, visible }) {
    const [previous, set] = useState(null);
    useEffect(() => {
      if (!visible) return;
      const ctrl = new AbortController();
      rpc("listHistory", { rootId, sessionId: item.targetId, before: item.ref.seq }, ctrl.signal).then((p) => {
        if (ctrl.signal.aborted) return;
        const last = p.items.filter((e) => e.senderSessionId === item.actorId).at(-1);
        if (last?.kind === "agent-message") set(toSignal(last));
      }).catch(() => {
      });
      return () => ctrl.abort();
    }, [visible, item.id]);
    return previous && /* @__PURE__ */ h("details", null, /* @__PURE__ */ h("summary", null, l("此前同一成员消息 · 未确认关联", "Earlier message · unverified link")), /* @__PURE__ */ h(Evidence, { item: previous, rpc, rootId, l, visible }));
  }
  function Evidence({ item, rpc, rootId, l, visible, initial }) {
    const [page, setPage] = useState(null);
    const [error, setError] = useState(false);
    const [offset, setOffset] = useState(0);
    const [attempt, retry] = useState(0);
    useEffect(() => {
      if (!visible || !rpc) return;
      const controller = new AbortController();
      setError(false);
      rpc("getEvidence", { rootId, ref: { ...item.ref, offset } }, controller.signal).then((data) => {
        if (!controller.signal.aborted) setPage(data);
      }).catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
      return () => controller.abort();
    }, [visible, rpc, rootId, item.id, offset, attempt]);
    if (error || !rpc) return /* @__PURE__ */ h("div", { className: "ca-line" }, l("原文暂不可用", "Text unavailable"), rpc && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => retry((n) => n + 1) }, l("重试", "Retry")));
    const value = page ?? initial;
    if (!value || offset > 0 && !page) return /* @__PURE__ */ h("small", null, l("正在读取…", "Loading…"));
    if (value.paths) return /* @__PURE__ */ h("div", { className: "ca-body" }, value.total, " ", l("项变更", "changes"), " · +", value.added, " −", value.deleted, value.paths.map((p) => /* @__PURE__ */ h("div", { key: p }, p)));
    const move = (n) => {
      setPage(null);
      setOffset(n);
    };
    return /* @__PURE__ */ h("div", null, value.note && /* @__PURE__ */ h("small", null, value.note === "omitted" ? l("已省略收尾正文，请查看结束前的消息。", "Closing output omitted. Check prior messages.") : value.note === "interrupted" ? l("输出中断", "Interrupted output") : l("系统通知 · 未确认交付正文", "Notice · no confirmed delivery text")), value.note === "omitted" && /* @__PURE__ */ h(PreviousMessage, { item, rpc, rootId, l, visible }), /* @__PURE__ */ h("div", { className: "ca-body" }, value.text || l("没有可用正文", "No text available")), /* @__PURE__ */ h("div", { className: "ca-actions" }, /* @__PURE__ */ h(CopyText, { body: value.text, partial: offset > 0 || value.next !== null, l }), offset > 0 && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => move(0) }, l("回到开头", "Start")), page?.next != null && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => move(page.next) }, l("下一段", "Next part"))));
  }
  function reportFor(model, rows, previews, include, l, tr, now) {
    const safe = (s) => String(s ?? "").replace(/([\\`*_{}[\]()<>!#|~])/g, "\\$1").replace(/\r?\n/g, "\n> ");
    const lines = [
      "# " + l("协作记录", "Collaboration report"),
      "",
      new Date(now).toLocaleString(),
      l("共享任务完成 ", "Shared tasks completed ") + model.stats.tasksDone + "/" + model.tasks.length,
      l("仅含当前可见记录。成员自述未经独立验证。", "Visible records only. Member reports are unverified."),
      ""
    ];
    for (const t of model.tasks.filter((t2) => t2.status !== "completed")) lines.push("- " + safe(t.id) + " · " + safe(t.subject));
    for (const r of rows) {
      lines.push("", "## " + safe(model.nodeMap.get(r.actorId)?.fullName) + " · " + formatClock(r.at) + " · " + (r.kind === "output" ? l("最近输出", "Latest output") : safe(outcomeLabel(r.stopReason, tr))));
      const p = previews.get(r.id);
      if (include && p?.text) lines.push("> " + safe(p.text) + (p.next != null ? "…" : ""));
    }
    return lines.join("\n");
  }
  function Results({ ui, items, brief = false }) {
    const { model, l, tr, rpc, visible, open } = ui;
    const [expanded, setExpanded] = useState("");
    const [history, setHistory] = useState(false);
    const [page, setPage] = useState(0);
    const [include, setInclude] = useState(false);
    const [selected, setSelected] = useState([]);
    const [report, setReport] = useState("");
    const [previews, setPreviews] = useState(/* @__PURE__ */ new Map());
    const all = history ? items : [...new Map(items.slice().reverse().map((i) => [i.actorId, i])).values()].sort((a, b) => b.at - a.at);
    const rows = all.slice(page * 8, page * 8 + (brief ? 3 : 8));
    const keys = JSON.stringify(rows.map((r) => r.id));
    useEffect(() => {
      if (!rpc || !visible || !rows.length) return;
      const ac = new AbortController();
      rpc("getPreviews", { rootId: model.rootId, refs: rows.map((i) => i.ref) }, ac.signal).then((data) => {
        if (!ac.signal.aborted) setPreviews(new Map(rows.map((i, n) => [i.id, data[n]])));
      }).catch(() => {
      });
      return () => ac.abort();
    }, [keys, rpc, visible, model.rootId]);
    const pick = rows.filter((r) => selected.includes(r.id));
    return /* @__PURE__ */ h("section", null, /* @__PURE__ */ h("h3", null, brief ? l("最近交付", "Recent results") : l("成果与回报", "Results"), " ", /* @__PURE__ */ h("small", null, all.length), !brief && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => {
      setHistory(!history);
      setPage(0);
      setSelected([]);
    } }, history ? l("仅最近一次", "Latest only") : l("全部轮次", "All rounds"))), !rows.length && /* @__PURE__ */ h("p", null, l("尚未收到成员回报。", "No results yet.")), rows.map((r) => {
      const node = model.nodeMap.get(r.actorId);
      const content = previews.get(r.id);
      return /* @__PURE__ */ h("article", { key: r.id }, /* @__PURE__ */ h("div", { className: "ca-line ca-result" }, !brief && /* @__PURE__ */ h(
        "input",
        {
          type: "checkbox",
          "aria-label": l("选入报告", "Include in report") + " " + node?.fullName,
          checked: selected.includes(r.id),
          onChange: (e) => setSelected(e.target.checked ? [...selected, r.id] : selected.filter((id) => id !== r.id))
        }
      ), node && /* @__PURE__ */ h(Avatar, { node, size: 22 }), /* @__PURE__ */ h("b", null, node?.fullName ?? "—"), /* @__PURE__ */ h("small", null, r.kind === "output" ? l("最近输出 · 未确认交付", "Unconfirmed output") : outcomeLabel(r.stopReason, tr)), /* @__PURE__ */ h("time", null, formatClock(r.at))), expanded === r.id ? /* @__PURE__ */ h(Evidence, { key: r.id, ...ui, rootId: model.rootId, item: r, initial: content }) : /* @__PURE__ */ h("p", { className: "ca-preview" }, content?.note ? l("通知或不完整输出 · 展开核对", "Notice or partial result") : content?.text || l("展开查看来源", "Open to inspect source"), content?.next != null ? "…" : ""), /* @__PURE__ */ h("div", { className: "ca-actions" }, /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => setExpanded(expanded === r.id ? "" : r.id) }, expanded === r.id ? l("收起", "Close") : l("查看原文", "View text")), expanded !== r.id && content?.text && !content.note && content.next === null && /* @__PURE__ */ h(CopyText, { l, body: content.text }), open(node)));
    }), !brief && /* @__PURE__ */ h("div", { className: "ca-actions" }, page > 0 && /* @__PURE__ */ h("button", { className: "ca-btn", onClick: () => setPage(page - 1) }, l("上一页", "Previous")), all.length > (page + 1) * 8 && /* @__PURE__ */ h("button", { className: "ca-btn", onClick: () => setPage(page + 1) }, l("下一页", "Next")), /* @__PURE__ */ h("label", null, /* @__PURE__ */ h("input", { type: "checkbox", checked: include, onChange: (e) => setInclude(e.target.checked) }), l("含正文预览", "Include excerpts")), /* @__PURE__ */ h("button", { className: "ca-btn", disabled: !pick.length, onClick: () => setReport(reportFor(model, pick, previews, include, l, tr, Date.now())) }, l("预览报告", "Report"), " (", pick.length, ")")), report && /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("p", null, l("分享前请核对敏感信息。", "Review before sharing.")), /* @__PURE__ */ h("textarea", { readOnly: true, rows: 8, value: report }), /* @__PURE__ */ h(CopyText, { body: report, l }), /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => {
      const url = URL.createObjectURL(new Blob([report], { type: "text/markdown;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "collaboration-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".md";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1e3);
    } }, l("保存 Markdown", "Save Markdown")), /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => setReport("") }, l("关闭", "Close"))));
  }
  function Tasks({ ui, selected, select }) {
    const { model, l, graph, open, inspect } = ui;
    const [diagram, setDiagram] = useState(false);
    const groups = { in_progress: l("进行中", "In progress"), ready: l("可开始", "Ready"), waiting: l("等待前置任务", "Waiting"), check: l("依赖待核对", "Check dependencies"), completed: l("已完成", "Done") };
    if (!model.tasks.length) return /* @__PURE__ */ h("p", null, l("暂无共享任务。委派和任务可以独立存在。", "No shared tasks. Delegations can exist independently."));
    const link = (id) => /* @__PURE__ */ h("button", { key: id, className: "ca-link", onClick: () => select(id) }, id, " ", model.taskMap.get(id)?.subject);
    const levels = [];
    const pool = new Set(model.tasks.map((t) => t.id));
    while (pool.size) {
      const level = model.tasks.filter((t) => pool.has(t.id) && t.blockedBy.every((id) => !pool.has(id)));
      if (!level.length) {
        levels.push([...pool]);
        break;
      }
      levels.push(level.map((t) => t.id));
      for (const t of level) pool.delete(t.id);
    }
    const task = model.taskMap.get(selected);
    const g = graph.get(selected);
    const owner = model.nodeMap.get(task?.ownerId);
    return /* @__PURE__ */ h("section", null, /* @__PURE__ */ h("h3", null, l("共享任务", "Shared tasks"), " ", /* @__PURE__ */ h("small", null, model.tasks.length), /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => setDiagram(!diagram) }, diagram ? l("列表", "List") : l("依赖图", "Dependencies"))), task && /* @__PURE__ */ h("article", { className: "ca-detail" }, /* @__PURE__ */ h("div", { className: "ca-line" }, /* @__PURE__ */ h("b", null, task.id, " · ", task.subject), /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => select(null) }, l("关闭", "Close"))), /* @__PURE__ */ h("p", null, task.description), /* @__PURE__ */ h("div", { className: "ca-actions" }, owner ? /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => inspect(owner.id) }, owner.fullName) : task.ownerName || l("未分配", "Unassigned"), open(owner)), task.blockedBy.length > 0 && /* @__PURE__ */ h("p", null, l("前置", "Requires"), " · ", task.blockedBy.map(link)), g.affected.length > 0 && /* @__PURE__ */ h("p", null, l("影响", "Affects"), " · ", g.affected.map(link)), task.writeScopes.length > 0 && /* @__PURE__ */ h("p", null, l("写入范围", "Write scopes"), " · ", task.writeScopes.join(", ")), task.overlap && /* @__PURE__ */ h("p", null, l("声明的写入范围重叠，请核对实际改动。", "Declared scopes overlap. Check actual edits.")), model.signals.filter((s) => s.taskId === selected).map((s) => /* @__PURE__ */ h("div", { key: s.id }, /* @__PURE__ */ h("small", null, formatClock(s.at), " · ", s.taskAction, " · v", s.task.revision)))), diagram ? levels.map((ids, i) => /* @__PURE__ */ h("div", { className: "ca-level", key: i }, ids.map((id) => /* @__PURE__ */ h("button", { className: "ca-btn", key: id, "aria-pressed": selected === id, onClick: () => select(id) }, /* @__PURE__ */ h("small", null, model.taskMap.get(id).blockedBy.join(" + ") || l("起点", "Start"), " → "), id, " · ", model.taskMap.get(id).subject, /* @__PURE__ */ h("small", null, " · ", groups[graph.get(id).state]))))) : Object.entries(groups).map(([state, label]) => {
      const rows = model.tasks.filter((t) => graph.get(t.id).state === state);
      if (!rows.length) return null;
      return /* @__PURE__ */ h("details", { key: state, open: state !== "completed" }, /* @__PURE__ */ h("summary", null, label, " · ", rows.length), rows.map((t) => /* @__PURE__ */ h("button", { className: "ca-task", key: t.id, "aria-pressed": selected === t.id, onClick: () => select(t.id) }, /* @__PURE__ */ h("span", null, /* @__PURE__ */ h("small", null, t.id), "　", t.subject), /* @__PURE__ */ h("small", null, t.ownerName || model.nodeMap.get(t.ownerId)?.fullName || l("未分配", "Unassigned"), state === "waiting" ? " ← " + graph.get(t.id).waiting.join(", ") : "", t.overlap ? " · ⚠" : ""))));
    }));
  }
  function Alerts({ ui, alerts }) {
    const { l, tr, inspect, open, toTask } = ui;
    const [ignored, setIgnored] = useState([]);
    const [all, show] = useState(false);
    const rows = alerts.filter((a) => !ignored.includes(a.key));
    if (!rows.length) return null;
    return /* @__PURE__ */ h("section", null, /* @__PURE__ */ h("h3", null, l("需要关注", "Attention"), " ", /* @__PURE__ */ h("small", null, rows.length)), rows.slice(0, all ? void 0 : 3).map((a) => {
      const title = {
        job: l("后台作业失败 · ", "Job failed · ") + a.job,
        failure: outcomeLabel(a.node?.outcome, tr),
        overlap: l("写入范围重叠", "Overlapping scopes"),
        failures: a.tool + l(" 连续失败 3 次", " failed three times"),
        unfinished: l("本轮已结束，任务仍在进行", "Turn ended with open work"),
        quiet: l("超过 5 分钟没有新记录", "No events for over 5 min")
      }[a.rule];
      return /* @__PURE__ */ h("article", { key: a.key, className: "ca-alert " + (a.priority === 0 ? "ca-danger" : "") }, /* @__PURE__ */ h("div", { className: "ca-line" }, /* @__PURE__ */ h("b", null, a.node ? a.node.fullName + " · " : "", title), /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => setIgnored([...ignored, a.key]) }, l("忽略", "Dismiss"))), /* @__PURE__ */ h("p", null, a.tasks.map((t) => t.id + " " + t.subject).join(" · "), a.impact > 0 ? " · " + l("影响 " + a.impact + " 个后续任务", a.impact + " downstream") : ""), /* @__PURE__ */ h("div", { className: "ca-actions" }, a.node && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => inspect(a.node.id) }, l("查看证据", "Inspect")), a.tasks.length > 0 && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => toTask(a.tasks[0].id) }, l("查看依赖", "Dependencies")), open(a.node), !!a.at && /* @__PURE__ */ h("time", null, formatClock(a.at))));
    }), rows.length > 3 && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => show(!all) }, all ? l("收起", "Less") : l("全部提醒", "All alerts")));
  }
  function Members({ ui, rows, title }) {
    const { l, tr, inspect, open, now } = ui;
    if (!rows.length) return null;
    return /* @__PURE__ */ h("section", null, /* @__PURE__ */ h("h3", null, title, " ", /* @__PURE__ */ h("small", null, rows.length)), rows.map((n) => /* @__PURE__ */ h("article", { key: n.id }, /* @__PURE__ */ h("div", { className: "ca-line" }, /* @__PURE__ */ h("button", { className: "ca-person", "data-node-id": n.id, onClick: () => inspect(n.id) }, /* @__PURE__ */ h(Avatar, { node: n }), /* @__PURE__ */ h("span", null, /* @__PURE__ */ h("b", null, n.fullName), /* @__PURE__ */ h("small", null, n.label))), open(n)), /* @__PURE__ */ h("div", { className: "ca-meta" }, /* @__PURE__ */ h("span", { "data-state": n.status }, n.mode === "external" && !n.settled ? l("已委派，等待回报", "Awaiting report") : n.status === "running" ? n.lens?.active?.map((t) => t.name).join(" + ") || l("运行中", "Running") : n.outcome ? outcomeLabel(n.outcome, tr) : statusLabel(n, tr)), (n.timing || n.lens) && /* @__PURE__ */ h("span", null, formatDuration(nodeElapsed(n, now))), n.usage && /* @__PURE__ */ h("span", null, formatTokens(n.tokenTotal), " tok"), !!n.lens?.resolvedTools && /* @__PURE__ */ h("span", null, l("工具失败 ", "Failed calls "), n.lens.failedTools, "/", n.lens.resolvedTools)))));
  }
  function Earlier({ ui }) {
    const { model, l, rpc, visible } = ui;
    const [id, choose] = useState(model.rootId);
    const [page, setPage] = useState(null);
    const [selected, focus] = useState(null);
    const [error, setError] = useState(false);
    const [busy, setBusy] = useState(false);
    const ac = useRef(null);
    useEffect(() => {
      setBusy(false);
      return () => ac.current?.abort();
    }, [id, visible]);
    const node = model.nodeMap.get(id);
    const before = page ? page.next : node?.inbox[0]?.seq;
    async function load() {
      ac.current?.abort();
      const controller = ac.current = new AbortController();
      setBusy(true);
      setError(false);
      focus(null);
      try {
        const p = await rpc("listHistory", { rootId: model.rootId, sessionId: id, before }, controller.signal);
        if (!controller.signal.aborted) setPage(p);
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setBusy(false);
      }
    }
    return /* @__PURE__ */ h("details", null, /* @__PURE__ */ h("summary", null, l("更早的收件记录", "Earlier inbox")), /* @__PURE__ */ h("div", { className: "ca-actions" }, /* @__PURE__ */ h("select", { value: id, onChange: (e) => {
      choose(e.target.value);
      setPage(null);
      focus(null);
    } }, model.nodes.filter((n) => n.mode === "root" || localMember(n)).map((n) => /* @__PURE__ */ h("option", { value: n.id, key: n.id }, n.fullName))), /* @__PURE__ */ h("button", { className: "ca-btn", disabled: !before || busy || !visible, onClick: load }, l("向前查 50 条日志", "Previous 50 entries"))), error && /* @__PURE__ */ h("p", null, l("历史不可用", "History unavailable")), page && !page.items.length && /* @__PURE__ */ h("p", null, l("这段日志中没有协作消息", "No messages in this range")), page?.items.map(toSignal).map((s) => /* @__PURE__ */ h("button", { key: s.id, className: "ca-task", onClick: () => focus(s) }, formatClock(s.at), " · ", model.nodeMap.get(s.actorId)?.fullName || "—")), selected && /* @__PURE__ */ h(Evidence, { key: selected.id, ...ui, rootId: model.rootId, item: selected }));
  }
  function Center({ disconnected, model, values, l, tr, openChild, sessionId, rpc, visible, refreshProjections }) {
    const { rootId, team } = model;
    const seen = useRef(null);
    const [away, setAway] = useState(0);
    useEffect(() => {
      if (!visible || disconnected) return;
      const next = new Set(model.signals.map((s) => s.id));
      if (seen.current?.away) setAway(model.signals.filter((s) => !seen.current.ids.has(s.id) && ["message", "settled", "task", "spawn"].includes(s.kind)).length);
      seen.current = { ids: next, away: false };
    }, [model, visible, disconnected]);
    useEffect(() => {
      if (!visible && seen.current) seen.current.away = true;
    }, [visible]);
    const [view, setView] = useState(sessionId !== rootId ? "graph" : "overview");
    const [thread, setThread] = useState(null);
    const [member, setMember] = useState(sessionId !== rootId ? sessionId : null);
    const [selected, select] = useState(null);
    const [event, setEvent] = useState(null);
    const [error, setError] = useState(false);
    const [cut, setCut] = useState(null);
    const [playing, play] = useState(false);
    const [speed, setSpeed] = useState(4);
    const [snapshot, freeze] = useState(null);
    const [browserOffline, setOffline] = useState(false);
    const offline = disconnected || browserOffline;
    const reduced = useReducedMotion();
    const scroller = useRef(null);
    const history = snapshot ?? model;
    const replay = cut !== null;
    const stage = useMemo(() => replay ? deriveReplay(history, cut) : model, [history, cut, model]);
    const mode = replay ? playing ? "replay" : "paused" : "live";
    const now = useTicker(visible && !offline && !replay && (model.stats.running > 0 || view === "graph" || model.tasks.some((t) => t.status === "in_progress")));
    const time = cut ?? now;
    const min = history.signals[0]?.at ?? 0;
    const max = history.signals.at(-1)?.at ?? now;
    const graph = useMemo(() => dependencies(stage.tasks), [stage.tasks]);
    const deliveries = useMemo(() => deliveriesFor(model), [model]);
    const alerts = useMemo(() => replay ? [] : diagnose(model, now, offline, graph), [model, now, offline, graph, replay]);
    const missing = model.nodes.filter((n) => n.mode !== "external" && (n.projectionState !== "ready" || n.mode === "unknown"));
    const cropped = model.nodes.some((n) => n.lens?.truncated);
    const hasTeam = !!team.failure || model.nodes.length > 1 || model.tasks.length > 0 || model.signals.some((s) => s.kind === "settled" || s.kind === "message" || s.kind === "task");
    const gap = model.nodes.filter((n) => n.mode !== "external" && n.projectionState === "ready" && !n.lens);
    const partial = !!(team.failure || missing.length || gap.length);
    const pendingRefresh = useRef(/* @__PURE__ */ new Set());
    useEffect(() => {
      if (!visible || offline || replay) return;
      const quiet = alerts.filter((a) => a.rule === "quiet" && !pendingRefresh.current.has(a.key));
      if (quiet.length) {
        for (const a of quiet) pendingRefresh.current.add(a.key);
        refreshProjections(quiet.map((a) => a.node.id));
      }
    }, [visible, offline, replay, alerts, refreshProjections]);
    const retry = () => refreshProjections(model.nodes.filter((n) => n.mode !== "external" && n.mode !== "unknown" && n.projectionState !== "migration-required").map((n) => n.id));
    useEffect(() => {
      const off = () => setOffline(true), on = () => {
        setOffline(false);
        if (visible) retry();
      };
      window.addEventListener("offline", off);
      window.addEventListener("online", on);
      return () => {
        window.removeEventListener("offline", off);
        window.removeEventListener("online", on);
      };
    }, [model, visible]);
    useEffect(() => {
      if (!visible || !playing || !replay) return;
      if (cut >= max) {
        play(false);
        return;
      }
      const timer = setTimeout(() => setCut(Math.min(max, cut + 200 * speed)), 200);
      return () => clearTimeout(timer);
    }, [cut, max, visible, playing, speed, replay]);
    useEffect(() => {
      scroller.current?.scrollTo(0, 0);
    }, [view, selected, member, event]);
    const reset = () => {
      setCut(null);
      freeze(null);
      play(false);
      setEvent(null);
      setMember(null);
      setThread(null);
    };
    const scrub = (t) => {
      freeze(history);
      setCut(t);
      play(false);
      setEvent(null);
      setMember(null);
    };
    const navigate = (next) => {
      setView(next);
      setThread(null);
      setEvent(null);
      setError(false);
      setMember(null);
      select(null);
      if (!["graph", "tasks", "records"].includes(next)) reset();
    };
    const toTask = (id) => {
      navigate("tasks");
      select(id);
    };
    const inspect = (id) => {
      navigate("graph");
      setMember(id);
    };
    const open = (node) => isReadable(node) && !replay ? /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => setError(!openChild(node.id, node.parentId)) }, tr("insp.openSession")) : null;
    const ui = { model: stage, l, tr, inspect, toTask, open, now: time, graph, visible: visible && !offline, rpc };
    const tabs = { overview: l("概览", "Overview"), tasks: l("任务", "Tasks"), results: l("成果", "Results"), graph: l("关系", "Map"), records: l("记录", "Log") };
    const current = stage.nodeMap.get(member);
    useEffect(() => {
      if (!current || view !== "graph") return;
      const el = [...scroller.current.querySelectorAll(".dsh-atlas-node")].find((el2) => el2.dataset.nodeId === current.id);
      el?.scrollIntoView({ block: "nearest", inline: "center" });
    }, [view, member]);
    const children = model.nodes.slice(1);
    const running = children.filter((n) => n.status === "running" || n.mode === "external" && !n.settled);
    const waiting = model.tasks.filter((t) => graph.get(t.id)?.state === "waiting");
    const available = model.tasks.filter((t) => graph.get(t.id)?.state === "ready" && !t.ownerId);
    const active = values.persistentMode;
    const goal = values.goal;
    const duration = parallelTime(model.nodes, now);
    const recentChanges = model.nodes[0]?.lens?.changes?.at(-1);
    const hasRead = model.nodes.some((n) => n.lens?.jobs?.length || n.lens?.workflows?.length);
    const connected = visible && !offline;
    return /* @__PURE__ */ h("div", { className: "dsh-atlas-root ca" + (reduced || !connected ? " dsh-atlas-reduce" : ""), "data-atlas-mode": mode }, /* @__PURE__ */ h("style", null, ATLAS_CSS), /* @__PURE__ */ h("header", { className: "ca-line ca-header" }, /* @__PURE__ */ h("b", null, tr("tab.title")), /* @__PURE__ */ h("span", { className: "ca-health", "data-live": connected && !partial && !replay }, replay ? l("回放", "Replay") : offline ? l("离线", "Offline") : partial ? l("部分数据", "Partial") : l("已同步", "Synced")), /* @__PURE__ */ h("button", { className: "ca-refresh", onClick: retry, title: l("刷新", "Refresh"), "aria-label": l("刷新", "Refresh") }, "↻")), hasTeam && /* @__PURE__ */ h("nav", null, Object.entries(tabs).map(([id, title]) => /* @__PURE__ */ h("button", { key: id, "aria-pressed": id === view, onClick: () => navigate(id) }, title))), replay && /* @__PURE__ */ h("div", { className: "ca-line ca-banner" }, l("回放", "Replay"), " · ", formatClock(cut), /* @__PURE__ */ h("button", { className: "ca-link", onClick: reset }, tr("tl.live"))), away > 0 && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => {
      setAway(0);
      navigate("records");
    } }, l("离开期间新增协作记录", "New activity while away"), " · ", away, " →"), error && /* @__PURE__ */ h("div", { className: "ca-banner" }, tr("insp.openFailed")), partial && /* @__PURE__ */ h("div", { className: "ca-banner" }, team.failure ? l("任务数据可能过期", "Task data may be stale") : gap.length ? l("扩展数据未加载，请检查插件版本", "Extension data unavailable") : l("未读取的分支 ", "Unread branches ") + missing.length, /* @__PURE__ */ h("button", { className: "ca-link", onClick: retry }, l("重试", "Retry"))), !hasTeam ? /* @__PURE__ */ h(EmptyState, { tr, loading: ["idle", "missing", "loading"].includes(model.rootState), failed: model.rootState === "error" }) : /* @__PURE__ */ h("div", { className: "ca-scroll ca-" + view, ref: scroller }, view === "overview" && /* @__PURE__ */ h(React.Fragment, null, /* @__PURE__ */ h("div", { className: "ca-metrics" }, /* @__PURE__ */ h("div", { className: "ca-line" }, /* @__PURE__ */ h("b", null, model.tasks.length ? l("共享任务", "Shared tasks") : l("协作成员", "Delegates")), /* @__PURE__ */ h("strong", null, model.tasks.length ? model.stats.tasksDone + " / " + model.tasks.length : children.length), /* @__PURE__ */ h("small", null, l("运行中 ", "Running "), children.filter((n) => n.status === "running").length)), model.tasks.length > 0 && /* @__PURE__ */ h("progress", { value: model.stats.tasksDone, max: model.tasks.length }), (goal?.goal || active?.active) && /* @__PURE__ */ h("div", { className: "ca-meta" }, goal?.goal && /* @__PURE__ */ h("span", null, l("目标", "Goal"), " · ", goal.goal.phase, " · ", goal.roundsStarted, "/", goal.goal.maxGoalRounds), active?.active && /* @__PURE__ */ h("span", null, "∞ ", active.paused ? l("已暂停", "Paused") : active.budgetMs && active.deadlineAt ? l("截止 ", "Until ") + formatClock(active.deadlineAt) : l("未设时限", "Untimed")))), goal?.goal?.phase === "blocked" && /* @__PURE__ */ h("div", { className: "ca-banner" }, l("目标已阻塞，请在原生目标面板核对原因。", "Goal blocked. Check the native goal panel.")), /* @__PURE__ */ h(Alerts, { ui, alerts }), /* @__PURE__ */ h(Members, { ui, rows: running, title: l("执行与等待", "In flight") }), deliveries.length > 0 && /* @__PURE__ */ h(Results, { ui, brief: true, items: deliveries }), waiting.length > 0 && /* @__PURE__ */ h("section", null, /* @__PURE__ */ h("h3", null, l("等待前置任务", "Waiting")), waiting.map((t) => /* @__PURE__ */ h("button", { className: "ca-task", key: t.id, onClick: () => toTask(t.id) }, t.subject, " ← ", graph.get(t.id).waiting.join(", ")))), available.length > 0 && team.enabled && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => toTask(available[0].id) }, l("可认领任务", "Unassigned tasks"), " · ", available.length, " →"), /* @__PURE__ */ h(Members, { ui, rows: children.filter((n) => !running.includes(n)), title: l("其他成员", "Other members") }), /* @__PURE__ */ h("details", null, /* @__PURE__ */ h("summary", null, l("用量与并行度", "Usage and concurrency")), model.nodes.map((n) => /* @__PURE__ */ h("div", { className: "ca-line", key: n.id }, /* @__PURE__ */ h("span", null, n.fullName), /* @__PURE__ */ h("small", null, n.usage ? formatTokens(n.tokenTotal) + " tok" : "—"), /* @__PURE__ */ h("small", null, n.timing || n.lens ? formatDuration(nodeElapsed(n, now)) : "—"))), /* @__PURE__ */ h("p", null, l("可见窗口内的并行时间", "Parallel time in visible window"), " · ", duration === null ? "—" : formatDuration(duration))), recentChanges && /* @__PURE__ */ h("details", { onToggle: (e) => setEvent(e.currentTarget.open ? { id: "changes" + recentChanges.seq, ref: { sessionId: rootId, seq: recentChanges.seq, kind: "changes" } } : null) }, /* @__PURE__ */ h("summary", null, l("最近一轮工作区变更", "Latest workspace changes")), event && /* @__PURE__ */ h(Evidence, { ...ui, rootId, item: event })), hasRead && /* @__PURE__ */ h("details", null, /* @__PURE__ */ h("summary", null, l("成员作业及历史阶段", "Jobs and prior phases")), model.nodes.map((n) => /* @__PURE__ */ h(Jobs, { node: n, key: n.id })))), view === "tasks" && /* @__PURE__ */ h(Tasks, { ui, selected, select }), view === "results" && /* @__PURE__ */ h(Results, { ui, items: deliveries }), view === "graph" && /* @__PURE__ */ h(React.Fragment, null, /* @__PURE__ */ h(GraphStage, { ...stage, rootId, tr, now: time, mode, reducedMotion: reduced || !connected, selectedNodeId: member, onSelectNode: (id) => {
      setThread(null);
      setMember(id);
    }, onThread: (edge) => {
      setThread(edge);
      setMember(null);
    } }), thread && /* @__PURE__ */ h("div", { className: "ca-evidence" }, /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => setThread(null) }, l("关闭往来", "Close thread")), stage.signals.filter((s) => s.ref && (s.actorId === thread.from && s.targetId === thread.to || s.actorId === thread.to && s.targetId === thread.from)).reverse().map((s) => /* @__PURE__ */ h("button", { className: "ca-task", key: s.id, onClick: () => {
      navigate("records");
      setEvent(s);
    } }, describeSignal(s, stage.nodeMap, tr), " · ", formatClock(s.at)))), current && /* @__PURE__ */ h(
      Inspector,
      {
        key: current.id,
        node: current,
        tasks: stage.tasks,
        signals: stage.signals,
        map: stage.nodeMap,
        tr,
        now: time,
        openChild: replay ? null : (id) => openChild(id, current.parentId),
        onClose: () => setMember(null),
        onSelectNode: setMember,
        onSelectTask: toTask
      }
    ), current && /* @__PURE__ */ h("div", { className: "ca-evidence" }, stage.signals.filter((s) => s.ref && (s.actorId === member || s.targetId === member)).slice(-6).reverse().map((s) => /* @__PURE__ */ h("button", { className: "ca-task", key: s.id, onClick: () => {
      navigate("records");
      setEvent(s);
    } }, describeSignal(s, stage.nodeMap, tr), " · ", formatClock(s.at))))), view === "records" && /* @__PURE__ */ h(React.Fragment, null, event && /* @__PURE__ */ h("article", null, /* @__PURE__ */ h("div", { className: "ca-line" }, /* @__PURE__ */ h("b", null, describeSignal(event, stage.nodeMap, tr)), /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => setEvent(null) }, l("关闭", "Close"))), event.ref && /* @__PURE__ */ h(Evidence, { ...ui, rootId, item: event, key: event.id }), event.task && /* @__PURE__ */ h("button", { className: "ca-link", onClick: () => toTask(event.taskId) }, event.taskId, " →"), open(stage.nodeMap.get(event.actorId))), /* @__PURE__ */ h(
      TimelineDock,
      {
        signals: stage.signals,
        allSignals: history.signals,
        map: stage.nodeMap,
        tr,
        mode,
        cursorAt: cut,
        bounds: { min, max },
        liveEdge: max,
        playing,
        visible,
        onScrub: scrub,
        onLive: reset,
        onTogglePlay: () => {
          if (playing) play(false);
          else {
            scrub(!replay || cut >= max ? min : cut);
            play(true);
          }
        },
        speed,
        onSpeed: setSpeed,
        onSelectSignal: setEvent
      }
    ), !replay && /* @__PURE__ */ h(Earlier, { ui })), cropped && /* @__PURE__ */ h("p", null, l("仅展示近期记录，窗口外的状态可能不完整。", "Recent history only. Earlier state may be incomplete."))));
  }
  function Jobs({ node }) {
    const jobs = /* @__PURE__ */ new Map(), phases = /* @__PURE__ */ new Map();
    for (const j of node.lens?.jobs ?? []) jobs.set(j.id, j);
    for (const w of node.lens?.workflows ?? []) {
      const id = JSON.stringify([w.run, w.member]);
      phases.set(id, { label: w.label || phases.get(id)?.label || w.run, status: w.outcome || "—" });
    }
    return [...jobs, ...phases].map(([id, item]) => /* @__PURE__ */ h("p", { key: id }, node.fullName, " · ", item.label, " · ", item.status));
  }
  const internals = {
    diagnose,
    dependencies,
    deliveriesFor,
    parallelTime,
    TAB_ID,
    TAB_KIND,
    STRINGS,
    ATLAS_CSS,
    translator,
    languageFromEnvironment,
    formatDuration,
    formatTokens,
    formatClock,
    formatTaskId,
    tokenTotal,
    colorFor,
    statusFromOutcome,
    statusFromStopReason,
    activityText,
    statusLabel,
    nodeElapsed,
    resolveRootId,
    collectRefreshTargets,
    normalizeTask,
    annotateOverlaps,
    scopesIntersect,
    taskActionOf,
    buildAtlasModel,
    deriveReplay,
    compareSignals,
    computeStats,
    layoutTree,
    lineagePath,
    messagePath,
    describeSignal,
    signalCategory,
    signalIcon,
    actorName,
    outcomeLabel,
    EmptyState,
    GraphStage,
    Inspector,
    TaskBoard,
    TimelineDock,
    AtlasRoot
  };
  return {
    name: "collab-atlas",
    inject: ["slots", "sessions", "sidebarRightTabs", "sidebarRight", "connection", "uiSession", "uiSession:sessionStatus"],
    internals,
    apply(ctx) {
      const t = translator(languageFromEnvironment());
      const inFlight = /* @__PURE__ */ new Set();
      const queue = [];
      let active = 0, disposed = false;
      const pump = () => {
        while (!disposed && active < 3 && queue.length) {
          const id = queue.shift();
          active++;
          Promise.resolve().then(() => ctx.sessions.refreshProjections(id)).catch(() => {
          }).finally(() => {
            inFlight.delete(id);
            active--;
            pump();
          });
        }
      };
      ctx.effect(() => () => {
        disposed = true;
        queue.length = 0;
      });
      const ensureProjections = (ids) => {
        for (const id of ids) {
          if (typeof id !== "string" || !id || inFlight.has(id)) continue;
          inFlight.add(id);
          queue.push(id);
        }
        pump();
      };
      const addressOf = (id) => {
        try {
          return ctx.sessions.subagentAddress(id);
        } catch (_error) {
          return void 0;
        }
      };
      const openChild = (id, parentId) => {
        try {
          const address = addressOf(id);
          if (!address || typeof address.parentSessionId !== "string" || typeof address.childSessionId !== "string") return false;
          if (address.childSessionId !== id || parentId && parentId !== address.parentSessionId || !["one-shot", "continuable"].includes(address.mode)) return false;
          const list = ctx.sessions.list?.getSnapshot();
          const child = list?.projectionsBySession?.[id];
          if (list && (child?.state !== "ready" || list.byId[id]?.formatStatus === "migration-required" || child.values?.subagent && child.values.subagent.mode !== address.mode)) return false;
          const url = `dsh-resource://subagentchat/session/${encodeURIComponent(address.childSessionId)}?parent=${encodeURIComponent(address.parentSessionId)}&mode=${encodeURIComponent(address.mode || "unknown")}`;
          ctx.sidebarRight.openResource(url, { kind: "subagentchat", preferNewPane: true });
          return true;
        } catch (_error) {
          return false;
        }
      };
      const statusSource = ctx.uiSession?.sessionStatus;
      const face = {
        sessionList: ctx.sessions.list,
        generation: ctx.connection?.generation,
        statusSource,
        async rpc(method, payload, signal) {
          const result = await ctx.connection.rpc.call("/collab-atlas-v2", method, payload, signal);
          if (!result.ok) throw Error(result.error?.code ?? "unavailable");
          return result.value;
        },
        addressOf,
        refreshProjections: ensureProjections,
        openChild
      };
      ctx.effect(() => ctx.sidebarRightTabs.register({
        id: TAB_ID,
        kind: TAB_KIND,
        priority: "extension",
        title: () => t("tab.title"),
        guide: [{
          id: "open",
          order: 70,
          title: () => t("tab.title"),
          description: () => t("tab.description")
        }]
      }), "collab-atlas: sidebar tab type");
      ctx.inject?.(["sessionPanelActivities"], (scope) => {
        scope.effect(() => scope.sessionPanelActivities.register({
          id: "collab-atlas-alerts",
          order: 260,
          title: () => t("tab.title"),
          observe(sessionId) {
            let last, rows = [];
            const onClick = () => ctx.sidebarRight.openTabIn(sessionId, TAB_KIND);
            return {
              subscribe(listener) {
                const off = ctx.sessions.list.subscribe(listener);
                const stop = statusSource?.subscribe(listener);
                const dispose = ctx.connection?.generation?.subscribe(listener);
                return () => {
                  off();
                  stop?.();
                  dispose?.();
                };
              },
              getSnapshot() {
                const list = ctx.sessions.list.getSnapshot();
                const root = resolveRootId(sessionId, addressOf);
                if (ctx.connection?.generation && !ctx.connection.generation.getSnapshot()) {
                  if (last !== "") {
                    last = "";
                    rows = [];
                  }
                  return rows;
                }
                const alerts = diagnose(buildAtlasModel(list, root, statusSource?.getSnapshot()), Date.now()).filter((a) => a.rule === "failure" && a.tasks.length);
                const key = alerts.map((a) => a.key).join("|");
                if (last !== key) {
                  last = key;
                  rows = alerts.length ? [{
                    id: "issues",
                    status: "attention",
                    time: alerts[0].at,
                    text: alerts[0].node.fullName + " · " + outcomeLabel(alerts[0].node.outcome, t),
                    action: { kind: "goto", onClick }
                  }] : [];
                }
                return rows;
              }
            };
          }
        }));
      });
      ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
        name: "sidebar.right.pane.tab",
        key: TAB_ID,
        inject: () => face
      }, AtlasRoot));
    }
  };
} });
