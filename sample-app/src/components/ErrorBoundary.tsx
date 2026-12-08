import { Component, type ErrorInfo, type ReactNode } from 'react'
import { logger } from '../lib/logger'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
  copied: boolean
}

/**
 * Catches crashes in any component below it and shows a friendly screen
 * instead of a blank white page. (React still needs a class for this.)
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, copied: false }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('ui.crash', {
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
    })
  }

  private copyDetails = async () => {
    const details = JSON.stringify(
      { url: window.location.href, userAgent: navigator.userAgent, log: logger.recentEntries() },
      null,
      2,
    )
    try {
      await navigator.clipboard.writeText(details)
      this.setState({ copied: true })
    } catch {
      logger.warn('ui.copy_details_failed')
    }
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div role="alert" className="mx-auto mt-24 max-w-md rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
        <p className="text-4xl" aria-hidden="true">😵</p>
        <h1 className="mt-3 text-xl font-bold text-rose-900">Something went wrong</h1>
        <p className="mt-2 text-sm text-rose-800">
          Sorry about that. Reloading usually fixes it. If it keeps happening, copy the details
          and send them to us.
        </p>
        <p className="mt-3 rounded bg-white/70 px-3 py-2 font-mono text-xs text-rose-900">
          {this.state.error.message}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={() => window.location.reload()}
            className="rounded-lg bg-rose-600 px-4 py-2 font-medium text-white hover:bg-rose-700">
            Reload page
          </button>
          <button type="button" onClick={this.copyDetails}
            className="rounded-lg border border-rose-300 bg-white px-4 py-2 font-medium text-rose-700 hover:bg-rose-100">
            {this.state.copied ? 'Copied ✓' : 'Copy details'}
          </button>
        </div>
      </div>
    )
  }
}
