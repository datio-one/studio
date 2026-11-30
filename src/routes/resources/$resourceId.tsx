import { createFileRoute } from '@tanstack/react-router'
import { ResourcePage } from '@/components/resources/resource-view'

export const Route = createFileRoute('/resources/$resourceId')({
  component: ResourcePage,
})
