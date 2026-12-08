import type { Booking } from '../domain/booking'

interface LocalModeBannerProps {
  bookings: Booking[]
}

/** Route C warning. Local storage is fine for testing, risky for real customers. */
export function LocalModeBanner({ bookings }: LocalModeBannerProps) {
  function exportBookings() {
    const blob = new Blob([JSON.stringify(bookings, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `slotsnap-bookings-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div role="note" className="border-b border-amber-300 bg-amber-50 text-amber-900">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-sm">
        <p className="max-w-3xl">
          <strong>⚠️ Local mode:</strong> bookings are saved only in this browser on this device.
          Clearing browser data deletes them, and your clients' bookings never reach you.
        </p>
        <button type="button" onClick={exportBookings}
          className="rounded-md border border-amber-400 bg-white px-3 py-1 font-medium hover:bg-amber-100">
          Export backup (.json)
        </button>
      </div>
    </div>
  )
}
