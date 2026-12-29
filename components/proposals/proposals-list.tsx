"use client"

import Link from "next/link"
import { Plus, FileText, Eye, Send, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const proposals = [
  {
    id: "1",
    clientName: "Demo Coffee Co.",
    title: "Complete Website Redesign",
    value: "$8,500",
    status: "sent",
    createdAt: "May 9, 2026",
    viewedAt: "May 10, 2026",
  },
  {
    id: "2",
    clientName: "Demo Adventures",
    title: "Landing Page Optimization",
    value: "$3,200",
    status: "viewed",
    createdAt: "May 6, 2026",
    viewedAt: "May 8, 2026",
  },
  {
    id: "3",
    clientName: "Demo Dental Care",
    title: "Mobile Experience Overhaul",
    value: "$5,800",
    status: "draft",
    createdAt: "May 10, 2026",
    viewedAt: null,
  },
  {
    id: "4",
    clientName: "Demo Bakery",
    title: "E-commerce Integration",
    value: "$12,000",
    status: "accepted",
    createdAt: "April 28, 2026",
    viewedAt: "May 1, 2026",
  },
]

const statusConfig: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  draft: { icon: Clock, color: "bg-muted text-muted-foreground", label: "Draft" },
  sent: { icon: Send, color: "bg-primary/20 text-primary", label: "Sent" },
  viewed: { icon: Eye, color: "bg-accent/20 text-accent", label: "Viewed" },
  accepted: { icon: CheckCircle, color: "bg-chart-3/20 text-chart-3", label: "Accepted" },
}

export function ProposalsList() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Proposals</h1>
          <p className="text-muted-foreground">
            Manage and track all your client proposals
          </p>
        </div>
        <Button asChild>
          <Link href="/proposals/new">
            <Plus className="mr-2 h-4 w-4" />
            New Proposal
          </Link>
        </Button>
      </div>

      {/* Proposals Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {proposals.map((proposal) => {
          const status = statusConfig[proposal.status]
          const StatusIcon = status.icon
          return (
            <Card
              key={proposal.id}
              className="border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{proposal.clientName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {proposal.title}
                      </p>
                    </div>
                  </div>
                  <Badge className={status.color}>
                    <StatusIcon className="mr-1 h-3 w-3" />
                    {status.label}
                  </Badge>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-primary">
                      {proposal.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Created {proposal.createdAt}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/proposals/${proposal.id}`}>View</Link>
                    </Button>
                    <Button size="sm" asChild>
                      <Link href={`/proposals/${proposal.id}/edit`}>Edit</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
