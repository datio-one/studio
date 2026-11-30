export type ResourceDefinition = {
  id: string
  title: string
  description: string
  sourceId: string
} & (
  | { view: 'table'; dataset: 'companies' }
  | { view: 'placeholder' }
)

export type DataSourceDefinition = {
  id: string
  name: string
  description: string
}
