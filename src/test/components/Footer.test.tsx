import { afterEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import * as useUserHook from '@/context/useUser'
import { Footer } from '@/components/Footer';

const TEST_USER = {
  name: 'Test User', 
  age: 30, 
  loggedIn: true
}

describe('Footer', () => {

  afterEach(() => {
    vi.restoreAllMocks()
    cleanup()
  })

  test('should display "logged in" text when user exists', () => {
    vi.spyOn(useUserHook, 'useUser').mockReturnValue({
      user: TEST_USER, 
      loading: false,
      error: null
    })

    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent('User is logged in')
  }) 

  test('should display "logged out" text when user is null', () => {
    vi.spyOn(useUserHook, 'useUser').mockReturnValue({
      user: null, 
      loading: false,
      error: null
    })

    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent('User is logged out')
  }) 
});