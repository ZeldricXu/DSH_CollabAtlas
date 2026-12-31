/**
 * Host half of Collaboration View.
 *
 * The only host operation is a read-only, owner-authenticated snapshot of the
 * current Session's collaboration tree. Nothing here writes a Session, changes
 * a model request, or talks to an Agent. The browser half owns presentation.
 */
import { AtlasError, AtlasReader, CHANNEL } from './lib/atlas.js'

export const name = 'dsh-collab-atlas'

function failure(code, message) {
  return { ok: false, error: { code, message, details: {} } }
}

function publicError(error) {
  if (error instanceof AtlasError) return failure(error.code, error.message)
  return failure('collab-atlas/read-failed', error instanceof Error ? error.message : 'Unable to read collaboration data.')
}

function validRequest(payload) {
  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) return false
  if (typeof payload.sessionId !== 'string' || payload.sessionId.length === 0 || payload.sessionId.length > 512) return false
  if (payload.revision !== undefined && payload.revision !== null
    && (typeof payload.revision !== 'string' || payload.revision.length > 128)) return false
  return true
}

/**
 * Mount the read-only RPC carrier for this plugin.
 * @param {import('@deepseek-ai/cordis').Context} ctx Host plugin context.
 */
export function apply(ctx) {
  const reader = new AtlasReader(ctx)
  ctx.inject(['connection', 'webServer'], (scope) => {
    // rpc.handle installs its route as an effect owned by this scope, so unload
    // removes the route and no timer, listener, or Session reference survives.
    scope.connection.rpc.handle(CHANNEL, async (method, payload, signal, peer) => {
      // This is a viewing surface for the local owner, never a second API.
      if (peer?.principal?.kind !== 'owner') {
        return failure('collab-atlas/forbidden', 'Collaboration View is only available to the session owner.')
      }
      if (method !== 'snapshot') {
        return failure('collab-atlas/unsupported-method', 'The collaboration view is read-only.')
      }
      if (!validRequest(payload)) {
        return failure('collab-atlas/invalid-request', 'A session id is required to read collaboration data.')
      }
      try {
        signal.throwIfAborted()
        const value = await reader.snapshot(payload.sessionId, payload.revision ?? null, signal)
        return { ok: true, value }
      } catch (error) {
        if (signal.aborted) throw error
        return publicError(error)
      }
    })
  })
}
