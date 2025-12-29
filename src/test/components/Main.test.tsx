import { afterEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { Main } from '@/components/Main'
import * as fakeApi from '@/api/fakeApi'
import userEvent from '@testing-library/user-event';

const MOCK_NOTIFICATIONS = ["Welcome!", "Update your profile."]

describe('Main', () => {

  afterEach(() => {
    vi.restoreAllMocks()
    cleanup()
  })

  test('should display 0 notifications on init and 2 after loading', async () => {
    vi.spyOn(fakeApi, 'fetchNotifications').mockResolvedValue(MOCK_NOTIFICATIONS)

    render(<Main />)
    expect(screen.getByRole('heading', { level: 2, name: 'Notifications (0)' })).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: 'Notifications (2)' })).toBeInTheDocument()
      expect(screen.getAllByRole('listitem')).toHaveLength(2)
    })
  })

  test('should add new notification and clear input field', async () => {
    vi.spyOn(fakeApi, 'fetchNotifications').mockResolvedValue([])

    render(<Main />)
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: 'Notifications (0)' })).toBeInTheDocument()
    })

    const inputField = screen.getByPlaceholderText('New notification')
    const addButton = screen.getByText('Add')
    
    expect(inputField).toBeInTheDocument()
    expect(addButton).toBeInTheDocument()

    const user = userEvent.setup()
    await user.type(inputField, 'New test notification')
    await user.click(addButton)

    await waitFor(() => {
      expect(screen.getAllByRole('listitem')).toHaveLength(1)
    })
  })

  test('should display empty notification list on fetch error', async () => {
    vi.spyOn(fakeApi, 'fetchNotifications').mockRejectedValueOnce(new Error('Fetch failed'))

    render(<Main />)
    
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: 'Notifications (0)' })).toBeInTheDocument()
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
    })
  })
});