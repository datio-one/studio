import type { StudioConfiguration, ThemeMode } from '@/types/configuration'

export type UserPreferences = {
  theme: ThemeMode
  sidebarCollapsed: boolean
}

const storageKey = 'datio.studio.preferences'

const themeModes: readonly ThemeMode[] = ['light', 'dark', 'system']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === 'string' && themeModes.some((mode) => mode === value)
}

export function readPreferences(configuration: StudioConfiguration): UserPreferences {
  const fallback: UserPreferences = {
    theme: configuration.theme.defaultMode,
    sidebarCollapsed: configuration.layout.variant === 'collapsed',
  }

  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return fallback
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return fallback

    return {
      theme: isThemeMode(parsed.theme) ? parsed.theme : fallback.theme,
      sidebarCollapsed:
        typeof parsed.sidebarCollapsed === 'boolean'
          ? parsed.sidebarCollapsed
          : fallback.sidebarCollapsed,
    }
  } catch {
    return fallback
  }
}

export function writePreferences(preferences: UserPreferences) {
  localStorage.setItem(storageKey, JSON.stringify(preferences))
}
