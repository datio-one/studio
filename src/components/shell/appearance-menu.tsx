import { Check, Monitor, Moon, PanelLeft, Settings, Sun } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { ShellMenu, ShellMenuItem } from '@/components/shell/shell-menu'
import { useMediaQuery } from '@/hooks/use-media-query'
import { usePreferences } from '@/hooks/use-preferences'
import { useStudioConfiguration } from '@/hooks/use-studio-configuration'
import { cn } from '@/lib/utils'
import type { ThemeMode } from '@/types/configuration'

const themeOrder: readonly ThemeMode[] = ['light', 'dark', 'system']

function ThemeIcon({ theme }: { theme: ThemeMode }) {
  if (theme === 'light') return <Sun />
  if (theme === 'dark') return <Moon />
  return <Monitor />
}

export function ThemeCycleButton() {
  const { preferences, setTheme } = usePreferences()

  return (
    <button
      type="button"
      aria-label={`Theme ${preferences.theme}. Activate to change.`}
      className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}
      onClick={() => {
        const index = themeOrder.indexOf(preferences.theme)
        const next = themeOrder[(index + 1) % themeOrder.length]
        if (next) setTheme(next)
      }}
    >
      <ThemeIcon theme={preferences.theme} />
    </button>
  )
}

export function AppearanceMenu() {
  const configuration = useStudioConfiguration()
  const { preferences, setTheme, toggleSidebar } = usePreferences()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const canCollapse = configuration.layout.collapsible && isDesktop

  return (
    <ShellMenu
      ariaLabel="Appearance"
      trigger={<Settings />}
      triggerClassName={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}
    >
      {themeOrder.map((theme) => (
        <ShellMenuItem key={theme} onClick={() => setTheme(theme)}>
          <ThemeIcon theme={theme} />
          <span className="capitalize">{theme}</span>
          {preferences.theme === theme ? <Check className="ml-auto size-4" /> : null}
        </ShellMenuItem>
      ))}
      {canCollapse ? (
        <ShellMenuItem onClick={toggleSidebar}>
          <PanelLeft />
          {preferences.sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        </ShellMenuItem>
      ) : null}
    </ShellMenu>
  )
}
