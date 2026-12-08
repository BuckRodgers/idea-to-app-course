// The "domain" folder holds the core ideas of the app, with no UI and no database code.

export interface Booking {
  id: string
  name: string
  email: string
  /** Calendar date in YYYY-MM-DD form */
  date: string
  /** Start time in HH:MM (24h) form */
  time: string
  notes: string
  /** ISO timestamp of when the booking was made */
  createdAt: string
}

/** What the form collects. The repository adds id and createdAt. */
export type NewBooking = Omit<Booking, 'id' | 'createdAt'>

export const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'] as const

export const LIMITS = {
  nameMin: 2,
  nameMax: 80,
  notesMax: 500,
} as const

/** Thrown when someone tries to book a slot that is already taken. */
export class SlotTakenError extends Error {
  constructor(date: string, time: string) {
    super(`The ${time} slot on ${date} has just been taken. Please pick another time.`)
    this.name = 'SlotTakenError'
  }
}

/** Today's date as YYYY-MM-DD in the user's local timezone. */
export function toLocalISODate(now: Date): string {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
