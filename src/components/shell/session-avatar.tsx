import { cn } from '@/lib/utils'
import { initials } from '@/lib/text'

export function SessionAvatar({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  return (
    <span
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium',
        className,
      )}
    >
      {initials(name)}
    </span>
  )
}
