import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { useUser } from '../../context/useUser'
import { UserProvider } from '../../context/useUser'
import * as fakeApi from '@/api/fakeApi'

const TEST_USER = {
  name: 'John Doe',
  age: 30,
  loggedIn: true
}

describe('useUser', () => {
  test('should return initial state with loading true', () => {
    vi.spyOn(fakeApi, 'fetchUserData').mockResolvedValueOnce(TEST_USER)

    const { result } = renderHook(() => useUser(), {
      wrapper: UserProvider,
    })

    expect(result.current.loading).toBe(true)
    expect(result.current.user).toBeNull()
    expect(result.current.error).toBeNull()
  })

  test('should set user data after successful fetch', async () => {
    vi.spyOn(fakeApi, 'fetchUserData').mockResolvedValueOnce(TEST_USER)

    const { result } = renderHook(() => useUser(), {
      wrapper: UserProvider,
    })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.user).toEqual(TEST_USER)
    expect(result.current.error).toBeNull()
  })

  test('should set error message when fetch fails', async () => {
    vi.spyOn(fakeApi, 'fetchUserData').mockRejectedValueOnce(new Error('Network error'))

    const { result } = renderHook(() => useUser(), {
      wrapper: UserProvider,
    })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.user).toBeNull()
    expect(result.current.error).toBe('Failed to load user')
  })

  test('should set loading to false after fetch completes', async () => {
    vi.spyOn(fakeApi, 'fetchUserData').mockResolvedValueOnce(TEST_USER)

    const { result } = renderHook(() => useUser(), {
      wrapper: UserProvider,
    })

    expect(result.current.loading).toBe(true)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
  })
})
