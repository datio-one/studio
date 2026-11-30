import type { StudioIconName } from '@/types/icons'

export type ThemeMode = 'light' | 'dark' | 'system'

export type LayoutVariant = 'sidebar' | 'collapsed' | 'floating' | 'horizontal'

export type StudioIdentity = {
  name: string
  description: string
}

export type StudioBranding = {
  logoLight: string
  logoDark: string
  signet: string
  favicon: string
}

export type StudioTheme = {
  defaultMode: ThemeMode
  radius: string
}

export type ShellAction = {
  id: string
  label: string
  icon: StudioIconName
}

export type StudioLayout = {
  variant: LayoutVariant
  collapsible: boolean
  primaryAction: ShellAction
  secondaryAction: ShellAction
}

export type StudioConfiguration = {
  identity: StudioIdentity
  branding: StudioBranding
  theme: StudioTheme
  layout: StudioLayout
}
