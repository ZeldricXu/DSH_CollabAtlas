import {createRequire} from 'node:module'
import {makeFixture} from '../test/helpers/fixture.mjs'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PW_LIB || 'playwright')
fs.mkdirSync('.lab',{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true})
try{
 const page=await browser.newPage({locale:'zh-CN',viewport:{width:390,height:850}})
 page.setDefaultTimeout(3000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message)})
 page.on('console',m=>{if(['warning','error'].includes(m.type())) {console.log('console',m.text().slice(0,200));errors.push(m.text())}})
 await page.route('http://localhost:38179/**',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html lang="zh"><title>Atlas QA</title><style>body{margin:0;font-family:"Microsoft Yahei"}#root{height:100vh}</style><div id="root"></div></html>'}))
 await page.goto('http://localhost:38179/')
 console.log(page.url(), await page.title())
 await page.context().grantPermissions(['clipboard-read','clipboard-write'])
 const bun=await build({stdin:{contents:"import React from 'react';import {createRoot} from 'react-dom/client';window.__ModuleLoader__={load:d=>window.plugin=d.factory(()=>React)};window.root=createRoot(document.querySelector('#root'));window.React=React",resolveDir:process.cwd()},bundle:true,write:false})
 await page.addScriptTag({content:bun.outputFiles[0].text})
 await page.addScriptTag({path:'client.js'})
 const {list}=makeFixture()
 const base=Date.now()-473000
 const root=list.projectionsBySession.root.values
 for(const {values:v} of Object.values(list.projectionsBySession)){
   for(const n of v.subagentCatalog)n.createdAt+=base
   const lens=v.collabLens
   for (const k of ['lastAt','outcomeAt','runningSince','lastTextAt'])if(lens[k])lens[k]+=base
   if(lens.tool)lens.tool.since+=base
   for(const e of [...lens.inbox,...lens.taskLog,...lens.recent])e.at+=base
 }
 for(const id of ['checker','builder'])list.projectionsBySession[id].values.collabLens.lastAt=Date.now()
 root.collabLens.inbox.find(r=>r.senderSessionId==='reviewer' && r.kind==='subagent-settled').stopReason='max-tokens'
 const ts=root.agentTeam.tasks
 ts.forEach((t,i)=>t.subject=['接口校验','集成测试','边界条件验证','更新接口文档','异常处理审查'][i])
 Object.assign(ts[4],{status:'in_progress'})
 Object.assign(ts[1],{blockedBy:['task-5'],ready:false})
 root.subagentCatalog.find(e=>e.id==='builder').label='补充接口文档及错误码说明'
 list.projectionsBySession.reviewer.values.subagentCatalog[0].label='回归验证异常参数'
 await page.evaluate(list=>{
   const state={getSnapshot:()=>list,subscribe:()=>()=>{}}
   const rpc=async(method,payload)=>{const value={text:'已完成接口校验，12 项测试通过。',next:null}
     if(method==='getPreviews')return payload.refs.map(ref=>ref.sender==='reviewer'?{text:'输出达到上限。',note:'notice',next:null}:value)
     if(method==='listHistory')return {items:[],next:null}
     return value}
   const Component=plugin.internals.AtlasRoot
   window.render=(id='root',visible=true)=>root.render(React.createElement(Component,{sessionId:id,sessionList:state,rpc,openChild:id=>{window.last=id;return true},useTabInfo:()=>({tab:{visible}}),refreshProjections:()=>{}}))
   render()
 },list)
 const btn=(name)=>page.getByRole('button',{name,exact:true})
 await btn('概览').waitFor()
 await page.waitForTimeout(300)
 console.log((await page.locator('body').innerText()).slice(0,245))
 await page.screenshot({path:'.lab/overview.png'})
 await page.locator('.ca-danger').getByText('打开会话').click()
 assert.equal(await page.evaluate(()=>window.last),'reviewer')
 await page.locator('.ca-danger').getByText('查看依赖').click()
 await page.locator('.ca-detail').getByText(/异常处理审查/).first().waitFor()
 await btn('依赖图').click()
 await page.locator('.ca-level').first().waitFor()
 await btn('成果').click()
 await btn('复制结果').first().click()
 assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/12 项/)
 await page.getByRole('checkbox').first().check()
 await page.getByText('预览报告',{exact:false}).click()
 assert.match(await page.locator('textarea').inputValue(),/协作记录/)
 await btn('查看原文').first().click()
 await page.locator('.ca-body').first().waitFor()
 await btn('记录').click()
 await page.locator('[data-signal-kind=message]').first().click()
 await page.locator('.ca-body').first().waitFor()
 await page.getByRole('slider').press('Home')
 await page.locator('[data-atlas-mode=paused]').waitFor()
 await btn('回到实时').first().click()
 await btn('关系').click()
 assert.equal(await page.locator('.dsh-atlas-node').count(),5)
 await page.locator('.dsh-atlas-edge-message').first().press('Enter')
 await btn('关闭往来').waitFor()
 await btn('关闭往来').click()
 await page.locator('.dsh-atlas-node[data-node-id=builder]').click()
 await page.locator('.dsh-atlas-inspector').waitFor()
 await page.setViewportSize({width:640,height:870})
 await page.screenshot({path:'.lab/map.png'})
 await page.evaluate(()=>document.body.setAttribute('data-ds-dark-theme',''))
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.setViewportSize({width:320,height:720})
 for(const tab of ['任务','关系','记录','成果','概览']){
   await btn(tab).click()
   const width=await page.locator('.ca-scroll').evaluate(el=>el.scrollWidth-el.clientWidth)
   console.log(tab,'overflow',width)
   assert.ok(width<=1)
 }
 await page.screenshot({path:'.lab/dark.png'})
 await page.evaluate(()=>render('root',false))
 await page.evaluate(()=>render('root',true))
 await page.evaluate(()=>render('blank'))
 await page.locator('.dsh-atlas-empty').waitFor()
 assert.ok(!(await page.locator('body').innerText()).includes('reviewer'))
 assert.deepEqual(errors,[])
 console.log('QA passed')
}finally{await browser.close()}
