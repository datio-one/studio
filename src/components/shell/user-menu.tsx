import { Ellipsis, PanelLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { SessionAvatar } from '@/components/shell/session-avatar'
import { ShellMenu, ShellMenuItem } from '@/components/shell/shell-menu'
import { useMediaQuery } from '@/hooks/use-media-query'
import { usePreferences } from '@/hooks/use-preferences'
import { useStudioConfiguration } from '@/hooks/use-studio-configuration'
import { useStudioContext } from '@/hooks/use-studio-context'
import { cn } from '@/lib/utils'

export function UserMenu({
  compact = false,
  side = 'bottom',
}: {
  compact?: boolean
  side?: 'top' | 'bottom' | 'right'
}) {
  const { profile } = useStudioContext()
  const configuration = useStudioConfiguration()
  const { preferences, toggleSidebar } = usePreferences()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const canCollapse = configuration.layout.collapsible && isDesktop

  return (
    <ShellMenu
      ariaLabel={compact ? 'Account' : undefined}
      side={side}
      align="end"
      triggerClassName={
        compact
          ? cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'rounded-full')
          : 'flex w-full items-center gap-2 rounded-lg p-2 text-left outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring'
      }
      trigger={
        compact ? (
          <SessionAvatar name={profile.displayName} />
        ) : (
          <>
            <SessionAvatar name={profile.displayName} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{profile.displayName}</span>
              <span className="block truncate text-xs text-muted-foreground">{profile.email}</span>
            </span>
            <Ellipsis className="size-4 shrink-0 text-muted-foreground" />
          </>
        )
      }
    >
      <div className="px-2 py-1.5">
        <p className="text-sm font-medium">{profile.displayName}</p>
        <p className="text-xs text-muted-foreground">{profile.email}</p>
      </div>
      {canCollapse ? (
        <ShellMenuItem onClick={toggleSidebar}>
          <PanelLeft />
          {preferences.sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        </ShellMenuItem>
      ) : null}
    </ShellMenu>
  )
}
