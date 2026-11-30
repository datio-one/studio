import { studioConfiguration } from '@/config/studio.config'
import { defaultStudioConfiguration } from '@/config/studio.defaults'
import type { StudioConfiguration } from '@/types/configuration'
import type { StudioIssue } from '@/types/issues'

export function mergeStudioConfiguration(
  base: StudioConfiguration,
  ...overrides: Array<Partial<StudioConfiguration> | undefined>
): StudioConfiguration {
  return overrides.reduce<StudioConfiguration>((current, override) => {
    if (!override) return current

    return {
      identity: { ...current.identity, ...override.identity },
      branding: { ...current.branding, ...override.branding },
      theme: { ...current.theme, ...override.theme },
      layout: {
        ...current.layout,
        ...override.layout,
        primaryAction: {
          ...current.layout.primaryAction,
          ...override.layout?.primaryAction,
        },
        secondaryAction: {
          ...current.layout.secondaryAction,
          ...override.layout?.secondaryAction,
        },
      },
    }
  }, base)
}

function required(value: string, path: string, label: string, issues: StudioIssue[]) {
  if (value.trim().length === 0) {
    issues.push({ path, message: `${label} is required.` })
  }
}

export function validateStudioConfiguration(
  configuration: StudioConfiguration,
): StudioIssue[] {
  const issues: StudioIssue[] = []

  required(configuration.identity.name, 'identity.name', 'Name', issues)
  required(
    configuration.identity.description,
    'identity.description',
    'Description',
    issues,
  )
  required(configuration.branding.logoLight, 'branding.logoLight', 'Light logo', issues)
  required(configuration.branding.logoDark, 'branding.logoDark', 'Dark logo', issues)
  required(configuration.branding.signet, 'branding.signet', 'Signet', issues)
  required(configuration.branding.favicon, 'branding.favicon', 'Favicon', issues)
  required(configuration.theme.radius, 'theme.radius', 'Radius', issues)
  required(configuration.layout.primaryAction.id, 'layout.primaryAction.id', 'Primary action id', issues)
  required(
    configuration.layout.primaryAction.label,
    'layout.primaryAction.label',
    'Primary action label',
    issues,
  )
  required(
    configuration.layout.secondaryAction.id,
    'layout.secondaryAction.id',
    'Secondary action id',
    issues,
  )
  required(
    configuration.layout.secondaryAction.label,
    'layout.secondaryAction.label',
    'Secondary action label',
    issues,
  )

  return issues
}

export function loadStudioConfiguration(
  override?: Partial<StudioConfiguration>,
): { configuration: StudioConfiguration; issues: StudioIssue[] } {
  const configuration = mergeStudioConfiguration(
    defaultStudioConfiguration,
    studioConfiguration,
    override,
  )

  return {
    configuration,
    issues: validateStudioConfiguration(configuration),
  }
}
