import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { usePreferences } from '@/hooks/use-preferences'
import { useStudioConfiguration } from '@/hooks/use-studio-configuration'
import type { ThemeMode } from '@/types/configuration'

function applyDocumentTheme(theme: ThemeMode, radius: string) {
  const root = document.documentElement
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const dark = theme === 'dark' || (theme === 'system' && systemDark)
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  root.style.setProperty('--radius', radius)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const configuration = useStudioConfiguration()
  const { preferences } = usePreferences()

  useLayoutEffect(() => {
    applyDocumentTheme(preferences.theme, configuration.theme.radius)
  }, [preferences.theme, configuration.theme.radius])

  useEffect(() => {
    document.title = configuration.identity.name
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (icon) icon.href = configuration.branding.favicon
  }, [configuration])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      applyDocumentTheme(preferences.theme, configuration.theme.radius)
    }
    media.addEventListener('change', onChange)
    return () => {
      media.removeEventListener('change', onChange)
    }
  }, [preferences.theme, configuration.theme.radius])

  return children
}
