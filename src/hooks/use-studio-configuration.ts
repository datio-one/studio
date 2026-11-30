import { useContext } from 'react'
import { StudioConfigurationContext } from '@/providers/studio-contexts'
import type { StudioConfiguration } from '@/types/configuration'

export function useStudioConfiguration(): StudioConfiguration {
  const value = useContext(StudioConfigurationContext)
  if (!value) {
    throw new Error('useStudioConfiguration must be used within StudioConfigurationProvider')
  }
  return value
}
