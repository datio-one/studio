import type { StudioIssue } from '@/types/issues'

export function StudioIssues({
  title,
  issues,
}: {
  title: string
  issues: readonly StudioIssue[]
}) {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background p-6 text-foreground">
      <div className="w-full max-w-lg rounded-xl border bg-card p-6">
        <h1 className="text-lg font-semibold">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Datio Studio could not start with this {title.toLowerCase()}.
        </p>
        <ul className="mt-4 space-y-3 text-sm">
          {issues.map((issue) => (
            <li key={`${issue.path}:${issue.message}`}>
              <p className="font-medium">{issue.path}</p>
              <p className="text-muted-foreground">{issue.message}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
