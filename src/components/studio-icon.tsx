import { createElement } from 'react'
import { resolveIcon } from '@/lib/navigation/icons'
import type { StudioIconName } from '@/types/icons'

export function StudioIcon({
  name,
  className,
}: {
  name: StudioIconName
  className?: string
}) {
  return createElement(resolveIcon(name), { className })
}
