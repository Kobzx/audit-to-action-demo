"use client"

import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ComparisonViewProps {
  siteName: string
}

export function ComparisonView({ siteName }: ComparisonViewProps) {
  return (
    <Card className="border-border/50 bg-card">
      <CardHeader>
        <CardTitle className="text-lg">Visual Comparison</CardTitle>
        <p className="text-sm text-muted-foreground">
          Side-by-side preview of current site vs proposed redesign
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Current Site */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-destructive" />
              <span className="text-sm font-medium">Current Site</span>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg border border-border bg-secondary/50">
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 h-8 w-32 rounded bg-muted" />
                <div className="mb-2 h-6 w-48 rounded bg-muted" />
                <div className="h-4 w-40 rounded bg-muted/60" />
                <div className="mt-6 grid w-full grid-cols-3 gap-2">
                  <div className="h-16 rounded bg-muted/40" />
                  <div className="h-16 rounded bg-muted/40" />
                  <div className="h-16 rounded bg-muted/40" />
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  {siteName} - Current Design
                </p>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <ArrowRight className="h-5 w-5 text-primary-foreground" />
            </div>
          </div>

          {/* Proposed Redesign */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-chart-3" />
              <span className="text-sm font-medium">Proposed Redesign</span>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg border border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 h-8 w-32 rounded bg-primary/20" />
                <div className="mb-2 h-6 w-48 rounded bg-primary/30" />
                <div className="h-4 w-40 rounded bg-accent/20" />
                <div className="mt-6 grid w-full grid-cols-3 gap-2">
                  <div className="h-16 rounded bg-primary/10" />
                  <div className="h-16 rounded bg-primary/10" />
                  <div className="h-16 rounded bg-primary/10" />
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  {siteName} - Proposed Redesign
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-8 rounded-lg bg-secondary/30 p-4 text-center text-sm">
          <div>
            <p className="text-2xl font-bold text-destructive">52</p>
            <p className="text-muted-foreground">Current Score</p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="text-2xl font-bold text-chart-3">85+</p>
            <p className="text-muted-foreground">Projected Score</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
