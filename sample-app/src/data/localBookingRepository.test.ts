import { beforeEach, describe, expect, it } from 'vitest'
import { SlotTakenError, type NewBooking } from '../domain/booking'
import { LOCAL_STORAGE_KEY, LocalBookingRepository } from './localBookingRepository'

const INPUT: NewBooking = {
  name: '  Sam Rivera ',
  email: 'Sam@Example.com',
  date: '2027-01-11',
  time: '10:00',
  notes: '',
}

describe('LocalBookingRepository', () => {
  let repo: LocalBookingRepository

  beforeEach(() => {
    repo = new LocalBookingRepository(window.localStorage)
  })

  it('creates a booking with an id, timestamp and cleaned-up fields', async () => {
    const booking = await repo.create(INPUT)
    expect(booking.id).toBeTruthy()
    expect(booking.createdAt).toBeTruthy()
    expect(booking.name).toBe('Sam Rivera')
    expect(booking.email).toBe('sam@example.com')
    expect(await repo.listAll()).toHaveLength(1)
  })

  it('refuses to double-book a slot', async () => {
    await repo.create(INPUT)
    await expect(repo.create({ ...INPUT, name: 'Alex' })).rejects.toBeInstanceOf(SlotTakenError)
  })

  it('reports taken times for a date only', async () => {
    await repo.create(INPUT)
    await repo.create({ ...INPUT, date: '2027-01-12', time: '14:00' })
    expect(await repo.takenTimes('2027-01-11')).toEqual(['10:00'])
  })

  it('lists bookings in date and time order', async () => {
    await repo.create({ ...INPUT, date: '2027-01-12', time: '09:00' })
    await repo.create({ ...INPUT, date: '2027-01-11', time: '15:00' })
    const times = (await repo.listAll()).map((b) => `${b.date} ${b.time}`)
    expect(times).toEqual(['2027-01-11 15:00', '2027-01-12 09:00'])
  })

  it('removes a booking', async () => {
    const booking = await repo.create(INPUT)
    await repo.remove(booking.id)
    expect(await repo.listAll()).toEqual([])
  })

  it('survives corrupted storage instead of crashing', async () => {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, '{not json')
    expect(await repo.listAll()).toEqual([])
  })
})
