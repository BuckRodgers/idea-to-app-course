import type { Booking, NewBooking } from '../domain/booking'

/**
 * The Repository pattern: the rest of the app talks to this interface,
 * never to localStorage / Supabase / Firebase directly.
 * Swapping the database means writing a new class, not rewriting the UI.
 */
export interface BookingRepository {
  /** Saves a booking. Rejects with SlotTakenError if the slot is taken. */
  create(input: NewBooking): Promise<Booking>
  /** Times already taken on a date. Safe to show publicly: no names or emails. */
  takenTimes(date: string): Promise<string[]>
  /** Every booking. Owner-only: remote databases should require login for this. */
  listAll(): Promise<Booking[]>
  /** Deletes a booking. Owner-only. */
  remove(id: string): Promise<void>
}
