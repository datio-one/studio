import type { NavigationGroup } from '@/types/navigation'
import type { DataSourceDefinition, ResourceDefinition } from '@/types/resource'

export type StudioNotice = {
  title: string
  description: string
}

export type StudioProfile = {
  displayName: string
  email: string
}

export type StudioContextData = {
  id: string
  name: string
  sources: readonly DataSourceDefinition[]
  resources: readonly ResourceDefinition[]
  navigation: readonly NavigationGroup[]
  notice: StudioNotice | null
  profile: StudioProfile
}
