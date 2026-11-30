import { ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { StudioLink } from '@/components/navigation/studio-link'
import { StudioIcon } from '@/components/studio-icon'
import { usePathname } from '@/hooks/use-pathname'
import { useStudioContext } from '@/hooks/use-studio-context'
import { flattenNavigation, isHrefActive } from '@/lib/navigation/href'
import { cn } from '@/lib/utils'
import type { NavigationBadge, NavigationItem } from '@/types/navigation'

function NavBadge({ badge }: { badge: NavigationBadge }) {
  return (
    <span
      className={cn(
        'ml-auto rounded-md px-1.5 py-0.5 text-[10px] font-medium',
        badge.tone === 'new'
          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
          : 'bg-muted text-muted-foreground',
      )}
    >
      {badge.label}
    </span>
  )
}

function NavigationLink({
  item,
  compact,
  onNavigate,
}: {
  item: NavigationItem
  compact: boolean
  onNavigate: () => void
}) {
  const pathname = usePathname()
  if (!item.href) return null

  const href = item.href
  const active = isHrefActive(href, pathname)

  return (
    <StudioLink
      href={href}
      onClick={onNavigate}
      title={compact ? item.label : undefined}
      ariaCurrent={active ? 'page' : undefined}
      className={cn(
        'flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring',
        active && 'bg-sidebar-accent font-medium',
        compact && 'size-9 justify-center px-0',
      )}
    >
      <StudioIcon name={item.icon} className="size-4 shrink-0" />
      {compact ? null : (
        <>
          <span className="truncate">{item.label}</span>
          {item.badge ? <NavBadge badge={item.badge} /> : null}
        </>
      )}
    </StudioLink>
  )
}

function DisabledNavItem({ item }: { item: NavigationItem }) {
  return (
    <div
      aria-disabled="true"
      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground"
    >
      <StudioIcon name={item.icon} className="size-4 shrink-0" />
      <span className="truncate">{item.label}</span>
      {item.badge ? <NavBadge badge={item.badge} /> : null}
    </div>
  )
}

function NavBranch({
  item,
  onNavigate,
}: {
  item: NavigationItem
  onNavigate: () => void
}) {
  const [open, setOpen] = useState(true)

  return (
    <div>
      <button
        type="button"
        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <StudioIcon name={item.icon} className="size-4 shrink-0" />
        <span className="truncate">{item.label}</span>
        <ChevronRight
          className={cn(
            'ml-auto size-3.5 text-muted-foreground transition-transform',
            open && 'rotate-90',
          )}
        />
      </button>
      {open && item.children ? (
        <div className="mt-0.5 flex flex-col gap-0.5 pl-3">
          {item.children.map((child) => (
            <NavItem key={child.id} item={child} onNavigate={onNavigate} />
          ))}
        </div>
      ) : null}
    </div>
  )
}

function NavItem({
  item,
  onNavigate,
}: {
  item: NavigationItem
  onNavigate: () => void
}) {
  if (item.children && item.children.length > 0) {
    return <NavBranch item={item} onNavigate={onNavigate} />
  }

  if (item.href && !item.disabled) {
    return <NavigationLink item={item} compact={false} onNavigate={onNavigate} />
  }

  return <DisabledNavItem item={item} />
}

export function NavGroups({ onNavigate }: { onNavigate: () => void }) {
  const { navigation } = useStudioContext()

  return (
    <div className="flex flex-col gap-4">
      {navigation.map((group) => (
        <section key={group.id} className="flex flex-col gap-0.5">
          <h2 className="px-2 pb-1 text-xs font-medium text-muted-foreground">
            {group.label}
          </h2>
          {group.items.map((item) => (
            <NavItem key={item.id} item={item} onNavigate={onNavigate} />
          ))}
        </section>
      ))}
    </div>
  )
}

export function CompactNav({ onNavigate }: { onNavigate: () => void }) {
  const { navigation } = useStudioContext()
  const entries = flattenNavigation(navigation)

  return (
    <div className="flex flex-col items-center gap-1">
      {entries.map((entry) => (
        <NavigationLink
          key={entry.id}
          compact
          onNavigate={onNavigate}
          item={{
            id: entry.id,
            label: entry.label,
            icon: entry.icon,
            href: entry.href,
          }}
        />
      ))}
    </div>
  )
}
