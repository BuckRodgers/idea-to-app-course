import type { BookingRepository } from './bookingRepository'
import { LocalBookingRepository } from './localBookingRepository'

// Step 2: localStorage only. Step 3 adds Supabase and Firebase.
export const bookingRepository: BookingRepository = new LocalBookingRepository()
