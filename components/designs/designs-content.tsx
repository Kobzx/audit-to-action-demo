"use client"

import { Plus, Upload, Folder, MoreHorizontal, Eye, Trash2, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const designs = [
  {
    id: "1",
    name: "Summit Coffee - Homepage V2",
    thumbnail: null,
    category: "Homepage",
    updatedAt: "2 hours ago",
    status: "active",
  },
  {
    id: "2",
    name: "Demo Adventures - Landing",
    thumbnail: null,
    category: "Landing Page",
    updatedAt: "Yesterday",
    status: "active",
  },
  {
    id: "3",
    name: "Metro Dental - Mobile Mockup",
    thumbnail: null,
    category: "Mobile",
    updatedAt: "3 days ago",
    status: "draft",
  },
  {
    id: "4",
    name: "Local Bakery - E-commerce",
    thumbnail: null,
    category: "E-commerce",
    updatedAt: "1 week ago",
    status: "archived",
  },
  {
    id: "5",
    name: "Summit Coffee - Menu Page",
    thumbnail: null,
    category: "Interior Page",
    updatedAt: "1 week ago",
    status: "active",
  },
  {
    id: "6",
    name: "Generic SaaS Template",
    thumbnail: null,
    category: "Template",
    updatedAt: "2 weeks ago",
    status: "active",
  },
]

const statusColors: Record<string, string> = {
  active: "bg-chart-3/20 text-chart-3",
  draft: "bg-muted text-muted-foreground",
  archived: "bg-secondary text-secondary-foreground",
}

export function DesignsContent() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Designs</h1>
          <p className="text-muted-foreground">
            Manage your design assets and mockups
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Upload
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Design
          </Button>
        </div>
      </div>

      {/* Folders */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {["All Designs", "Homepages", "Landing Pages", "Mobile", "Templates"].map(
          (folder, i) => (
            <Button
              key={folder}
              variant={i === 0 ? "default" : "outline"}
              size="sm"
              className="shrink-0"
            >
              <Folder className="mr-2 h-4 w-4" />
              {folder}
            </Button>
          )
        )}
      </div>

      {/* Designs Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {designs.map((design) => (
          <Card
            key={design.id}
            className="group border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg"
          >
            <CardContent className="p-0">
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden rounded-t-lg bg-secondary">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Folder className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {design.category}
                    </p>
                  </div>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-background/80 opacity-0 transition-opacity group-hover:opacity-100">
                  <Button size="sm" variant="secondary">
                    <Eye className="mr-1 h-4 w-4" />
                    Preview
                  </Button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-medium">{design.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {design.updatedAt}
                    </p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        Preview
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-3">
                  <Badge className={`text-xs ${statusColors[design.status]}`}>
                    {design.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
