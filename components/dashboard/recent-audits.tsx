"use client"

import Link from "next/link"
import { ExternalLink, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const recentAudits = [
  {
    id: "1",
    siteName: "Demo Coffee Co.",
    url: "coffee.example.com",
    score: 52,
    date: "2 hours ago",
    status: "completed",
  },
  {
    id: "2",
    siteName: "Demo Adventures",
    url: "adventures.example.com",
    score: 67,
    date: "Yesterday",
    status: "completed",
  },
  {
    id: "3",
    siteName: "Demo Bakery",
    url: "bakery.example.com",
    score: 38,
    date: "3 days ago",
    status: "completed",
  },
  {
    id: "4",
    siteName: "Demo Dental Care",
    url: "dental.example.com",
    score: 71,
    date: "1 week ago",
    status: "completed",
  },
]

function getScoreColor(score: number) {
  if (score >= 70) return "bg-chart-3 text-chart-3-foreground"
  if (score >= 50) return "bg-chart-4 text-chart-4-foreground"
  return "bg-destructive text-destructive-foreground"
}

export function RecentAudits() {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Recent Audits</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/auditor" className="text-primary">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentAudits.map((audit) => (
          <div
            key={audit.id}
            className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${getScoreColor(
                  audit.score
                )}`}
              >
                {audit.score}
              </div>
              <div>
                <p className="font-medium">{audit.siteName}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{audit.url}</span>
                  <ExternalLink className="h-3 w-3" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="text-xs">
                {audit.date}
              </Badge>
              <Button variant="outline" size="sm" asChild>
                <Link href={`/auditor/${audit.id}`}>View</Link>
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
