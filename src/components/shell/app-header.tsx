import { PanelLeft, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppearanceMenu, ThemeCycleButton } from '@/components/shell/appearance-menu'
import { UserMenu } from '@/components/shell/user-menu'

export function AppHeader({
  showSidebarToggle,
  sidebarExpanded,
  toggleLabel,
  onToggleSidebar,
  onOpenSearch,
}: {
  showSidebarToggle: boolean
  sidebarExpanded: boolean
  toggleLabel: string
  onToggleSidebar: () => void
  onOpenSearch: () => void
}) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-1 border-b px-3">
      {showSidebarToggle ? (
        <Button
          variant="ghost"
          size="icon"
          aria-label={toggleLabel}
          aria-controls="studio-sidebar"
          aria-expanded={sidebarExpanded}
          onClick={onToggleSidebar}
        >
          <PanelLeft />
        </Button>
      ) : null}
      <Button variant="ghost" size="icon" aria-label="Search" onClick={onOpenSearch}>
        <Search />
      </Button>
      <div className="flex-1" />
      <AppearanceMenu />
      <ThemeCycleButton />
      <UserMenu compact />
    </header>
  )
}
