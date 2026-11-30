import { Button } from '@/components/ui/button'
import { CompactNav, NavGroups } from '@/components/navigation/nav-groups'
import { StudioIcon } from '@/components/studio-icon'
import { UserMenu } from '@/components/shell/user-menu'
import { useStudioConfiguration } from '@/hooks/use-studio-configuration'
import { useStudioContext } from '@/hooks/use-studio-context'
import { shortcutLabel } from '@/lib/text'
import { cn } from '@/lib/utils'

export function AppSidebar({
  compact,
  mobileOpen,
  hidden,
  onNavigate,
  onOpenSearch,
  onPrimaryAction,
  onSecondaryAction,
}: {
  compact: boolean
  mobileOpen: boolean
  hidden: boolean
  onNavigate: () => void
  onOpenSearch: () => void
  onPrimaryAction: () => void
  onSecondaryAction: () => void
}) {
  const { identity, branding, layout } = useStudioConfiguration()
  const { notice } = useStudioContext()

  return (
    <aside
      id="studio-sidebar"
      inert={hidden ? true : undefined}
      className={cn(
        'flex h-full w-[260px] shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground',
        'max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:transition-transform',
        compact && 'md:w-[68px]',
        !mobileOpen && 'max-md:-translate-x-full',
      )}
    >
      <div className={cn('flex items-center gap-2 px-4 pt-4', compact && 'justify-center px-2')}>
        <img
          src={branding.signet}
          alt={compact ? identity.name : ''}
          className="size-7 rounded-md"
        />
        {compact ? null : (
          <span className="truncate text-sm font-semibold">{identity.name}</span>
        )}
      </div>

      <div className={cn('px-3 pt-3', compact && 'flex justify-center')}>
        {compact ? (
          <Button
            variant="outline"
            size="icon"
            className="size-9"
            aria-label="Search"
            onClick={onOpenSearch}
          >
            <StudioIcon name="search" />
          </Button>
        ) : (
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 w-full items-center gap-2 rounded-lg border bg-background px-3 text-sm text-muted-foreground hover:bg-muted/50"
          >
            <StudioIcon name="search" className="size-4" />
            <span className="flex-1 text-left">Search</span>
            <kbd className="rounded-md border bg-muted px-1.5 py-0.5 text-[10px] font-medium">
              {shortcutLabel()}
            </kbd>
          </button>
        )}
      </div>

      <div className={cn('flex gap-2 px-3 pt-3', compact && 'flex-col items-center')}>
        {compact ? (
          <Button
            size="icon"
            className="size-9"
            aria-label={layout.primaryAction.label}
            onClick={onPrimaryAction}
          >
            <StudioIcon name={layout.primaryAction.icon} />
          </Button>
        ) : (
          <Button className="h-9 flex-1 rounded-lg" onClick={onPrimaryAction}>
            <StudioIcon name={layout.primaryAction.icon} />
            {layout.primaryAction.label}
          </Button>
        )}
        <Button
          variant="outline"
          size="icon"
          className="size-9"
          aria-label={layout.secondaryAction.label}
          onClick={onSecondaryAction}
        >
          <StudioIcon name={layout.secondaryAction.icon} />
        </Button>
      </div>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3">
        {compact ? <CompactNav onNavigate={onNavigate} /> : <NavGroups onNavigate={onNavigate} />}
      </div>

      {compact || !notice ? null : (
        <div className="px-3 pb-3">
          <div className="rounded-xl border bg-background p-3">
            <p className="text-sm font-medium">{notice.title}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{notice.description}</p>
          </div>
        </div>
      )}

      <div className="border-t p-2">
        <UserMenu compact={compact} side={compact ? 'right' : 'top'} />
      </div>
    </aside>
  )
}
