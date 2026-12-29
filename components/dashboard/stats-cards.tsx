"use client"

import { Search, FileText, DollarSign, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    label: "Total Audits",
    value: "24",
    change: "+3 this week",
    icon: Search,
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Active Proposals",
    value: "8",
    change: "2 pending review",
    icon: FileText,
    iconColor: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    label: "Revenue Pipeline",
    value: "$42,500",
    change: "+12% from last month",
    icon: DollarSign,
    iconColor: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    label: "Conversion Rate",
    value: "68%",
    change: "+5% improvement",
    icon: TrendingUp,
    iconColor: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border/50 bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
              <div className={`rounded-lg p-3 ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
