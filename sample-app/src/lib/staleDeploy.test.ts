import { afterEach, describe, expect, it, vi } from 'vitest'
import { RELOAD_FLAG, installStaleDeployRecovery, markStartupSucceeded } from './staleDeploy'

function firePreloadError(): Event {
  const event = new Event('vite:preloadError', { cancelable: true })
  window.dispatchEvent(event)
  return event
}

describe('stale deploy recovery', () => {
  let uninstall: () => void = () => {}

  afterEach(() => {
    uninstall()
    window.sessionStorage.clear()
  })

  it('reloads once when an old file is missing after a deploy', () => {
    const reload = vi.fn()
    uninstall = installStaleDeployRecovery(reload)

    const event = firePreloadError()

    expect(reload).toHaveBeenCalledOnce()
    expect(event.defaultPrevented).toBe(true)
  })

  it('does not reload in a loop if the file is still missing', () => {
    const reload = vi.fn()
    uninstall = installStaleDeployRecovery(reload)

    firePreloadError()
    firePreloadError()

    expect(reload).toHaveBeenCalledOnce()
  })

  it('can recover again after a successful start-up', () => {
    const reload = vi.fn()
    uninstall = installStaleDeployRecovery(reload)

    firePreloadError()
    markStartupSucceeded()
    expect(window.sessionStorage.getItem(RELOAD_FLAG)).toBeNull()
    firePreloadError()

    expect(reload).toHaveBeenCalledTimes(2)
  })
})
