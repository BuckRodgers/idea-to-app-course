import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { LIMITS, TIME_SLOTS, toLocalISODate, type NewBooking } from './booking'
import { validateBooking } from './validation'

/**
 * Property-based tests (course Module 12): instead of a few hand-picked
 * examples, each rule must hold for HUNDREDS of generated inputs. When one
 * fails, fast-check shrinks it to the smallest input that breaks the rule.
 */
const NOW = new Date(2027, 0, 10, 12, 0)
const TODAY = toLocalISODate(NOW)

const valid = (overrides: Partial<NewBooking>): NewBooking => ({
  name: 'Sam Rivera',
  email: 'sam@example.com',
  date: '2027-01-11',
  time: '10:00',
  notes: '',
  ...overrides,
})

const letter = fc.constantFrom(...'abcdefghij'.split(''))
const lettersOfLength = (minLength: number, maxLength: number) => fc.string({ unit: letter, minLength, maxLength })

describe('validateBooking properties', () => {
  it('accepts every name whose trimmed length is within the limits', () => {
    fc.assert(
      fc.property(lettersOfLength(LIMITS.nameMin, LIMITS.nameMax), (name) => {
        expect(validateBooking(valid({ name: `  ${name}  ` }), NOW).name).toBeUndefined()
      }),
      // Random lengths rarely hit the exact limits, so always try them.
      { examples: [['a'.repeat(LIMITS.nameMin)], ['a'.repeat(LIMITS.nameMax)]] },
    )
  })

  it('rejects every name longer than the maximum', () => {
    fc.assert(
      fc.property(lettersOfLength(LIMITS.nameMax + 1, LIMITS.nameMax * 3), (name) => {
        expect(validateBooking(valid({ name }), NOW).name).toBeDefined()
      }),
      { examples: [['a'.repeat(LIMITS.nameMax + 1)]] }, // always try the boundary
    )
  })

  it('rejects every time that is not one of the offered slots', () => {
    fc.assert(
      fc.property(fc.string().map((t) => ((TIME_SLOTS as readonly string[]).includes(t) ? `${t}!` : t)), (time) => {
        expect(validateBooking(valid({ time }), NOW).time).toBeDefined()
      }),
    )
  })

  it('rejects every past date and accepts today and every future date', () => {
    const day = fc.integer({ min: -3650, max: 3650 })
    fc.assert(
      fc.property(day, (offset) => {
        const date = toLocalISODate(new Date(2027, 0, 10 + offset, 12, 0))
        const error = validateBooking(valid({ date }), NOW).date
        if (date < TODAY) expect(error).toBe('That date is in the past.')
        else expect(error).toBeUndefined()
      }),
      { examples: [[-1], [0], [1]] },
    )
  })

  it('accepts notes up to the limit and rejects anything longer', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: LIMITS.notesMax * 2 }), (length) => {
        const error = validateBooking(valid({ notes: 'x'.repeat(length) }), NOW).notes
        if (length <= LIMITS.notesMax) expect(error).toBeUndefined()
        else expect(error).toBeDefined()
      }),
      { examples: [[LIMITS.notesMax], [LIMITS.notesMax + 1]] },
    )
  })

  it('never crashes, whatever text arrives in any field', () => {
    fc.assert(
      fc.property(fc.string(), fc.string(), fc.string(), fc.string(), fc.string(), (name, email, date, time, notes) => {
        expect(() => validateBooking({ name, email, date, time, notes }, NOW)).not.toThrow()
      }),
    )
  })
})
