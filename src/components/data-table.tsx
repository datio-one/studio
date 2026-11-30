import {
    type ColumnDef,
    type RowData,
    tableFeatures,
    useTable,
  } from '@tanstack/react-table'
  
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table'
  
  const features = tableFeatures({})
  
  export type DataTableColumn<TData extends RowData> =
    ColumnDef<typeof features, TData>
  
  interface DataTableProps<TData extends RowData> {
    columns: DataTableColumn<TData>[]
    data: TData[]
  }
  
  export function DataTable<TData extends RowData>({
    columns,
    data,
  }: DataTableProps<TData>) {
    const table = useTable({
      features,
      columns,
      data,
    })
  
    return (
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getAllCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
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
        </Table>
      </div>
    )
  }