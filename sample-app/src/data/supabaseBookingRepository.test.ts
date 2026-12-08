import type { SupabaseClient } from '@supabase/supabase-js'
import { describe, expect, it, vi } from 'vitest'
import { SlotTakenError, type NewBooking } from '../domain/booking'
import { SupabaseBookingRepository } from './supabaseBookingRepository'

const INPUT: NewBooking = {
  name: 'Sam Rivera',
  email: 'Sam@Example.com',
  date: '2027-01-11',
  time: '10:00',
  notes: '',
}

/** A fake Supabase client: just enough of the API for these tests. */
function fakeClient(result: { error: { code: string; message: string } | null; data?: unknown }) {
  const insert = vi.fn().mockResolvedValue(result)
  const rpc = vi.fn().mockResolvedValue(result)
  const client = { from: vi.fn(() => ({ insert })), rpc } as unknown as SupabaseClient
  return { client, insert, rpc }
}

describe('SupabaseBookingRepository', () => {
  it('inserts a cleaned-up row and returns the booking', async () => {
    const { client, insert } = fakeClient({ error: null })
    const booking = await new SupabaseBookingRepository(client).create(INPUT)
    expect(booking.email).toBe('sam@example.com')
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ date: '2027-01-11', time: '10:00' }))
  })

  it('turns a unique-constraint error into SlotTakenError', async () => {
    const { client } = fakeClient({ error: { code: '23505', message: 'duplicate key' } })
    await expect(new SupabaseBookingRepository(client).create(INPUT)).rejects.toBeInstanceOf(SlotTakenError)
  })

  it('hides database details behind a friendly error', async () => {
    const { client } = fakeClient({ error: { code: '42501', message: 'permission denied' } })
    await expect(new SupabaseBookingRepository(client).create(INPUT)).rejects.toThrow('Could not save booking')
  })

  it('asks the taken_times function for a date', async () => {
    const { client, rpc } = fakeClient({ error: null, data: ['09:00', '14:00'] })
    expect(await new SupabaseBookingRepository(client).takenTimes('2027-01-11')).toEqual(['09:00', '14:00'])
    expect(rpc).toHaveBeenCalledWith('taken_times', { p_date: '2027-01-11' })
  })
})
