import { Outlet } from '@tanstack/react-router'
import { AppShell } from '@/components/shell/app-shell'
import { StudioConfigurationProvider } from '@/providers/configuration-provider'
import { StudioContextProvider } from '@/providers/context-provider'
import { PreferencesProvider } from '@/providers/preferences-provider'
import { ThemeProvider } from '@/providers/theme-provider'

export function RootLayout() {
  return (
    <StudioConfigurationProvider>
      <StudioContextProvider>
        <PreferencesProvider>
          <ThemeProvider>
            <AppShell>
              <Outlet />
            </AppShell>
          </ThemeProvider>
        </PreferencesProvider>
      </StudioContextProvider>
    </StudioConfigurationProvider>
  )
}
