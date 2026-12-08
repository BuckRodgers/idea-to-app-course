import { BookingForm } from '../components/BookingForm'
import { BookingsPanel } from '../components/BookingsPanel'
import { CrashTest } from '../components/CrashTest'
import { Features } from '../components/landing/Features'
import { Hero } from '../components/landing/Hero'
import { SiteFooter } from '../components/landing/SiteFooter'
import { SiteHeader } from '../components/landing/SiteHeader'
import { LocalModeBanner } from '../components/LocalModeBanner'
import { OwnerLoginNote } from '../components/OwnerLoginNote'
import { Toast } from '../components/Toast'
import type { BookingRepository } from '../data/bookingRepository'
import type { Booking } from '../domain/booking'
import { useBookings } from '../hooks/useBookings'
import { useToast } from '../hooks/useToast'
import type { DataBackend } from '../lib/config'
import { formatBookingDate } from '../lib/format'
import { describeError, logger } from '../lib/logger'

interface HomePageProps {
  repository: BookingRepository
  backend: DataBackend
}

export function HomePage({ repository, backend }: HomePageProps) {
  const isLocal = backend === 'local'
  const { toast, showToast, showError, dismissToast } = useToast()
  const { bookings, refresh } = useBookings(repository, isLocal, showError)

  async function handleBooked(booking: Booking) {
    logger.info('booking.created', { date: booking.date, time: booking.time }) // no personal data
    showToast('success', `Booked! See you on ${formatBookingDate(booking.date)} at ${booking.time}.`)
    await refresh()
  }

  async function handleRemove(id: string) {
    try {
      await repository.remove(id)
      showToast('success', 'Booking cancelled.')
      await refresh()
    } catch (error) {
      logger.error('booking.remove_failed', describeError(error))
      showError('Could not cancel that booking.')
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <CrashTest />
      {isLocal && <LocalModeBanner bookings={bookings} />}
      <SiteHeader />

      <main>
        <Hero />
        <Features />

        <section id="book" className="bg-slate-50">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">Book a session</h2>
            <div className="grid items-start gap-8 md:grid-cols-[3fr_2fr]">
              <BookingForm repository={repository} onBooked={handleBooked} onError={showError} />
              {isLocal ? (
                <BookingsPanel bookings={bookings} onRemove={handleRemove} />
              ) : (
                <OwnerLoginNote backend={backend} />
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  )
}
