import { exampleStudioContext } from '@/context/studio.context'
import type { StudioContextData } from '@/types/context'
import type { StudioIssue } from '@/types/issues'
import type { NavigationItem } from '@/types/navigation'

function required(value: string, path: string, label: string, issues: StudioIssue[]) {
  if (value.trim().length === 0) {
    issues.push({ path, message: `${label} is required.` })
  }
}

function visitNavigation(
  items: readonly NavigationItem[],
  path: string,
  seen: Set<string>,
  resourceIds: ReadonlySet<string>,
  issues: StudioIssue[],
) {
  items.forEach((item, index) => {
    const itemPath = `${path}[${index}]`
    required(item.id, `${itemPath}.id`, 'Navigation item id', issues)
    required(item.label, `${itemPath}.label`, 'Navigation item label', issues)

    if (item.id.trim().length > 0) {
      if (seen.has(item.id)) {
        issues.push({
          path: `${itemPath}.id`,
          message: `Duplicate navigation item id "${item.id}".`,
        })
      }
      seen.add(item.id)
    }

    if (item.disabled && item.href) {
      issues.push({
        path: itemPath,
        message: 'Disabled navigation items cannot declare a destination.',
      })
    }

    if (item.href?.to === '/resources/$resourceId' && !resourceIds.has(item.href.params.resourceId)) {
      issues.push({
        path: `${itemPath}.href`,
        message: `Unknown resource "${item.href.params.resourceId}".`,
      })
    }

    if (item.children) {
      visitNavigation(item.children, `${itemPath}.children`, seen, resourceIds, issues)
    }
  })
}

export function validateStudioContext(context: StudioContextData): StudioIssue[] {
  const issues: StudioIssue[] = []

  required(context.id, 'id', 'Context id', issues)
  required(context.name, 'name', 'Context name', issues)
  required(context.profile.displayName, 'profile.displayName', 'Display name', issues)
  required(context.profile.email, 'profile.email', 'Email', issues)

  if (context.notice) {
    required(context.notice.title, 'notice.title', 'Notice title', issues)
    required(context.notice.description, 'notice.description', 'Notice description', issues)
  }

  if (context.navigation.length === 0) {
    issues.push({ path: 'navigation', message: 'At least one navigation group is required.' })
  }

  const sourceIds = new Set<string>()
  context.sources.forEach((source, index) => {
    const path = `sources[${index}]`
    required(source.id, `${path}.id`, 'Source id', issues)
    required(source.name, `${path}.name`, 'Source name', issues)
    if (source.id.trim().length > 0) {
      if (sourceIds.has(source.id)) {
        issues.push({ path: `${path}.id`, message: `Duplicate source id "${source.id}".` })
      }
      sourceIds.add(source.id)
    }
  })

  const resourceIds = new Set<string>()
  context.resources.forEach((resource, index) => {
    const path = `resources[${index}]`
    required(resource.id, `${path}.id`, 'Resource id', issues)
    required(resource.title, `${path}.title`, 'Resource title', issues)
    if (resource.id.trim().length > 0) {
      if (resourceIds.has(resource.id)) {
        issues.push({ path: `${path}.id`, message: `Duplicate resource id "${resource.id}".` })
      }
      resourceIds.add(resource.id)
    }
    if (!sourceIds.has(resource.sourceId)) {
      issues.push({
        path: `${path}.sourceId`,
        message: `Unknown source "${resource.sourceId}".`,
      })
    }
  })

  const seenNavigation = new Set<string>()
  context.navigation.forEach((group, index) => {
    const path = `navigation[${index}]`
    required(group.id, `${path}.id`, 'Navigation group id', issues)
    required(group.label, `${path}.label`, 'Navigation group label', issues)
    if (group.items.length === 0) {
      issues.push({ path: `${path}.items`, message: 'Navigation group has no items.' })
    }
    visitNavigation(group.items, `${path}.items`, seenNavigation, resourceIds, issues)
  })

  return issues
}

export function loadStudioContext(): {
  context: StudioContextData
  issues: StudioIssue[]
} {
  return {
    context: exampleStudioContext,
    issues: validateStudioContext(exampleStudioContext),
  }
}
