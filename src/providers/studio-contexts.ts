import { createContext } from 'react'
import type { UserPreferences } from '@/lib/preferences'
import type { StudioContextData } from '@/types/context'
import type { StudioConfiguration, ThemeMode } from '@/types/configuration'

export type PreferencesContextValue = {
  preferences: UserPreferences
  setTheme: (theme: ThemeMode) => void
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void
}

export const StudioConfigurationContext = createContext<StudioConfiguration | null>(null)

export const StudioContext = createContext<StudioContextData | null>(null)

export const PreferencesContext = createContext<PreferencesContextValue | null>(null)
