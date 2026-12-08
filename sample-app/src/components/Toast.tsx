import { useEffect } from 'react'

export type ToastKind = 'success' | 'error'

export interface ToastMessage {
  id: number
  kind: ToastKind
  text: string
}

const AUTO_DISMISS_MS = 4000

const KIND_STYLES: Record<ToastKind, string> = {
  success: 'bg-emerald-600',
  error: 'bg-rose-600',
}

interface ToastProps {
  toast: ToastMessage | null
  onDismiss: () => void
}

/** A small pop-up message in the corner that disappears by itself. */
export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(onDismiss, AUTO_DISMISS_MS)
    return () => window.clearTimeout(timer)
  }, [toast, onDismiss])

  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-xl px-4 py-3 text-white shadow-xl ${KIND_STYLES[toast.kind]}`}
    >
      <span>{toast.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="rounded px-1 text-white/80 hover:text-white"
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  )
}
