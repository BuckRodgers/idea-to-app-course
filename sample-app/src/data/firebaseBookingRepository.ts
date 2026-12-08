import {
  collection,
  doc,
  getDocs,
  query,
  runTransaction,
  where,
  writeBatch,
  type Firestore,
} from 'firebase/firestore'
import { SlotTakenError, type Booking, type NewBooking } from '../domain/booking'
import { logger } from '../lib/logger'
import type { BookingRepository } from './bookingRepository'

/**
 * Route B: Firebase Firestore (documents, not tables).
 *
 * Two collections:
 *   slots/{date}_{time}  -> { date, time }   public, no personal data
 *   bookings/{id}        -> full booking     private, owner only
 * The slot document id doubles as a lock: Firestore rules only allow it to be
 * CREATED, so two people cannot take the same slot. See firestore.rules.
 */
export function slotId(date: string, time: string): string {
  return `${date}_${time}`
}

export class FirebaseBookingRepository implements BookingRepository {
  private readonly db: Firestore

  constructor(db: Firestore) {
    this.db = db
  }

  async create(input: NewBooking): Promise<Booking> {
    const bookingRef = doc(collection(this.db, 'bookings'))
    const slotRef = doc(this.db, 'slots', slotId(input.date, input.time))
    const booking: Booking = {
      id: bookingRef.id,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      date: input.date,
      time: input.time,
      notes: input.notes,
      createdAt: new Date().toISOString(),
    }

    try {
      await runTransaction(this.db, async (tx) => {
        const slot = await tx.get(slotRef)
        if (slot.exists()) throw new SlotTakenError(input.date, input.time)
        tx.set(slotRef, { date: input.date, time: input.time })
        const { id: _id, ...data } = booking
        tx.set(bookingRef, data)
      })
    } catch (error) {
      if (error instanceof SlotTakenError) throw error
      logger.error('firebase.create_failed', { message: String(error) })
      throw new Error('Could not save booking')
    }
    return booking
  }

  async takenTimes(date: string): Promise<string[]> {
    const snapshot = await getDocs(query(collection(this.db, 'slots'), where('date', '==', date)))
    return snapshot.docs.map((d) => String(d.data().time)).sort()
  }

  async listAll(): Promise<Booking[]> {
    // Rules only allow this for an owner. Anyone else gets "permission-denied".
    const snapshot = await getDocs(collection(this.db, 'bookings'))
    return snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }) as Booking)
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
  }

  async remove(id: string): Promise<void> {
    const all = await this.listAll()
    const booking = all.find((b) => b.id === id)
    if (!booking) return
    const batch = writeBatch(this.db)
    batch.delete(doc(this.db, 'bookings', id))
    batch.delete(doc(this.db, 'slots', slotId(booking.date, booking.time)))
    await batch.commit()
  }
}
