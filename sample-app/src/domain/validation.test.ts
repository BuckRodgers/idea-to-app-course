import { describe, expect, it } from 'vitest'
import type { NewBooking } from './booking'
import { isValid, validateBooking } from './validation'

const NOW = new Date(2027, 0, 10, 12, 0) // 10 Jan 2027, local time

const VALID: NewBooking = {
  name: 'Sam Rivera',
  email: 'sam@example.com',
  date: '2027-01-11',
  time: '10:00',
  notes: '',
}

describe('validateBooking', () => {
  it('accepts a complete booking', () => {
    expect(isValid(validateBooking(VALID, NOW))).toBe(true)
  })

  it('accepts a booking for today', () => {
    expect(validateBooking({ ...VALID, date: '2027-01-10' }, NOW).date).toBeUndefined()
  })

  it('rejects a missing or one-letter name', () => {
    expect(validateBooking({ ...VALID, name: ' ' }, NOW).name).toBeDefined()
    expect(validateBooking({ ...VALID, name: 'S' }, NOW).name).toBeDefined()
  })

  it('rejects an invalid email', () => {
    expect(validateBooking({ ...VALID, email: 'sam@' }, NOW).email).toBeDefined()
  })

  it('rejects a date in the past', () => {
    expect(validateBooking({ ...VALID, date: '2027-01-09' }, NOW).date).toBe('That date is in the past.')
  })

  it('rejects a time that is not one of the slots', () => {
    expect(validateBooking({ ...VALID, time: '03:00' }, NOW).time).toBeDefined()
  })

  it('rejects notes that are too long', () => {
    expect(validateBooking({ ...VALID, notes: 'x'.repeat(501) }, NOW).notes).toBeDefined()
  })
})
