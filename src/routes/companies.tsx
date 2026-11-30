import { createFileRoute } from '@tanstack/react-router'

import {
  DataTable,
  type DataTableColumn,
} from '@/components/data-table'

type Company = {
  id: number
  name: string
  city: string
  country: string
}

const columns: DataTableColumn<Company>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'name',
    header: 'Company',
  },
  {
    accessorKey: 'city',
    header: 'City',
  },
  {
    accessorKey: 'country',
    header: 'Country',
  },
]

const cities = [
  'Berlin',
  'Hamburg',
  'Munich',
  'Stuttgart',
  'Frankfurt',
  'Düsseldorf',
  'Karlsruhe',
  'Cologne',
]

const data: Company[] = Array.from(
  { length: 1_000_000 },
  (_, index) => ({
    id: index + 1,
    name: `Example Company ${index + 1} GmbH`,
    city: cities[index % cities.length],
    country: 'Germany',
  }),
)

export const Route = createFileRoute('/companies')({
  component: Companies,
})

function Companies() {
  return (
    <div className="space-y-4 p-6">
      <div>
        <h1 className="text-2xl font-semibold">
          Companies
        </h1>
        <p className="text-sm text-muted-foreground">
          {data.length.toLocaleString('en-US')} records
        </p>
      </div>

      <DataTable columns={columns} data={data} />
    </div>
  )
}