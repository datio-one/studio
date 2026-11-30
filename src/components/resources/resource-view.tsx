import { Link, useParams } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import { DataTable, type DataTableColumn } from '@/components/data-table'
import { useStudioContext } from '@/hooks/use-studio-context'
import { companies, type Company } from '@/lib/resources/companies'
import { cn } from '@/lib/utils'
import type { ResourceDefinition } from '@/types/resource'

const columns: DataTableColumn<Company>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Company' },
  { accessorKey: 'city', header: 'City' },
  { accessorKey: 'country', header: 'Country' },
]

export function ResourcePage() {
  const { resourceId } = useParams({ from: '/resources/$resourceId' })
  return <ResourceView resourceId={resourceId} />
}

function ResourceView({ resourceId }: { resourceId: string }) {
  const { resources } = useStudioContext()
  const resource = resources.find((item) => item.id === resourceId)

  if (!resource) return <UnknownResource resourceId={resourceId} />
  if (resource.view === 'table') return <CompaniesResource resource={resource} />
  return <PlaceholderResource resource={resource} />
}

function CompaniesResource({ resource }: { resource: ResourceDefinition }) {
  return (
    <section className="overflow-hidden rounded-xl border bg-card">
      <div className="px-4 pt-4 pb-3">
        <h1 className="text-base font-semibold">
          {companies.length.toLocaleString('en-US')} {resource.title}
        </h1>
        <p className="text-sm text-muted-foreground">{resource.description}</p>
      </div>
      <div className="px-4 pb-4">
        <DataTable columns={columns} data={companies} height="calc(100svh - 16rem)" />
      </div>
    </section>
  )
}

function PlaceholderResource({ resource }: { resource: ResourceDefinition }) {
  return (
    <section className="rounded-xl border bg-card p-6">
      <h1 className="text-lg font-semibold">{resource.title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{resource.description}</p>
      <p className="mt-4 text-sm text-muted-foreground">
        This resource does not have a view in the example context yet.
      </p>
    </section>
  )
}

function UnknownResource({ resourceId }: { resourceId: string }) {
  return (
    <section className="rounded-xl border bg-card p-6">
      <h1 className="text-lg font-semibold">Unknown resource</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {resourceId} is not available in the active Studio context.
      </p>
      <Link
        to="/"
        className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'mt-4')}
      >
        Back to overview
      </Link>
    </section>
  )
}
