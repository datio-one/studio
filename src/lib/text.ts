export function initials(name: string): string {
  const parts = name.split(/\s+/).filter((part) => part.length > 0)
  const letters = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '')
  const value = letters.join('')
  return value.length > 0 ? value : '?'
}

export function shortcutLabel(): string {
  if (typeof navigator === 'undefined') return '⌘K'
  return /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'
}
