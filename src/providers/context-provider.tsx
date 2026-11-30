import { useMemo, type ReactNode } from 'react'
import { StudioIssues } from '@/components/shell/studio-issues'
import { loadStudioContext } from '@/lib/configuration/context'
import { StudioContext } from '@/providers/studio-contexts'

export function StudioContextProvider({ children }: { children: ReactNode }) {
  const loaded = useMemo(() => loadStudioContext(), [])

  if (loaded.issues.length > 0) {
    return <StudioIssues title="Context" issues={loaded.issues} />
  }

  return <StudioContext.Provider value={loaded.context}>{children}</StudioContext.Provider>
}
