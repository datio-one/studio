import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Dialog } from '@base-ui/react/dialog'
import { Search } from 'lucide-react'
import { useStudioContext } from '@/hooks/use-studio-context'
import { flattenNavigation, type PaletteEntry } from '@/lib/navigation/href'
import { cn } from '@/lib/utils'
import { StudioIcon } from '@/components/studio-icon'

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { navigation } = useStudioContext()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const needle = query.trim().toLowerCase()
  const entries = flattenNavigation(navigation).filter((entry) => {
    if (!needle) return true
    return (
      entry.label.toLowerCase().includes(needle) ||
      entry.group.toLowerCase().includes(needle)
    )
  })
  const boundedActive = entries.length === 0 ? 0 : Math.min(active, entries.length - 1)

  useEffect(() => {
    itemRefs.current[boundedActive]?.scrollIntoView({ block: 'nearest' })
  }, [boundedActive, entries.length])

  function handleOpenChange(next: boolean) {
    if (!next) {
      setQuery('')
      setActive(0)
    }
    onOpenChange(next)
  }

  function openEntry(entry: PaletteEntry) {
    if (entry.href.to === '/') {
      void navigate({ to: '/' })
    } else {
      void navigate({
        to: '/resources/$resourceId',
        params: entry.href.params,
      })
    }
    onOpenChange(false)
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => Math.min(index + 1, Math.max(entries.length - 1, 0)))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter') {
      const entry = entries[boundedActive]
      if (!entry) return
      event.preventDefault()
      openEntry(entry)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Popup className="fixed top-[18%] left-1/2 z-50 w-[min(100%-2rem,36rem)] -translate-x-1/2 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg outline-none">
          <Dialog.Title className="sr-only">Search</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search navigation in the active Studio context.
          </Dialog.Description>
          <div className="flex items-center gap-2 border-b px-3">
            <Search className="size-4 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              onKeyDown={onKeyDown}
              placeholder="Search navigation"
              className="h-11 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <div className="max-h-80 overflow-y-auto p-2">
            {entries.length === 0 ? (
              <p className="px-2 py-6 text-center text-sm text-muted-foreground">
                No matching navigation.
              </p>
            ) : (
              entries.map((entry, index) => {
                const showGroup = index === 0 || entries[index - 1]?.group !== entry.group
                return (
                  <div key={entry.id}>
                    {showGroup ? (
                      <p className="px-2 pt-2 pb-1 text-xs text-muted-foreground">{entry.group}</p>
                    ) : null}
                    <button
                      type="button"
                      ref={(node) => {
                        itemRefs.current[index] = node
                      }}
                      className={cn(
                        'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm',
                        index === boundedActive && 'bg-muted',
                      )}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => openEntry(entry)}
                    >
                      <StudioIcon name={entry.icon} className="size-4 text-muted-foreground" />
                      {entry.label}
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
