import { logger } from './logger'

/**
 * Recovering from "stale tabs" after a deploy (course Module 17).
 *
 * Each build gives JavaScript files new hashed names (index-a1b2.js). A visitor
 * who opened the site BEFORE a deploy still has the old page, which may then ask
 * for an old file that no longer exists. Vite fires `vite:preloadError` when that
 * happens. Instead of showing an error, reload ONCE to get the new version.
 * A sessionStorage flag stops an endless reload loop if something else is wrong.
 */
export const RELOAD_FLAG = 'slotsnap.reloadedAfterDeploy'

export function installStaleDeployRecovery(reload: () => void = () => window.location.reload()): () => void {
  const onPreloadError = (event: Event) => {
    if (window.sessionStorage.getItem(RELOAD_FLAG)) {
      logger.error('deploy.stale_chunk_after_reload') // still broken: let the ErrorBoundary show
      return
    }
    window.sessionStorage.setItem(RELOAD_FLAG, '1')
    logger.warn('deploy.stale_chunk_reloading')
    event.preventDefault()
    reload()
  }
  window.addEventListener('vite:preloadError', onPreloadError)
  return () => window.removeEventListener('vite:preloadError', onPreloadError)
}

/** Call once the app has started properly, so a later deploy can recover again. */
export function markStartupSucceeded(): void {
  window.sessionStorage.removeItem(RELOAD_FLAG)
}
