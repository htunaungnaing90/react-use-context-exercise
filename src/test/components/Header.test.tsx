import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from '@/components/Header'

vi.mock('@/context/userUser', () => ({
  useUser: () => ({user: {name: 'user', age: 30, loading: false, error: null}})
}))

vi.mock('@/context/useTheme', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: vi.fn() }),
}));

test('Page', () => {
  const user = {
    name: 'user',
    age: 30
  }
  render(<Header />)
  expect(screen.getByRole('heading', { level: 1, name: `Welcome, ${user.name} (${user.age} years old)`})).toBeDefined()
})