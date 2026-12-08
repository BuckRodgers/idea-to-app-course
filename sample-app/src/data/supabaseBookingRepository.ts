import type { SupabaseClient } from '@supabase/supabase-js'
import { SlotTakenError, type Booking, type NewBooking } from '../domain/booking'
import { logger } from '../lib/logger'
import type { BookingRepository } from './bookingRepository'

/** Postgres error code for "unique constraint violated". */
const UNIQUE_VIOLATION = '23505'

/** The shape of a row in the `bookings` table (snake_case, like the SQL). */
interface BookingRow {
  id: string
  name: string
  email: string
  date: string
  time: string
  notes: string
  created_at: string
}

function toBooking(row: BookingRow): Booking {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    date: row.date,
    time: row.time,
    notes: row.notes,
    createdAt: row.created_at,
  }
}

/**
 * Route A: Supabase (Postgres).
 * Security lives in the database (Row Level Security), see
 * supabase/migrations/001_bookings.sql. The publishable key is public by design.
 */
export class SupabaseBookingRepository implements BookingRepository {
  private readonly client: SupabaseClient

  constructor(client: SupabaseClient) {
    this.client = client
  }

  async create(input: NewBooking): Promise<Booking> {
    const row: BookingRow = {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      date: input.date,
      time: input.time,
      notes: input.notes,
      created_at: new Date().toISOString(),
    }
    // No .select() after insert: the public may CREATE bookings but not READ them.
    const { error } = await this.client.from('bookings').insert(row)
    if (error?.code === UNIQUE_VIOLATION) throw new SlotTakenError(input.date, input.time)
    if (error) {
      logger.error('supabase.create_failed', { code: error.code, message: error.message })
      throw new Error('Could not save booking')
    }
    return toBooking(row)
  }

  async takenTimes(date: string): Promise<string[]> {
    // A database function that returns ONLY times: no names or emails leave the database.
    const { data, error } = await this.client.rpc('taken_times', { p_date: date })
    if (error) {
      logger.error('supabase.taken_times_failed', { code: error.code, message: error.message })
      throw new Error('Could not load taken times')
    }
    return (data ?? []) as string[]
  }

  async listAll(): Promise<Booking[]> {
    // Without an owner login, RLS silently returns zero rows. That is RLS working.
    const { data, error } = await this.client
      .from('bookings')
      .select('*')
      .order('date')
      .order('time')
    if (error) {
      logger.error('supabase.list_failed', { code: error.code, message: error.message })
      throw new Error('Could not load bookings')
    }
    return (data as BookingRow[]).map(toBooking)
  }

  async remove(id: string): Promise<void> {
    const { error } = await this.client.from('bookings').delete().eq('id', id)
    if (error) {
      logger.error('supabase.remove_failed', { code: error.code, message: error.message })
      throw new Error('Could not cancel booking')
    }
  }
}
