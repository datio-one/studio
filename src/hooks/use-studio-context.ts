import { useContext } from 'react'
import { StudioContext } from '@/providers/studio-contexts'
import type { StudioContextData } from '@/types/context'

export function useStudioContext(): StudioContextData {
  const value = useContext(StudioContext)
  if (!value) {
    throw new Error('useStudioContext must be used within StudioContextProvider')
  }
  return value
}
