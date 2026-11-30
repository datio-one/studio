import type { NavigationGroup, NavigationItem, StudioHref } from '@/types/navigation'

export type PaletteEntry = {
  id: string
  label: string
  icon: NavigationItem['icon']
  href: StudioHref
  group: string
}

export function isHrefActive(href: StudioHref, pathname: string): boolean {
  if (href.to === '/') return pathname === '/'
  return pathname === `/resources/${href.params.resourceId}`
}

export function flattenNavigation(groups: readonly NavigationGroup[]): PaletteEntry[] {
  const entries: PaletteEntry[] = []

  const visit = (items: readonly NavigationItem[], group: string) => {
    for (const item of items) {
      if (item.href && !item.disabled) {
        entries.push({
          id: item.id,
          label: item.label,
          icon: item.icon,
          href: item.href,
          group,
        })
      }
      if (item.children) visit(item.children, group)
    }
  }

  for (const group of groups) visit(group.items, group.label)
  return entries
}
