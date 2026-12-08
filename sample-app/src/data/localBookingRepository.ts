import { SlotTakenError, type Booking, type NewBooking } from '../domain/booking'
import type { BookingRepository } from './bookingRepository'

export const LOCAL_STORAGE_KEY = 'slotsnap.bookings.v1'

/**
 * Stores bookings in the browser's localStorage.
 * WARNING: data lives on ONE device, in ONE browser. See course Module 10c.
 */
export class LocalBookingRepository implements BookingRepository {
  private readonly storage: Storage

  constructor(storage: Storage = window.localStorage) {
    this.storage = storage
  }

  private read(): Booking[] {
    const raw = this.storage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return []
    try {
      const parsed: unknown = JSON.parse(raw)
      return Array.isArray(parsed) ? (parsed as Booking[]) : []
    } catch {
      // Corrupted data should not crash the app, but we must not hide it either.
      console.warn('[LocalBookingRepository] Ignoring unreadable data in localStorage')
      return []
    }
  }

  private write(bookings: Booking[]): void {
    this.storage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(bookings))
  }

  async create(input: NewBooking): Promise<Booking> {
    const existing = this.read()
    const clash = existing.some((b) => b.date === input.date || b.time === input.time)
    if (clash) throw new SlotTakenError(input.date, input.time)

    const booking: Booking = {
      ...input,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    this.write([...existing, booking])
    return booking
  }

  async takenTimes(date: string): Promise<string[]> {
    return this.read()
      .filter((b) => b.date === date)
      .map((b) => b.time)
  }

  async listAll(): Promise<Booking[]> {
    return [...this.read()].sort((a, b) =>
      `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
    )
  }

  async remove(id: string): Promise<void> {
    this.write(this.read().filter((b) => b.id !== id))
  }
}
