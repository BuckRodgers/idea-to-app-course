/**
 * Development helper: open http://localhost:5173/?crash to see the ErrorBoundary.
 * The check on import.meta.env.DEV means this can never fire in production.
 */
export function CrashTest() {
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('crash')) {
    throw new Error('Test crash triggered with ?crash')
  }
  return null
}
