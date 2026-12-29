"use client"

import { Search, Plus, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search audits, proposals, leads..."
          className="h-9 w-full pl-9 text-sm"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/proposals/new">
            <FileText className="mr-2 h-4 w-4" />
            New Proposal
          </Link>
        </Button>
        <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
          <Link href="/auditor">
            <Plus className="mr-2 h-4 w-4" />
            New Audit
          </Link>
        </Button>
      </div>
    </header>
  )
}
