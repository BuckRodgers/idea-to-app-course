import { LIMITS, TIME_SLOTS, toLocalISODate, type NewBooking } from './booking'

export type BookingErrors = Partial<Record<keyof NewBooking, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/**
 * Validates a booking. Returns an object of field -> message.
 * An empty object means the booking is valid.
 * `now` is a parameter so tests can control "today".
 */
export function validateBooking(input: NewBooking, now: Date = new Date()): BookingErrors {
  const errors: BookingErrors = {}
  const name = input.name.trim()

  if (name.length < LIMITS.nameMin) {
    errors.name = 'Please enter your name.'
  } else if (name.length > LIMITS.nameMax) {
    errors.name = `Name must be ${LIMITS.nameMax} characters or fewer.`
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!DATE_PATTERN.test(input.date)) {
    errors.date = 'Please choose a date.'
  } else if (input.date < toLocalISODate(now)) {
    errors.date = 'That date is in the past.'
  }

  if (!(TIME_SLOTS as readonly string[]).includes(input.time)) {
    errors.time = 'Please choose a time.'
  }

  if (input.notes.length > LIMITS.notesMax) {
    errors.notes = `Notes must be ${LIMITS.notesMax} characters or fewer.`
  }

  return errors
}

export function isValid(errors: BookingErrors): boolean {
  return Object.keys(errors).length === 0
}
