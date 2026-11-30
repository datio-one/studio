import { useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import {
  getActivitySeries,
  isActivityRange,
  isActivitySegment,
  type ActivityPoint,
  type ActivityRange,
  type ActivitySegment,
} from '@/lib/dashboard/example-dashboard'
import { cn } from '@/lib/utils'

const width = 1000
const height = 220

function linePath(values: readonly number[], max: number): string {
  if (values.length === 0) return ''
  return values
    .map((value, index) => {
      const x = values.length === 1 ? width / 2 : (index / (values.length - 1)) * width
      const y = height - (value / max) * (height - 12) - 6
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

function areaPath(values: readonly number[], max: number): string {
  const line = linePath(values, max)
  if (!line) return ''
  return `${line} L${width} ${height} L0 ${height} Z`
}

function labelIndexes(count: number): number[] {
  if (count <= 1) return [0]
  const target = count <= 8 ? count - 1 : 6
  const step = Math.max(1, Math.round((count - 1) / target))
  const indexes: number[] = []
  for (let index = 0; index < count; index += step) indexes.push(index)
  const last = count - 1
  const previous = indexes[indexes.length - 1]
  if (previous === undefined) return [last]
  if (previous === last) return indexes
  if (last - previous < step / 2) {
    indexes[indexes.length - 1] = last
    return indexes
  }
  indexes.push(last)
  return indexes
}

export function ActivityChart() {
  const [range, setRange] = useState<ActivityRange>('3m')
  const [segment, setSegment] = useState<ActivitySegment>('all')
  const points = useMemo(() => getActivitySeries(range), [range])
  const visible = {
    ingested: segment === 'all' || segment === 'ingested',
    queried: segment === 'all' || segment === 'queried',
    updated: segment === 'all' || segment === 'updated',
  }
  const max = Math.max(
    1,
    ...points.flatMap((point) => [
      visible.ingested ? point.ingested : 0,
      visible.queried ? point.queried : 0,
      visible.updated ? point.updated : 0,
    ]),
  )
  const labels = labelIndexes(points.length)
    .map((index) => {
      const point = points[index]
      return point ? { index, label: point.label } : null
    })
    .filter((label): label is { index: number; label: string } => label !== null)

  return (
    <section className="rounded-xl border bg-card p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-base font-semibold">Record activity</h2>
          <p className="text-sm text-muted-foreground">
            Ingest, updates, and queries for the selected range
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="activity-range">
            Range
          </label>
          <select
            id="activity-range"
            value={range}
            onChange={(event) => {
              if (isActivityRange(event.target.value)) setRange(event.target.value)
            }}
            className="h-8 rounded-lg border bg-background px-2 text-sm outline-none"
          >
            <option value="3m">3 months</option>
            <option value="30d">30 days</option>
            <option value="7d">7 days</option>
          </select>
          <label className="sr-only" htmlFor="activity-segment">
            Segment
          </label>
          <select
            id="activity-segment"
            value={segment}
            onChange={(event) => {
              if (isActivitySegment(event.target.value)) setSegment(event.target.value)
            }}
            className="h-8 rounded-lg border bg-background px-2 text-sm outline-none"
          >
            <option value="all">All segments</option>
            <option value="ingested">Ingested</option>
            <option value="updated">Updated</option>
            <option value="queried">Queried</option>
          </select>
          <Link
            to="/resources/$resourceId"
            params={{ resourceId: 'companies' }}
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'rounded-lg')}
          >
            View report
          </Link>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <Legend swatch="bg-neutral-400" label="Ingested" muted={!visible.ingested} />
        <Legend swatch="bg-neutral-500" label="Queried" muted={!visible.queried} />
        <Legend swatch="bg-neutral-700 dark:bg-neutral-300" label="Updated" muted={!visible.updated} />
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`Record activity for ${range}`}
        className="mt-4 h-56 w-full"
      >
        {visible.ingested ? (
          <Series pointKey="ingested" points={points} max={max} filled />
        ) : null}
        {visible.queried ? (
          <Series pointKey="queried" points={points} max={max} className="text-neutral-500" />
        ) : null}
        {visible.updated ? (
          <Series
            pointKey="updated"
            points={points}
            max={max}
            className="text-neutral-700 dark:text-neutral-300"
          />
        ) : null}
      </svg>
      <div className="mt-2 flex justify-between gap-2 text-[11px] text-muted-foreground">
        {labels.map((label) => (
          <span key={`${label.index}-${label.label}`} className="whitespace-nowrap">
            {label.label}
          </span>
        ))}
      </div>
    </section>
  )
}

function Legend({
  swatch,
  label,
  muted,
}: {
  swatch: string
  label: string
  muted: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-1.5', muted && 'opacity-40')}>
      <span className={cn('size-2 rounded-[2px]', swatch)} />
      {label}
    </span>
  )
}

function Series({
  points,
  pointKey,
  max,
  filled = false,
  className,
}: {
  points: readonly ActivityPoint[]
  pointKey: 'ingested' | 'queried' | 'updated'
  max: number
  filled?: boolean
  className?: string
}) {
  const values = points.map((point) => point[pointKey])
  const line = linePath(values, max)

  if (filled) {
    return (
      <path
        d={areaPath(values, max)}
        className="text-neutral-400 dark:text-neutral-500"
        fill="currentColor"
        fillOpacity={0.22}
        stroke="currentColor"
        strokeWidth={1.25}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    )
  }

  return (
    <path
      d={line}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  )
}
