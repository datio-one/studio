import { useMemo, useState } from 'react'
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Search,
} from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { ShellMenu, ShellMenuItem } from '@/components/shell/shell-menu'
import { SessionAvatar } from '@/components/shell/session-avatar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  dashboardRecords,
  datasetClock,
  formatUpdated,
  type DashboardHealth,
  type DashboardRecord,
  type DashboardSegment,
  type DashboardStatus,
} from '@/lib/dashboard/example-dashboard'
import { cn } from '@/lib/utils'

type StatusFilter = 'all' | DashboardStatus
type UpdatedFilter = 'all' | '7d' | '30d'
type SegmentFilter = 'all' | DashboardSegment
type SortDirection = 'asc' | 'desc'

const pageSizes = [10, 20, 30] as const
type PageSize = (typeof pageSizes)[number]

const statusOptions: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
  { value: 'Draft', label: 'Draft' },
]

const updatedOptions: readonly { value: UpdatedFilter; label: string }[] = [
  { value: 'all', label: 'All dates' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
]

const segmentOptions: readonly { value: SegmentFilter; label: string }[] = [
  { value: 'all', label: 'All segments' },
  { value: 'Enterprise', label: 'Enterprise' },
  { value: 'Growth', label: 'Growth' },
  { value: 'Pro', label: 'Pro' },
  { value: 'Starter', label: 'Starter' },
]

const healthClassName: Record<DashboardHealth, string> = {
  Healthy: 'bg-emerald-500',
  Pending: 'bg-amber-500',
  Overdue: 'bg-orange-500',
  Trial: 'bg-neutral-400',
}

function isPageSize(value: number): value is PageSize {
  return pageSizes.some((size) => size === value)
}

function csvCell(value: string): string {
  return `"${value.replaceAll('"', '""')}"`
}

function exportRecords(records: readonly DashboardRecord[]) {
  const header = ['id', 'name', 'status', 'health', 'segment', 'updated']
  const lines = [
    header.join(','),
    ...records.map((record) =>
      [
        record.id,
        record.name,
        record.status,
        record.health,
        record.segment,
        formatUpdated(record.updatedAt),
      ]
        .map(csvCell)
        .join(','),
    ),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'companies.csv'
  anchor.click()
  URL.revokeObjectURL(url)
}

function FilterMenu<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: readonly { value: T; label: string }[]
  onChange: (value: T) => void
}) {
  const current = options.find((option) => option.value === value)
  const active = current !== undefined && current.value !== 'all'

  return (
    <ShellMenu
      trigger={
        <>
          {label}
          {active ? <span className="text-muted-foreground">{current.label}</span> : null}
        </>
      }
      triggerClassName={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'rounded-lg')}
    >
      {options.map((option) => (
        <ShellMenuItem key={option.value} onClick={() => onChange(option.value)}>
          {option.label}
        </ShellMenuItem>
      ))}
    </ShellMenu>
  )
}

