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

const data: Company[] = [
  {
    id: 1,
    name: 'Robert Bosch GmbH',
    city: 'Gerlingen',
    country: 'Germany',
  },
  {
    id: 2,
    name: 'Siemens AG',
    city: 'Munich',
    country: 'Germany',
  },
  {
    id: 3,
    name: 'TRUMPF SE + Co. KG',
    city: 'Ditzingen',
    country: 'Germany',
  },
]

export const Route = createFileRoute('/companies')({
  component: Companies,
})

function Companies() {
  return (
    <div className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Companies</h1>
      <DataTable columns={columns} data={data} />
    </div>
  )
}