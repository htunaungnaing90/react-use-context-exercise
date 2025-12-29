import { vi } from "vitest"
import * as useUserHook from '@/context/useUser'
import * as useThemeHook from '@/context/useTheme'

// test/helpers/mockSetup.ts
export const mockUser = (overrides = {}) => 
  vi.spyOn(useUserHook, 'useUser').mockReturnValue({
    user: null,
    loading: false,
    error: null,
    ...overrides,
  })

export const mockTheme = (theme: 'light' | 'dark' = 'light') =>
  vi.spyOn(useThemeHook, 'useTheme').mockReturnValue({
    theme,
    toggleTheme: vi.fn()
  })