export function RecordsTable() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [updated, setUpdated] = useState<UpdatedFilter>('all')
  const [segment, setSegment] = useState<SegmentFilter>('all')
  const [sort, setSort] = useState<SortDirection>('desc')
  const [pageSize, setPageSize] = useState<PageSize>(10)
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set())

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const cutoff =
      updated === 'all' ? null : datasetClock - (updated === '7d' ? 7 : 30) * 24 * 60 * 60 * 1000

    return dashboardRecords
      .filter((record) => {
        if (status !== 'all' && record.status !== status) return false
        if (segment !== 'all' && record.segment !== segment) return false
        if (cutoff !== null && record.updatedAt < cutoff) return false
        if (!needle) return true
        return record.name.toLowerCase().includes(needle) || record.id.includes(needle)
      })
      .toSorted((left, right) =>
        sort === 'desc' ? right.updatedAt - left.updatedAt : left.updatedAt - right.updatedAt,
      )
  }, [query, status, segment, updated, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  if (page > pageCount - 1) setPage(pageCount - 1)
  const currentPage = Math.min(page, pageCount - 1)
  const pageRows = filtered.slice(currentPage * pageSize, currentPage * pageSize + pageSize)
  const allPageSelected = pageRows.length > 0 && pageRows.every((row) => selected.has(row.id))
  const somePageSelected = pageRows.some((row) => selected.has(row.id))
  const selectedCount = filtered.filter((row) => selected.has(row.id)).length

  function togglePage(checked: boolean) {
    setSelected((current) => {
      const next = new Set(current)
      for (const row of pageRows) {
        if (checked) next.add(row.id)
        else next.delete(row.id)
      }
      return next
    })
  }

  function toggleRow(id: string, checked: boolean) {
    setSelected((current) => {
      const next = new Set(current)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
  }

  return (
    <section className="overflow-hidden rounded-xl border bg-card">
      <div className="flex flex-col gap-3 px-4 pt-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-semibold">
            {dashboardRecords.length.toLocaleString('en-US')} Companies
          </h2>
          <p className="text-sm text-muted-foreground">
            Example company records with status, health, segment, and update time.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="rounded-lg"
          disabled={filtered.length === 0}
          onClick={() => exportRecords(filtered)}
        >
          <Download />
          Export
        </Button>
      </div>

      <div className="mt-4 flex flex-col gap-2 border-b px-4 pb-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(0)
              }}
              placeholder="Search companies..."
              className="h-8 w-full rounded-lg border bg-background pr-3 pl-8 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:w-64"
            />
          </div>
          <FilterMenu
            label="Status"
            value={status}
            options={statusOptions}
            onChange={(value) => {
              setStatus(value)
              setPage(0)
            }}
          />
          <FilterMenu
            label="Updated"
            value={updated}
            options={updatedOptions}
            onChange={(value) => {
              setUpdated(value)
              setPage(0)
            }}
          />
        </div>
        <div className="flex items-center gap-2">
          <FilterMenu
            label="Segment"
            value={segment}
            options={segmentOptions}
            onChange={(value) => {
              setSegment(value)
              setPage(0)
            }}
          />
          <ShellMenu
            trigger={
              <>
                <ArrowUpDown />
                Sort
              </>
            }
            triggerClassName={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'rounded-lg')}
          >
            <ShellMenuItem onClick={() => setSort('desc')}>Newest first</ShellMenuItem>
            <ShellMenuItem onClick={() => setSort('asc')}>Oldest first</ShellMenuItem>
          </ShellMenu>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox
                aria-label="Select all rows on this page"
                checked={allPageSelected}
                indeterminate={somePageSelected && !allPageSelected}
                disabled={pageRows.length === 0}
                onCheckedChange={(checked) => togglePage(checked)}
              />
            </TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Health</TableHead>
            <TableHead>Segment</TableHead>
            <TableHead>Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageRows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                No results.
              </TableCell>
            </TableRow>
          ) : (
            pageRows.map((record) => {
              const isSelected = selected.has(record.id)
              return (
                <TableRow key={record.id} data-selected={isSelected ? '' : undefined}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${record.name}`}
                      checked={isSelected}
                      onCheckedChange={(checked) => toggleRow(record.id, checked)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <SessionAvatar name={record.name} />
                      <span className="min-w-0">
                        <span className="block max-w-56 truncate font-medium">{record.name}</span>
                        <span className="block text-xs text-muted-foreground">#{record.id}</span>
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{record.status}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-2">
                      <span className={cn('size-2 rounded-full', healthClassName[record.health])} />
                      {record.health}
                    </span>
                  </TableCell>
                  <TableCell>{record.segment}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatUpdated(record.updatedAt)}
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>

      <div className="flex flex-col gap-3 border-t px-4 py-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {selectedCount.toLocaleString('en-US')} of {filtered.length.toLocaleString('en-US')}{' '}
          row(s) selected.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2">
            Rows per page
            <select
              value={pageSize}
              onChange={(event) => {
                const next = Number(event.target.value)
                if (!isPageSize(next)) return
                setPageSize(next)
                setPage(0)
              }}
              className="h-8 rounded-lg border bg-background px-2 text-sm text-foreground"
            >
              {pageSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          <span>
            Page {currentPage + 1} of {pageCount}
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="First page"
              disabled={currentPage === 0}
              onClick={() => setPage(0)}
            >
              <ChevronsLeft />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Previous page"
              disabled={currentPage === 0}
              onClick={() => setPage(currentPage - 1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Next page"
              disabled={currentPage >= pageCount - 1}
              onClick={() => setPage(currentPage + 1)}
            >
              <ChevronRight />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Last page"
              disabled={currentPage >= pageCount - 1}
              onClick={() => setPage(pageCount - 1)}
            >
              <ChevronsRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
