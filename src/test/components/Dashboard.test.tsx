import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"
import { Dashboard } from "@/components/Dashboard"
import { mockTheme, mockUser } from "../helpers/mockSetup"
import { cleanup, render, screen } from "@testing-library/react"

vi.mock('@/components/Header', () => ({
  Header: () => <div data-testid="header" />
}))
vi.mock('@/components/Footer', () => ({
  Footer: () => <div data-testid="footer" />
}))
vi.mock('@/components/Main', () => ({
  Main: () => <div data-testid="main" />
}))

const TEST_USER = {
  name: 'Test User',
  age: 30,
  loggedIn: true,
}

describe('Dashboard', () => {
  beforeEach(() => {
    mockTheme('light')
  })

  afterEach(() => {
    vi.restoreAllMocks()
    cleanup()
  })

  describe('Loading State', () => {
    test('should display "Loading..." and hide components when loading', () => {
      mockUser({
        user: null,
        loading: true,
        error: null
      })
      render(<Dashboard />)
      
      expect(screen.getByText('Loading...')).toBeInTheDocument()
      expect(screen.queryByTestId('header')).not.toBeInTheDocument()
      expect(screen.queryByTestId('main')).not.toBeInTheDocument()
      expect(screen.queryByTestId('footer')).not.toBeInTheDocument()
    })
  })

  describe('Error State', () => {
    test('should display error message and hide components when error exists', () => {
      mockUser({
        user: null,
        loading: false,
        error: 'Failed to load user'
      })
      render(<Dashboard />)
      
      expect(screen.getByText('Failed to load user')).toBeInTheDocument()
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
      expect(screen.queryByTestId('header')).not.toBeInTheDocument()
      expect(screen.queryByTestId('main')).not.toBeInTheDocument()
      expect(screen.queryByTestId('footer')).not.toBeInTheDocument()
    })
  })

  describe('Success State', () => {
    beforeEach(() => {
      mockUser({
        user: TEST_USER,
        loading: false,
        error: null
      })
    })

    test('should display header, main and footer when user loads successfully', () => {
      render(<Dashboard />)
      
      expect(screen.getByTestId('header')).toBeInTheDocument()
      expect(screen.getByTestId('main')).toBeInTheDocument()
      expect(screen.getByTestId('footer')).toBeInTheDocument()
    })

    test('should apply light theme styles when theme is light', () => {
      mockTheme('light')
      const { container } = render(<Dashboard />)
      
      expect(container.firstChild).toHaveStyle({
        backgroundColor: 'rgb(255, 255, 255)',
        color: 'rgb(0, 0, 0)'
      })
    })

    test('should apply dark theme styles when theme is dark', () => {
      mockTheme('dark')
      const { container } = render(<Dashboard />)
      
      expect(container.firstChild).toHaveStyle({
        backgroundColor: 'rgb(51, 51, 51)',
        color: 'rgb(255, 255, 255)'
      })
    })
  })
})