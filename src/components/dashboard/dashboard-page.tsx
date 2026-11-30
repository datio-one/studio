import { StatCard } from '@/components/dashboard/stat-card'
import { ActivityChart } from '@/components/dashboard/activity-chart'
import { RecordsTable } from '@/components/dashboard/records-table'
import { dashboardStats } from '@/lib/dashboard/example-dashboard'

export function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="sr-only">Overview</h1>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>
      <ActivityChart />
      <RecordsTable />
    </div>
  )
}
