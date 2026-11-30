import { Menu } from '@base-ui/react/menu'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function ShellMenu({
  trigger,
  triggerClassName,
  ariaLabel,
  side = 'bottom',
  align = 'end',
  children,
}: {
  trigger: ReactNode
  triggerClassName: string
  ariaLabel?: string
  side?: 'top' | 'bottom' | 'right'
  align?: 'start' | 'center' | 'end'
  children: ReactNode
}) {
  return (
    <Menu.Root>
      <Menu.Trigger aria-label={ariaLabel} className={triggerClassName}>
        {trigger}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side={side} align={align} sideOffset={6} className="z-50">
          <Menu.Popup className="min-w-44 rounded-lg border bg-popover p-1 text-popover-foreground shadow-md outline-none">
            {children}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

export const shellMenuItemClassName =
  'flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm outline-none select-none data-highlighted:bg-muted'

export function ShellMenuItem({
  className,
  ...props
}: ComponentProps<typeof Menu.Item>) {
  return <Menu.Item className={cn(shellMenuItemClassName, className)} {...props} />
}
