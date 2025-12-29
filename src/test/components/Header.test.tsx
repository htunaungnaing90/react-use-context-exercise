import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { Header } from '@/components/Header'
import { mockTheme, mockUser } from '../helpers/mockSetup'

const TEST_USER = {
  name: 'Ho Ho',
  age: 25,
  loggedIn: true,
}

describe('Header', () => {

  beforeEach(() => {
    mockUser({ user: TEST_USER, loading: false, error: null })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    cleanup()
  })

  describe('User Display', () => {
    test('should display user name and age in heading', () => {
      mockTheme('light')
      render(<Header />)
      expect(screen.getByRole('heading', { level: 1, name: `Welcome, ${TEST_USER.name} (${TEST_USER.age} years old)` })).toBeInTheDocument()
    })
  })

  describe('Theme Toggle', () => {
    test('should show "Switch to dark theme" button when theme is light', () => {
      mockTheme('light')
      render(<Header />)
      expect(screen.getByRole('button')).toHaveTextContent('Switch to dark theme')
    })

    test('should show "Switch to light theme" button when theme is dark', () => {
      mockTheme('dark')
      render(<Header />)
      expect(screen.getByRole('button')).toHaveTextContent('Switch to light theme')
    })
  })
})