import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useStudioConfiguration } from '@/hooks/use-studio-configuration'
import { readPreferences, writePreferences, type UserPreferences } from '@/lib/preferences'
import {
  PreferencesContext,
  type PreferencesContextValue,
} from '@/providers/studio-contexts'
import type { ThemeMode } from '@/types/configuration'

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const configuration = useStudioConfiguration()
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    readPreferences(configuration),
  )

  useEffect(() => {
    writePreferences(preferences)
  }, [preferences])

  const setTheme = useCallback((theme: ThemeMode) => {
    setPreferences((current) => ({ ...current, theme }))
  }, [])

  const setSidebarCollapsed = useCallback((sidebarCollapsed: boolean) => {
    setPreferences((current) => ({ ...current, sidebarCollapsed }))
  }, [])

  const toggleSidebar = useCallback(() => {
    setPreferences((current) => ({
      ...current,
      sidebarCollapsed: !current.sidebarCollapsed,
    }))
  }, [])

  const value = useMemo<PreferencesContextValue>(
    () => ({
      preferences,
      setTheme,
      setSidebarCollapsed,
      toggleSidebar,
    }),
    [preferences, setTheme, setSidebarCollapsed, toggleSidebar],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}
