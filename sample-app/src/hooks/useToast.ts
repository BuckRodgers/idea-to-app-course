import { useCallback, useState } from 'react'
import type { ToastMessage } from '../components/Toast'

/** Holds the current toast and gives stable functions to show/dismiss it. */
export function useToast() {
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const showToast = useCallback((kind: ToastMessage['kind'], text: string) => {
    setToast({ id: Date.now(), kind, text })
  }, [])
  const dismissToast = useCallback(() => setToast(null), [])
  const showError = useCallback((text: string) => showToast('error', text), [showToast])

  return { toast, showToast, showError, dismissToast }
}
