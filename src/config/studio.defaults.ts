import logo from '@/assets/datio-logo.svg'
import signet from '@/assets/datio-signet.svg'
import type { StudioConfiguration } from '@/types/configuration'

export const defaultStudioConfiguration: StudioConfiguration = {
  identity: {
    name: 'Datio Studio',
    description:
      'Explore, visualize, and analyze data from the active Studio context.',
  },
  branding: {
    logoLight: logo,
    logoDark: logo,
    signet,
    favicon: signet,
  },
  theme: {
    defaultMode: 'system',
    radius: '0.625rem',
  },
  layout: {
    variant: 'sidebar',
    collapsible: true,
    primaryAction: {
      id: 'create',
      label: 'Quick Create',
      icon: 'plus',
    },
    secondaryAction: {
      id: 'inbox',
      label: 'Inbox',
      icon: 'mail',
    },
  },
}
