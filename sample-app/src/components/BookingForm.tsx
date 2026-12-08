import { useEffect, useState, type FormEvent } from 'react'
import type { BookingRepository } from '../data/bookingRepository'
import { SlotTakenError, TIME_SLOTS, toLocalISODate, type Booking, type NewBooking } from '../domain/booking'
import { isValid, validateBooking, type BookingErrors } from '../domain/validation'

const EMPTY_FORM: NewBooking = { name: '', email: '', date: '', time: '', notes: '' }

interface BookingFormProps {
  repository: BookingRepository
  onBooked: (booking: Booking) => void
  onError: (message: string) => void
}

export function BookingForm({ repository, onBooked, onError }: BookingFormProps) {
  const [values, setValues] = useState<NewBooking>(EMPTY_FORM)
  const [errors, setErrors] = useState<BookingErrors>({})
  const [takenTimes, setTakenTimes] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [today] = useState(() => toLocalISODate(new Date()))

  // When the date changes, ask the repository which times are already taken.
  useEffect(() => {
    if (!values.date) return
    let isCurrent = true
    repository
      .takenTimes(values.date)
      .then((times) => {
        if (isCurrent) setTakenTimes(times)
      })
      .catch(() => onError('Could not load available times.'))
    return () => {
      isCurrent = false
    }
  }, [values.date, repository, onError])

  function update<K extends keyof NewBooking>(field: K, value: NewBooking[K]) {
    setValues((previous) => ({ ...previous, [field]: value }))
    // Bug fix: a stale error next to a corrected field confuses people.
    // Clear just this field's error; the others stay until they are fixed.
    setErrors((previous) => {
      if (!previous[field]) return previous
      const { [field]: _removed, ...rest } = previous
      return rest
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validateBooking(values)
    setErrors(validationErrors)
    if (!isValid(validationErrors)) return

    setIsSubmitting(true)
    try {
      const booking = await repository.create(values)
      setValues(EMPTY_FORM)
      setTakenTimes([])
      onBooked(booking)
    } catch (error) {
      if (error instanceof SlotTakenError) {
        setErrors({ time: error.message })
      } else {
        onError('Something went wrong saving your booking. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (field: keyof NewBooking) =>
    `mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-brand-500 focus:outline-none ${
      errors[field] ? 'border-rose-500' : 'border-slate-300'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl bg-white p-6 shadow-md">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">Your name</label>
        <input id="name" autoComplete="name" className={inputClass('name')} value={values.name}
          onChange={(e) => update('name', e.target.value)}
          aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
        <FieldError id="name-error" message={errors.name} />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">Email</label>
        <input id="email" type="email" autoComplete="email" className={inputClass('email')} value={values.email}
          onChange={(e) => update('email', e.target.value)}
          aria-invalid={Boolean(errors.email)} aria-describedby="email-error" />
        <FieldError id="email-error" message={errors.email} />
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium">Date</label>
        <input id="date" type="date" min={today} className={inputClass('date')}
          value={values.date}
          onChange={(e) => {
            update('date', e.target.value)
            update('time', '')
          }}
          aria-invalid={Boolean(errors.date)} aria-describedby="date-error" />
        <FieldError id="date-error" message={errors.date} />
      </div>

      <fieldset>
        <legend className="block text-sm font-medium">Time</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {TIME_SLOTS.map((slot) => {
            const isTaken = Boolean(values.date) && takenTimes.includes(slot)
            const isSelected = values.time === slot
            // UX fix (step 4): only TAKEN slots are struck through. Before a date is
            // picked the slots are simply faded, so they don't look "fully booked".
            return (
              <button key={slot} type="button" disabled={isTaken || !values.date}
                onClick={() => update('time', slot)}
                aria-pressed={isSelected}
                aria-label={isTaken ? `${slot} (taken)` : slot}
                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                  isSelected
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-slate-300 bg-white hover:border-brand-500'
                } disabled:cursor-not-allowed disabled:opacity-40 ${isTaken ? 'line-through' : ''}`}
              >
                {slot}
              </button>
            )
          })}
        </div>
        {!values.date && <p className="mt-1 text-xs text-slate-500">Pick a date first.</p>}
        <FieldError id="time-error" message={errors.time} />
      </fieldset>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium">
          Notes <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <textarea id="notes" rows={3} className={inputClass('notes')} value={values.notes}
          onChange={(e) => update('notes', e.target.value)} aria-describedby="notes-error" />
        <FieldError id="notes-error" message={errors.notes} />
      </div>

      <button type="submit" disabled={isSubmitting}
        className="w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
        {isSubmitting ? 'Booking…' : 'Confirm booking'}
      </button>
    </form>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1 text-sm text-rose-600">
      {message}
    </p>
  )
}
