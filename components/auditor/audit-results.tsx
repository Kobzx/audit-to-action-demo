"use client"

import Link from "next/link"
import {
  ArrowLeft,
  FileText,
  Palette,
  Smartphone,
  Zap,
  Search,
  Target,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScoreGauge } from "./score-gauge"
import { ComparisonView } from "./comparison-view"

interface AuditResultsProps {
  data: {
    siteName: string
    url: string
    overallScore: number
    auditDate: string
    categories: {
      name: string
      score: number
      icon: string
      issues: string[]
      suggestions: string[]
    }[]
  }
  onNewAudit: () => void
}

const iconMap: Record<string, React.ElementType> = {
  palette: Palette,
  smartphone: Smartphone,
  zap: Zap,
  search: Search,
  target: Target,
}

function getScoreColor(score: number) {
  if (score >= 70) return "text-chart-3"
  if (score >= 50) return "text-chart-4"
  return "text-destructive"
}

function getScoreBg(score: number) {
  if (score >= 70) return "bg-chart-3/10"
  if (score >= 50) return "bg-chart-4/10"
  return "bg-destructive/10"
}

export function AuditResults({ data, onNewAudit }: AuditResultsProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onNewAudit}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            New Audit
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{data.siteName}</h1>
            <p className="text-sm text-muted-foreground">{data.url}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Download Report</Button>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/proposals/new?audit=1">
              <FileText className="mr-2 h-4 w-4" />
              Turn Audit into Proposal
            </Link>
          </Button>
        </div>
      </div>

      {/* Overall Score */}
      <Card className="border-border/50 bg-card">
        <CardContent className="flex flex-col items-center gap-6 py-8 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-semibold">Overall Website Score</h2>
            <p className="mt-1 text-muted-foreground">
              Based on analysis of 5 key categories
            </p>
            <Badge variant="secondary" className="mt-3">
              Audited on {data.auditDate}
            </Badge>
          </div>
          <ScoreGauge score={data.overallScore} size="lg" />
        </CardContent>
      </Card>

      {/* Category Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.categories.map((category) => {
          const Icon = iconMap[category.icon] || Target
          return (
            <Card
              key={category.name}
              className="border-border/50 bg-card transition-shadow hover:shadow-lg"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${getScoreBg(
                        category.score
                      )}`}
                    >
                      <Icon className={`h-5 w-5 ${getScoreColor(category.score)}`} />
                    </div>
                    <CardTitle className="text-base">{category.name}</CardTitle>
                  </div>
                  <div
                    className={`text-2xl font-bold ${getScoreColor(category.score)}`}
                  >
                    {category.score}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Issues */}
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    Issues Found
                  </p>
                  <ul className="space-y-1.5">
                    {category.issues.map((issue, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggestions */}
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium text-chart-3">
                    <CheckCircle2 className="h-4 w-4" />
                    Recommendations
                  </p>
                  <ul className="space-y-1.5">
                    {category.suggestions.map((suggestion, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-chart-3" />
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Comparison View */}
      <ComparisonView siteName={data.siteName} />

      {/* CTA */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex flex-col items-center gap-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="text-xl font-semibold">
              Ready to turn this audit into a winning proposal?
            </h3>
            <p className="mt-1 text-muted-foreground">
              Use our Proposal Studio to create a professional, persuasive proposal in
              minutes.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link href="/proposals/new?audit=1">
              <FileText className="mr-2 h-5 w-5" />
              Create Proposal
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
