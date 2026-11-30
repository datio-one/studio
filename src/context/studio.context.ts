import type { StudioContextData } from '@/types/context'

export const exampleStudioContext: StudioContextData = {
  id: 'example',
  name: 'Example context',
  sources: [
    {
      id: 'example',
      name: 'Example source',
      description: 'Synthetic records bundled with the Studio shell.',
    },
  ],
  resources: [
    {
      id: 'companies',
      title: 'Companies',
      description: 'One million synthetic company records.',
      sourceId: 'example',
      view: 'table',
      dataset: 'companies',
    },
    {
      id: 'activity',
      title: 'Activity',
      description: 'Record activity for the active context.',
      sourceId: 'example',
      view: 'placeholder',
    },
    {
      id: 'sources',
      title: 'Sources',
      description: 'Data sources registered in this context.',
      sourceId: 'example',
      view: 'placeholder',
    },
    {
      id: 'schemas',
      title: 'Schemas',
      description: 'Resource schemas discovered for this context.',
      sourceId: 'example',
      view: 'placeholder',
    },
    {
      id: 'graph',
      title: 'Graph',
      description: 'Relationships across the active resources.',
      sourceId: 'example',
      view: 'placeholder',
    },
  ],
  navigation: [
    {
      id: 'dashboards',
      label: 'Dashboards',
      items: [
        {
          id: 'overview',
          label: 'Overview',
          icon: 'layout-dashboard',
          href: { to: '/' },
        },
        {
          id: 'activity',
          label: 'Activity',
          icon: 'chart-line',
          href: { to: '/resources/$resourceId', params: { resourceId: 'activity' } },
        },
      ],
    },
    {
      id: 'explore',
      label: 'Explore',
      items: [
        {
          id: 'companies',
          label: 'Companies',
          icon: 'building',
          children: [
            {
              id: 'companies-all',
              label: 'All records',
              icon: 'building',
              href: {
                to: '/resources/$resourceId',
                params: { resourceId: 'companies' },
              },
            },
            {
              id: 'companies-recent',
              label: 'Recent',
              icon: 'calendar',
              badge: { label: 'Soon', tone: 'soon' },
              disabled: true,
            },
          ],
        },
        {
          id: 'sources',
          label: 'Sources',
          icon: 'database',
          href: { to: '/resources/$resourceId', params: { resourceId: 'sources' } },
        },
      ],
    },
    {
      id: 'library',
      label: 'Library',
      items: [
        {
          id: 'schemas',
          label: 'Schemas',
          icon: 'waypoints',
          badge: { label: 'New', tone: 'new' },
          href: { to: '/resources/$resourceId', params: { resourceId: 'schemas' } },
        },
        {
          id: 'files',
          label: 'Files',
          icon: 'folder',
          badge: { label: 'Soon', tone: 'soon' },
          disabled: true,
        },
        {
          id: 'maps',
          label: 'Maps',
          icon: 'map',
          badge: { label: 'Soon', tone: 'soon' },
          disabled: true,
        },
        {
          id: 'graph',
          label: 'Graph',
          icon: 'network',
          badge: { label: 'New', tone: 'new' },
          href: { to: '/resources/$resourceId', params: { resourceId: 'graph' } },
        },
      ],
    },
  ],
  notice: {
    title: 'Example context',
    description:
      'Navigation and resources are generated from the active Studio context.',
  },
  profile: {
    displayName: 'Local session',
    email: 'studio@datio.one',
  },
}
