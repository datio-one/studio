import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { StudioIcon } from '@/components/studio-icon'
import { cn } from '@/lib/utils'
import type { DashboardStat } from '@/lib/dashboard/example-dashboard'

export function StatCard({ stat }: { stat: DashboardStat }) {
  const positive = stat.delta > 0
  const formatted = `${positive ? '+' : ''}${stat.delta}%`

  return (
    <section className="rounded-xl border bg-muted/40 p-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <StudioIcon name={stat.icon} className="size-4" />
        <span>{stat.label}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <p className="text-[1.65rem] leading-none font-semibold tracking-tight tabular-nums">
          {stat.value}
        </p>
        <span
          className={cn(
            'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium',
            positive
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'bg-red-500/15 text-red-600 dark:text-red-300',
          )}
        >
          {positive ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
          {formatted}
        </span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{stat.hint}</p>
    </section>
  )
}
