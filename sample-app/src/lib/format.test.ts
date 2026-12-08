import { describe, expect, it } from 'vitest'
import { formatBookingDate } from './format'

describe('formatBookingDate', () => {
  it('formats an ISO date for people', () => {
    expect(formatBookingDate('2026-12-15', 'en-GB')).toBe('Tue, 15 Dec 2026')
  })

  it('returns the input unchanged when it is not a date', () => {
    expect(formatBookingDate('soon', 'en-GB')).toBe('soon')
  })
})
