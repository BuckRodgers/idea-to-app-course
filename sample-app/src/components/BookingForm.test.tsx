import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LocalBookingRepository } from '../data/localBookingRepository'
import { toLocalISODate } from '../domain/booking'
import { BookingForm } from './BookingForm'

function setup() {
  const repository = new LocalBookingRepository(window.localStorage)
  const onBooked = vi.fn()
  const onError = vi.fn()
  render(<BookingForm repository={repository} onBooked={onBooked} onError={onError} />)
  return { repository, onBooked, onError, user: userEvent.setup() }
}

describe('BookingForm', () => {
  it('shows errors when submitted empty', async () => {
    const { user, onBooked } = setup()
    await user.click(screen.getByRole('button', { name: /confirm booking/i }))
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(onBooked).not.toHaveBeenCalled()
  })

  it('books a slot when the form is valid', async () => {
    const { user, onBooked, repository } = setup()
    const today = toLocalISODate(new Date())

    await user.type(screen.getByLabelText(/your name/i), 'Sam Rivera')
    await user.type(screen.getByLabelText(/email/i), 'sam@example.com')
    // Date inputs are easiest to fill by typing the ISO value.
    await user.type(screen.getByLabelText(/date/i), today)
    await user.click(screen.getByRole('button', { name: '16:00' }))
    await user.click(screen.getByRole('button', { name: /confirm booking/i }))

    expect(onBooked).toHaveBeenCalledOnce()
    expect(await repository.takenTimes(today)).toEqual(['16:00'])
  })
})
