"use client"

import {
  Plus,
  Search,
  Mail,
  Phone,
  Globe,
  MoreHorizontal,
  FileText,
  MessageSquare,
  UserPlus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const leads = [
  {
    id: "1",
    name: "Demo Contact 1",
    company: "Demo Coffee Co.",
    email: "lead1@example.com",
    phone: "(202) 555-0101",
    website: "coffee.example.com",
    status: "hot",
    source: "Audit",
    lastContact: "Today",
    value: "$8,500",
  },
  {
    id: "2",
    name: "Demo Contact 2",
    company: "Demo Adventures",
    email: "lead2@example.com",
    phone: "(202) 555-0102",
    website: "adventures.example.com",
    status: "warm",
    source: "Referral",
    lastContact: "2 days ago",
    value: "$5,000",
  },
  {
    id: "3",
    name: "Demo Contact 3",
    company: "Demo Dental Care",
    email: "lead3@example.com",
    phone: "(202) 555-0103",
    website: "dental.example.com",
    status: "warm",
    source: "Audit",
    lastContact: "1 week ago",
    value: "$6,500",
  },
  {
    id: "4",
    name: "Demo Contact 4",
    company: "Demo Bakery",
    email: "lead4@example.com",
    phone: "(202) 555-0104",
    website: "bakery.example.com",
    status: "cold",
    source: "Website",
    lastContact: "2 weeks ago",
    value: "$3,200",
  },
  {
    id: "5",
    name: "Demo Contact 5",
    company: "Demo Fitness Studio",
    email: "lead5@example.com",
    phone: "(202) 555-0105",
    website: "fitness.example.com",
    status: "new",
    source: "Cold Outreach",
    lastContact: "Never",
    value: "$4,000",
  },
]

const statusConfig: Record<string, { color: string; label: string }> = {
  hot: { color: "bg-destructive/20 text-destructive", label: "Hot" },
  warm: { color: "bg-chart-4/20 text-chart-4", label: "Warm" },
  cold: { color: "bg-muted text-muted-foreground", label: "Cold" },
  new: { color: "bg-primary/20 text-primary", label: "New" },
}

export function LeadsContent() {
  const totalValue = leads.reduce(
    (sum, lead) => sum + parseInt(lead.value.replace(/[$,]/g, "")),
    0
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
          <p className="text-muted-foreground">
            Track and manage your potential clients
          </p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Add Lead
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="border-border/50 bg-card">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Leads</p>
            <p className="text-2xl font-bold">{leads.length}</p>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Hot Leads</p>
            <p className="text-2xl font-bold text-destructive">
              {leads.filter((l) => l.status === "hot").length}
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pipeline Value</p>
            <p className="text-2xl font-bold text-primary">
              ${totalValue.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Conversion Rate</p>
            <p className="text-2xl font-bold text-chart-3">68%</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search leads..." className="pl-9" />
      </div>

      {/* Leads List */}
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="text-lg">All Leads</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="flex flex-col gap-4 rounded-lg border border-border/50 bg-secondary/30 p-4 transition-colors hover:bg-secondary/50 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {lead.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{lead.name}</h3>
                    <Badge className={statusConfig[lead.status].color}>
                      {statusConfig[lead.status].label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{lead.company}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {lead.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      {lead.website}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="text-right">
                  <p className="font-semibold text-primary">{lead.value}</p>
                  <p className="text-xs text-muted-foreground">
                    Last contact: {lead.lastContact}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8">
                    <Mail className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Search className="mr-2 h-4 w-4" />
                        Run Audit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <FileText className="mr-2 h-4 w-4" />
                        Create Proposal
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Add Note
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
