import type { StudioIconName } from '@/types/icons'

export type NavigationBadgeTone = 'new' | 'soon'

export type NavigationBadge = {
  label: string
  tone: NavigationBadgeTone
}

export type StudioHref =
  | { to: '/' }
  | { to: '/resources/$resourceId'; params: { resourceId: string } }

export type NavigationItem = {
  id: string
  label: string
  icon: StudioIconName
  href?: StudioHref
  badge?: NavigationBadge
  disabled?: boolean
  children?: readonly NavigationItem[]
}

export type NavigationGroup = {
  id: string
  label: string
  items: readonly NavigationItem[]
}
