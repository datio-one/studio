import { StudioLink } from '@/components/navigation/studio-link'
import { ShellDialog } from '@/components/shell/shell-dialog'
import { StudioIcon } from '@/components/studio-icon'
import { useStudioContext } from '@/hooks/use-studio-context'
import { flattenNavigation } from '@/lib/navigation/href'

export function CreateDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { navigation } = useStudioContext()
  const entries = flattenNavigation(navigation)

  return (
    <ShellDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Quick Create"
      description="Open a resource from the active context. Creating records is not available in the example context."
    >
      <div className="mt-4 flex flex-col gap-1">
        {entries.map((entry) => (
            <StudioLink
              key={entry.id}
              href={entry.href}
              onClick={() => onOpenChange(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted"
            >
              <StudioIcon name={entry.icon} className="size-4 text-muted-foreground" />
              <span>{entry.label}</span>
              <span className="ml-auto text-xs text-muted-foreground">{entry.group}</span>
            </StudioLink>
          ))}
      </div>
    </ShellDialog>
  )
}

export function InboxDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <ShellDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Inbox"
      description="Nothing is waiting in this session."
    />
  )
}
