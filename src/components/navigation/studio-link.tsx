import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { StudioHref } from '@/types/navigation'

export function StudioLink({
  href,
  className,
  title,
  ariaCurrent,
  onClick,
  children,
}: {
  href: StudioHref
  className?: string
  title?: string
  ariaCurrent?: 'page'
  onClick?: () => void
  children: ReactNode
}) {
  if (href.to === '/') {
    return (
      <Link
        to="/"
        activeOptions={{ exact: true }}
        className={className}
        title={title}
        aria-current={ariaCurrent}
        onClick={onClick}
      >
        {children}
      </Link>
    )
  }

  return (
    <Link
      to="/resources/$resourceId"
      params={href.params}
      activeOptions={{ exact: true }}
      className={className}
      title={title}
      aria-current={ariaCurrent}
      onClick={onClick}
    >
      {children}
    </Link>
  )
}
