/** Metadata projection plus owner-only, on-demand evidence. */
import { CHANNEL, handler } from './src/host/evidence.js'
import { createCollabLensProjection } from './src/host/projection.js'

export const name = 'collab-atlas'
export const inject = ['sessionProjections']

/**
 * Register the per-Session collaboration lens projection.
 * @param ctx Host plugin context (injected with `sessionProjections`).
 * @returns completion once the projection is registered.
 */
export async function apply(ctx) {
  await ctx.sessionProjections.register(createCollabLensProjection())
  ctx.inject(['connection','webServer'], scope => {
    scope.connection.rpc.handle(CHANNEL, handler(scope))
  })
}
