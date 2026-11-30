export type DashboardStatus = 'Active' | 'Inactive' | 'Draft'
export type DashboardHealth = 'Healthy' | 'Pending' | 'Overdue' | 'Trial'
export type DashboardSegment = 'Enterprise' | 'Growth' | 'Pro' | 'Starter'

export type DashboardRecord = {
  id: string
  name: string
  status: DashboardStatus
  health: DashboardHealth
  segment: DashboardSegment
  updatedAt: number
}

export type DashboardStat = {
  id: string
  label: string
  value: string
  delta: number
  hint: string
  icon: 'database' | 'boxes' | 'panels-top-left' | 'chart-line'
}

export const datasetClock = new Date(2026, 11, 1, 12, 0, 0).getTime()

const statuses = ['Active', 'Inactive', 'Draft'] as const
const healthValues = ['Healthy', 'Pending', 'Overdue', 'Trial'] as const
const segments = ['Enterprise', 'Growth', 'Pro', 'Starter'] as const

const stems = [
  'Northwind',
  'Helios',
  'Feldmark',
  'Harbor',
  'Lumen',
  'Atlas',
  'Cobalt',
  'Rivermark',
  'Keller',
  'Brucke',
  'Sable',
  'Orchard',
  'Nimbus',
  'Quartz',
  'Veldt',
  'Marlow',
  'Piston',
  'Halden',
  'Cinder',
  'Wren',
]

const kinds = ['Analytics', 'Archive', 'Index']

function pick<T extends readonly string[]>(values: T, index: number): T[number] {
  return values[index % values.length] ?? values[0]
}

export const dashboardStats: readonly DashboardStat[] = [
  {
    id: 'records',
    label: 'Indexed records',
    value: '1,000,000',
    delta: 12.5,
    hint: 'Rows in the example company source',
    icon: 'database',
  },
  {
    id: 'resources',
    label: 'New resources',
    value: '1,234',
    delta: -20,
    hint: 'Definitions waiting in this context',
    icon: 'boxes',
  },
  {
    id: 'views',
    label: 'Active views',
    value: '45,678',
    delta: 12.5,
    hint: 'Views opened from the current context',
    icon: 'panels-top-left',
  },
  {
    id: 'coverage',
    label: 'Field coverage',
    value: '4.5%',
    delta: 4.5,
    hint: 'Fields with a description',
    icon: 'chart-line',
  },
]

export const dashboardRecords: readonly DashboardRecord[] = Array.from(
  { length: 60 },
  (_, index) => ({
    id: String(18425 - index),
    name: `${pick(stems, index)} ${pick(kinds, Math.floor(index / stems.length))}`,
    status: pick(statuses, index),
    health: pick(healthValues, index + 1),
    segment: pick(segments, index + 2),
    updatedAt: datasetClock - index * 20 * 60 * 60 * 1000,
  }),
)

function ordinal(day: number): string {
  const mod100 = day % 100
  if (mod100 >= 11 && mod100 <= 13) return `${day}th`
  const mod10 = day % 10
  if (mod10 === 1) return `${day}st`
  if (mod10 === 2) return `${day}nd`
  if (mod10 === 3) return `${day}rd`
  return `${day}th`
}

export function formatUpdated(timestamp: number): string {
  const date = new Date(timestamp)
  const month = date.toLocaleString('en-GB', { month: 'long' })
  const time = date.toLocaleString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
  return `${ordinal(date.getDate())} ${month} ${date.getFullYear()} at ${time}`
}

export const activityRanges = ['3m', '30d', '7d'] as const
export type ActivityRange = (typeof activityRanges)[number]

export const activitySegments = ['all', 'ingested', 'updated', 'queried'] as const
export type ActivitySegment = (typeof activitySegments)[number]

export type ActivityPoint = {
  at: number
  label: string
  ingested: number
  queried: number
  updated: number
}

export function isActivityRange(value: string): value is ActivityRange {
  return activityRanges.some((range) => range === value)
}

export function isActivitySegment(value: string): value is ActivitySegment {
  return activitySegments.some((segment) => segment === value)
}

function createRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

export function getActivitySeries(range: ActivityRange): readonly ActivityPoint[] {
  const days = range === '3m' ? 90 : range === '30d' ? 30 : 7
  const random = createRandom(range === '3m' ? 11 : range === '30d' ? 29 : 7)
  const end = new Date(2026, 11, 1)
  const points: ActivityPoint[] = []

  for (let index = 0; index < days; index += 1) {
    const date = addDays(end, index - (days - 1))
    points.push({
      at: date.getTime(),
      label: date.toLocaleString('en-US', { month: 'short', day: 'numeric' }),
      ingested: random() > 0.84 ? 42 + random() * 58 : random() * 22,
      queried: 12 + Math.sin(index / 4.5) * 7 + random() * 4,
      updated: 6 + Math.sin(index / 9) * 2.4,
    })
  }

  return points
}
