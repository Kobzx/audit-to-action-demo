"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const activeProposals = [
  {
    id: "1",
    clientName: "Demo Coffee Co.",
    title: "Complete Website Redesign",
    value: "$8,500",
    status: "sent",
    progress: 75,
    daysAgo: 2,
  },
  {
    id: "2",
    clientName: "Demo Adventures",
    title: "Landing Page Optimization",
    value: "$3,200",
    status: "viewed",
    progress: 50,
    daysAgo: 5,
  },
  {
    id: "3",
    clientName: "Demo Dental Care",
    title: "Mobile Experience Overhaul",
    value: "$5,800",
    status: "draft",
    progress: 25,
    daysAgo: 1,
  },
]

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  sent: "bg-primary/20 text-primary",
  viewed: "bg-accent/20 text-accent",
  accepted: "bg-chart-3/20 text-chart-3",
}

export function ActiveProposals() {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Active Proposals</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/proposals" className="text-primary">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeProposals.map((proposal) => (
          <div
            key={proposal.id}
            className="rounded-lg border border-border/50 bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="font-medium">{proposal.clientName}</p>
                <p className="text-sm text-muted-foreground">
                  {proposal.title}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">{proposal.value}</p>
                <Badge
                  className={`mt-1 text-xs capitalize ${
                    statusColors[proposal.status]
                  }`}
                >
                  {proposal.status}
                </Badge>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Completion</span>
                <span>{proposal.progress}%</span>
              </div>
              <Progress value={proposal.progress} className="h-1.5" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
