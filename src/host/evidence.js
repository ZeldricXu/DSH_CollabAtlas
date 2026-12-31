import { stripAgentPrefix, applyLensEvent, initialLensState } from './projection.js'

export const CHANNEL = '/collab-atlas-v2'
const validId = id => typeof id === 'string' && id.length > 0 && id.length <= 512
const validSeq = n => Number.isSafeInteger(n) && n >= 0
const reject = code => { throw Object.assign(new Error(code), {atlas:code}) }
const fail = code => ({ok:false,error:{code}})
const pageSize = 8000
const extractVisibleText = content => content.filter(b=>b?.type==='text' && typeof b.text==='string')
  .map(b=>b.text).join('\n').trim()

// Validate membership from server-owned headers AND the immediate parent's catalog.
// Cache observations only for this request. Never retain a live Session between calls.
function scopeFor(ctx, rootId, signal) {
  const sources = new Map()
  const service = name => ctx.get ? ctx.get(name) : ctx[name]
  async function source(id) {
    signal?.throwIfAborted()
    if (!validId(id)) reject('invalid')
    if (sources.has(id)) return sources.get(id)
    const live = service('sessions')?.get(id)
    const cold = live ? null : await service('sessionQuery')?.readSession(id)
    signal?.throwIfAborted()
    const header = live?.header ?? cold?.session
    if (!header || header.id !== id) reject('unavailable')
    const from = (live ?? cold).inheritedEventCount ?? 0
    const read = async (start,end) => {
      signal?.throwIfAborted()
      if (!validSeq(start) || start < from) reject('stale-ref')
      const rows = live ? await live.readEvents(start,end) : cold.events.slice(start,end)
      signal?.throwIfAborted()
      return rows
    }
    const value = {header,from,read,live,cold}
    sources.set(id,value)
    return value
  }
  return async id => {
    const original = await source(id)
    let current = original
    const seen = new Set()
    while (current.header.id !== rootId) {
      const {origin,parentSession,id:child} = current.header
      if (origin !== 'subagent' || seen.has(child) || seen.size >= 64) reject('forbidden')
      seen.add(child)
      current = await source(parentSession)
      const catalog = current.live?.projections?.values?.subagentCatalog
      const member = catalog ? catalog.find(n => n.id === child)
        : (await current.read(current.from)).find(e=> e.type==='subagent/catalog' && e.data.childId===child)?.data
      if (!['continuable','one-shot'].includes(member?.mode)) reject('forbidden')
    }
    if (current.header.origin === 'subagent') reject('forbidden')
    return original
  }
}

async function evidence(ctx, source, ref, preview) {
  const {sessionId,seq,index,kind,messageId,offset=0} = ref
  if (!validSeq(seq) || !validSeq(offset) || (index != null && !validSeq(index))) reject('invalid')
  const session = await source(sessionId)
  if (seq>=(session.live?.seq ?? session.cold?.events.length)) reject('stale-ref')
  const [event] = await session.read(seq,seq+1)
  if (event?.seq !== seq) reject('stale-ref')
  let text = '', note = null
  if (kind === 'changes' && event.type === 'workspace/changes') {
    const summary = ctx.get?.('workspaceChanges')?.summary(sessionId,seq)
    if (!summary || summary.turn !== event.data.turn) reject('unavailable')
    const files = summary.files.filter(f=>typeof f.path==='string' && !/^(?:\/|\\|[a-z]:)/i.test(f.path))
    return {total:summary.total, added:summary.added, deleted:summary.deleted, paths:files.map(f=>f.path)}
  }
  if (kind === 'output' && event.type === 'assistant/message') {
    const lens = session.live?.projections?.values?.collabLens ??
      session.cold?.events.reduce(applyLensEvent, initialLensState(session.header,session.from))
    if (lens?.lastOutput?.seq !== seq || session.header.origin !== 'subagent') reject('stale-ref')
    text = extractVisibleText(event.data.message.content)
    if (event.data.interrupted) note='interrupted'
  } else {
    const msg = event.type==='agent/inbox/spliced' && validSeq(index)
      ? event.data.inserted[index] : event.type==='user/message' && index==null ? event.data : null
    const expected = kind==='message' ? 'agent-message' : kind==='settled' ? 'subagent-settled' : null
    if (!expected || msg?.source?.kind !== expected || msg.id !== messageId ||
        msg.source.senderSessionId !== ref.sender) reject('stale-ref')
    const blocks = msg.content.filter(b=>b?.type==='text' && typeof b.text==='string')
    if (kind==='message') text = stripAgentPrefix(extractVisibleText(blocks))
    else {
      // Only an explicit closing marker makes a notification body a delivery.
      const marker = blocks[1]?.text
      if (marker==='Its closing message:') text = extractVisibleText(blocks.slice(2))
      else {
        note = marker?.startsWith('It sent you a message') ? 'omitted' : 'notice'
        text = extractVisibleText(blocks)
      }
    }
  }
  const limit = preview ? 180 : pageSize
  if (offset>text.length) reject('stale-ref')
  let end = Math.min(text.length,offset+limit)
  if (end<text.length && /[\uD800-\uDBFF]/.test(text[end-1])) end--
  return {text:text.slice(offset,end),note,next:end<text.length?end:null}
}

// Older, member-scoped records are requested only from the reader view.
// An exclusive upper bound keeps a page stable while new events arrive.
async function history(source, payload) {
  const {sessionId,before} = payload
  if (!validSeq(before)) reject('invalid')
  const session = await source(sessionId)
  if (before>(session.live?.seq ?? session.cold?.events.length)) reject('stale-ref')
  const start = Math.max(session.from,before-50)
  if (before<=session.from) return {items:[],next:null}
  const events = await session.read(start,before)
  const state = events.reduce(applyLensEvent,initialLensState(session.header,session.from))
  return {items:state.inbox.map(item=>({...item,sessionId})),next:start>session.from?start:null,partial:state.truncated}
}

export function handler(ctx) {
  return async (method,payload,signal,peer)=>{
    if (peer?.principal?.kind!=='owner') return fail('forbidden')
    if (!validId(payload?.rootId)) return fail('invalid')
    const source=scopeFor(ctx,payload.rootId,signal)
    try {
      if (method==='listHistory') return {ok:true,value:await history(source,payload)}
      if (method==='getEvidence') return {ok:true,value:await evidence(ctx,source,payload.ref,false)}
      if (method!=='getPreviews') return fail('unsupported')
      if (!Array.isArray(payload.refs) || payload.refs.length>8) return fail('invalid')
      const value=[]
      for (const ref of payload.refs) {
        try { value.push(await evidence(ctx,source,ref,true)) }
        catch { signal?.throwIfAborted(); value.push(null) }
      }
      return {ok:true,value}
    } catch (err) {
      if (signal?.aborted) throw err
      return fail(err.atlas ?? 'unavailable')
    }
  }
}
