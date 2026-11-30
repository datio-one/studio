import { useRef } from 'react'

import {
  type ColumnDef,
  type RowData,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'

import { useVirtualizer } from '@tanstack/react-virtual'

import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

const features = tableFeatures({})

const ROW_HEIGHT = 40
const HEADER_HEIGHT = 40

export type DataTableColumn<TData extends RowData> =
  ColumnDef<typeof features, TData>

interface DataTableProps<TData extends RowData> {
  columns: DataTableColumn<TData>[]
  data: TData[]
  height?: number | string
  className?: string
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  height = 600,
  className,
}: DataTableProps<TData>) {
  const containerRef = useRef<HTMLDivElement>(null)

  const table = useTable({
    features,
    columns,
    data,
  })

  const rows = table.getRowModel().rows

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => containerRef.current,
    estimateSize: () => ROW_HEIGHT,
    scrollMargin: HEADER_HEIGHT,
    overscan: 10,
  })

  const virtualRows = virtualizer.getVirtualItems()

  const paddingTop = virtualRows.length
    ? virtualRows[0].start - HEADER_HEIGHT
    : 0

  const paddingBottom = virtualRows.length
    ? virtualizer.getTotalSize() -
      (virtualRows[virtualRows.length - 1].end - HEADER_HEIGHT)
    : 0

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-auto rounded-md border', className)}
      style={{ height }}
    >
      <table className="w-full table-fixed border-separate border-spacing-0 text-sm">
        <TableHeader className="sticky top-0 z-10 bg-background">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow
              key={headerGroup.id}
              style={{ height: HEADER_HEIGHT }}
            >
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="h-10 border-b"
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {paddingTop > 0 && (
            <tr aria-hidden="true">
              <td
                colSpan={columns.length}
                style={{ height: paddingTop, padding: 0 }}
              />
            </tr>
          )}

          {virtualRows.map((virtualRow) => {
            const row = rows[virtualRow.index]

            return (
              <TableRow
                key={row.id}
                style={{ height: ROW_HEIGHT }}
              >
                {row.getAllCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="h-10 truncate border-b px-2 py-0"
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            )
          })}

          {paddingBottom > 0 && (
            <tr aria-hidden="true">
              <td
                colSpan={columns.length}
                style={{ height: paddingBottom, padding: 0 }}
              />
            </tr>
          )}

          {rows.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center"
              >
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </table>
    </div>
  )
}