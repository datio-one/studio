import { useEffect, useState, type ReactNode } from 'react'
import { AppHeader } from '@/components/shell/app-header'
import { AppSidebar } from '@/components/shell/app-sidebar'
import { CommandPalette } from '@/components/shell/command-palette'
import { CreateDialog, InboxDialog } from '@/components/shell/shell-dialogs'
import { useMediaQuery } from '@/hooks/use-media-query'
import { usePathname } from '@/hooks/use-pathname'
import { usePreferences } from '@/hooks/use-preferences'
import { useStudioConfiguration } from '@/hooks/use-studio-configuration'

export function AppShell({ children }: { children: ReactNode }) {
  const configuration = useStudioConfiguration()
  const { preferences, toggleSidebar } = usePreferences()
  const pathname = usePathname()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [inboxOpen, setInboxOpen] = useState(false)

  const canCollapse = configuration.layout.collapsible
  const compact = canCollapse && preferences.sidebarCollapsed && isDesktop
  const [seenPath, setSeenPath] = useState(pathname)

  if (seenPath !== pathname) {
    setSeenPath(pathname)
    if (mobileOpen) setMobileOpen(false)
  }

  if (isDesktop && mobileOpen) setMobileOpen(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  function onToggleSidebar() {
    if (isDesktop) {
      if (canCollapse) toggleSidebar()
      return
    }
    setMobileOpen((open) => !open)
  }

  function onPrimaryAction() {
    if (configuration.layout.primaryAction.id === 'inbox') {
      setInboxOpen(true)
      return
    }
    setCreateOpen(true)
  }

  function onSecondaryAction() {
    if (configuration.layout.secondaryAction.id === 'create') {
      setCreateOpen(true)
      return
    }
    setInboxOpen(true)
  }

  return (
    <div className="flex h-svh overflow-hidden bg-background text-foreground">
      {!isDesktop && mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-black/40"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}
      <AppSidebar
        compact={compact}
        mobileOpen={!isDesktop && mobileOpen}
        hidden={!isDesktop && !mobileOpen}
        onNavigate={() => setMobileOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
        onPrimaryAction={onPrimaryAction}
        onSecondaryAction={onSecondaryAction}
      />
      <div
        className="flex min-w-0 flex-1 flex-col"
        inert={!isDesktop && mobileOpen ? true : undefined}
      >
        <AppHeader
          showSidebarToggle={!isDesktop || canCollapse}
          sidebarExpanded={isDesktop ? !compact : mobileOpen}
          toggleLabel={
            !isDesktop
              ? mobileOpen
                ? 'Close navigation'
                : 'Open navigation'
              : compact
                ? 'Expand sidebar'
                : 'Collapse sidebar'
          }
          onToggleSidebar={onToggleSidebar}
          onOpenSearch={() => setSearchOpen(true)}
        />
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex flex-col gap-4 p-4">{children}</div>
        </main>
      </div>
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
      <CreateDialog open={createOpen} onOpenChange={setCreateOpen} />
      <InboxDialog open={inboxOpen} onOpenChange={setInboxOpen} />
    </div>
  )
}
