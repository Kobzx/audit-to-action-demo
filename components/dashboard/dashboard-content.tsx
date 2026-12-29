"use client"

import { StatsCards } from "./stats-cards"
import { RecentAudits } from "./recent-audits"
import { ActiveProposals } from "./active-proposals"

export function DashboardContent() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back. Here&apos;s an overview of your audit and proposal activity.
        </p>
      </div>

      {/* Stats */}
      <StatsCards />

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentAudits />
        <ActiveProposals />
      </div>
    </div>
  )
}
