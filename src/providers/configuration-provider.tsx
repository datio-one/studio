import { useMemo, type ReactNode } from 'react'
import { StudioIssues } from '@/components/shell/studio-issues'
import { loadStudioConfiguration } from '@/lib/configuration/load'
import { StudioConfigurationContext } from '@/providers/studio-contexts'
import type { StudioConfiguration } from '@/types/configuration'

export function StudioConfigurationProvider({
  children,
  override,
}: {
  children: ReactNode
  override?: Partial<StudioConfiguration>
}) {
  const loaded = useMemo(() => loadStudioConfiguration(override), [override])

  if (loaded.issues.length > 0) {
    return <StudioIssues title="Configuration" issues={loaded.issues} />
  }

  return (
    <StudioConfigurationContext.Provider value={loaded.configuration}>
      {children}
    </StudioConfigurationContext.Provider>
  )
}
