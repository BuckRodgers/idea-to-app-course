import { useCallback, useEffect, useState } from 'react'
import type { BookingRepository } from '../data/bookingRepository'
import type { Booking } from '../domain/booking'
import { describeError, logger } from '../lib/logger'

/**
 * Loads the owner's booking list. Only enabled in local mode, because with a
 * real database the list is private and needs an owner login (exercise).
 */
export function useBookings(repository: BookingRepository, enabled: boolean, onError: (m: string) => void) {
  const [bookings, setBookings] = useState<Booking[]>([])

  const refresh = useCallback(async () => {
    if (!enabled) return
    try {
      setBookings(await repository.listAll())
    } catch (error) {
      logger.warn('bookings.refresh_failed', describeError(error))
    }
  }, [repository, enabled])

  useEffect(() => {
    if (!enabled) return
    let isCurrent = true
    repository
      .listAll()
      .then((list) => {
        if (isCurrent) setBookings(list)
      })
      .catch((error: unknown) => {
        logger.error('bookings.load_failed', describeError(error))
        onError('Could not load bookings.')
      })
    return () => {
      isCurrent = false
    }
  }, [repository, enabled, onError])

  return { bookings, refresh }
}
