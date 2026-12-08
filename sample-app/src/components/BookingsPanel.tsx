import type { Booking } from '../domain/booking'
import { formatBookingDate } from '../lib/format'

interface BookingsPanelProps {
  bookings: Booking[]
  onRemove: (id: string) => void
}

/**
 * Owner view. In this demo anyone can see it because data is only in YOUR browser.
 * With a real database this must sit behind a login (Modules 10a/10b).
 */
export function BookingsPanel({ bookings, onRemove }: BookingsPanelProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="font-semibold text-slate-900">Upcoming bookings</h3>
      <p className="text-xs text-slate-500">Owner view (demo)</p>
      {bookings.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No bookings yet. Make one with the form.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {bookings.map((b) => (
            <li key={b.id} className="flex items-start justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{b.name}</p>
                <p className="text-sm text-slate-600">
                  {formatBookingDate(b.date)} at {b.time}
                </p>
                <p className="text-xs text-slate-500">{b.email}</p>
              </div>
              <button type="button" onClick={() => onRemove(b.id)}
                className="text-sm text-rose-600 hover:underline"
                aria-label={`Cancel booking for ${b.name}`}>
                Cancel
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
