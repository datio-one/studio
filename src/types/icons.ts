export const studioIconNames = [
  'layout-dashboard',
  'chart-line',
  'building',
  'database',
  'boxes',
  'folder',
  'map',
  'network',
  'waypoints',
  'calendar',
  'plus',
  'mail',
  'panels-top-left',
  'search',
  'inbox',
] as const

export type StudioIconName = (typeof studioIconNames)[number]
