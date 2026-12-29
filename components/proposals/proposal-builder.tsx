"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Save,
  Send,
  Eye,
  FileText,
  Target,
  Lightbulb,
  DollarSign,
  Calendar,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Pre-filled data from audit
const auditSummary = {
  siteName: "Demo Coffee Co.",
  url: "coffee.example.com",
  score: 52,
  mainIssues: [
    "Outdated visual design lacking brand cohesion",
    "Poor mobile experience with navigation issues",
    "Missing SEO foundations and local business schema",
    "Weak conversion optimization with unclear CTAs",
  ],
}

const pricingTiers = [
  {
    name: "Essential",
    price: "$4,500",
    description: "Core improvements to get you started",
    features: [
      "Visual design refresh",
      "Mobile responsiveness",
      "Basic SEO setup",
      "1 round of revisions",
    ],
    recommended: false,
  },
  {
    name: "Professional",
    price: "$8,500",
    description: "Complete redesign with all optimizations",
    features: [
      "Full visual redesign",
      "Mobile-first development",
      "Complete SEO overhaul",
      "Performance optimization",
      "3 rounds of revisions",
      "30-day support",
    ],
    recommended: true,
  },
  {
    name: "Premium",
    price: "$15,000",
    description: "Enterprise solution with ongoing support",
    features: [
      "Everything in Professional",
      "Custom animations",
      "E-commerce integration",
      "Advanced analytics",
      "Unlimited revisions",
      "90-day support",
      "Monthly maintenance",
    ],
    recommended: false,
  },
]

export function ProposalBuilder() {
  const [activeSection, setActiveSection] = useState("summary")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/proposals">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Proposal Studio</h1>
            <p className="text-sm text-muted-foreground">
              Create a winning proposal for {auditSummary.siteName}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button>
            <Send className="mr-2 h-4 w-4" />
            Send Proposal
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar Navigation */}
        <Card className="border-border/50 bg-card lg:col-span-1">
          <CardContent className="p-4">
            <nav className="space-y-1">
              {[
                { id: "summary", label: "Audit Summary", icon: FileText },
                { id: "opportunity", label: "The Opportunity", icon: Target },
                { id: "solution", label: "Proposed Solution", icon: Lightbulb },
                { id: "pricing", label: "Pricing Tiers", icon: DollarSign },
                { id: "timeline", label: "Timeline", icon: Calendar },
                { id: "cta", label: "Call to Action", icon: ArrowRight },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Editor Area */}
        <div className="space-y-6 lg:col-span-3">
          {/* Audit Summary Section */}
          {activeSection === "summary" && (
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Audit Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{auditSummary.siteName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {auditSummary.url}
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-chart-4">
                        {auditSummary.score}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Overall Score
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block">Key Issues Identified</Label>
                  <ul className="space-y-2">
                    {auditSummary.mainIssues.map((issue, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 rounded-lg border border-border/50 bg-destructive/5 p-3 text-sm"
                      >
                        <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-destructive" />
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Label htmlFor="custom-summary">
                    Additional Notes (Optional)
                  </Label>
                  <Textarea
                    id="custom-summary"
                    placeholder="Add any custom observations or notes from your audit..."
                    className="mt-2 min-h-[100px]"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* The Opportunity Section */}
          {activeSection === "opportunity" && (
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  The Opportunity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="opportunity-headline">Headline</Label>
                  <Input
                    id="opportunity-headline"
                    defaultValue="Transform Your Online Presence & Attract More Customers"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="opportunity-body">Description</Label>
                  <Textarea
                    id="opportunity-body"
                    className="mt-2 min-h-[150px]"
                    defaultValue={`Demo Coffee Co. has a great product and loyal customers, but your website isn't doing your brand justice. In today's digital-first world, your website is often the first impression potential customers have of your business.

Our audit revealed several critical areas where improvements could significantly impact your business:
- Increase mobile conversions by up to 40%
- Improve local search visibility
- Create a memorable brand experience online
- Turn website visitors into loyal customers`}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Proposed Solution Section */}
          {activeSection === "solution" && (
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Proposed Solution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="solution-overview">Solution Overview</Label>
                  <Textarea
                    id="solution-overview"
                    className="mt-2 min-h-[120px]"
                    defaultValue="We propose a complete website redesign that addresses all identified issues while creating a stunning, conversion-focused online presence that truly represents the Demo Coffee Co. brand."
                  />
                </div>

                <div>
                  <Label className="mb-3 block">Design Preview Placeholders</Label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="aspect-video rounded-lg border-2 border-dashed border-border bg-secondary/30 p-4">
                      <div className="flex h-full flex-col items-center justify-center text-center">
                        <div className="mb-2 rounded bg-primary/10 p-2">
                          <Eye className="h-6 w-6 text-primary" />
                        </div>
                        <p className="text-sm font-medium">Homepage Design</p>
                        <p className="text-xs text-muted-foreground">
                          Click to add preview
                        </p>
                      </div>
                    </div>
                    <div className="aspect-video rounded-lg border-2 border-dashed border-border bg-secondary/30 p-4">
                      <div className="flex h-full flex-col items-center justify-center text-center">
                        <div className="mb-2 rounded bg-primary/10 p-2">
                          <Eye className="h-6 w-6 text-primary" />
                        </div>
                        <p className="text-sm font-medium">Mobile Design</p>
                        <p className="text-xs text-muted-foreground">
                          Click to add preview
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Pricing Section */}
          {activeSection === "pricing" && (
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Pricing Tiers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {pricingTiers.map((tier) => (
                    <div
                      key={tier.name}
                      className={`relative rounded-xl border p-6 ${
                        tier.recommended
                          ? "border-primary bg-primary/5"
                          : "border-border/50 bg-secondary/30"
                      }`}
                    >
                      {tier.recommended && (
                        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
                          Recommended
                        </Badge>
                      )}
                      <div className="text-center">
                        <h3 className="text-lg font-semibold">{tier.name}</h3>
                        <p className="mt-1 text-3xl font-bold text-primary">
                          {tier.price}
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {tier.description}
                        </p>
                      </div>
                      <ul className="mt-6 space-y-2">
                        {tier.features.map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-sm"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Timeline Section */}
          {activeSection === "timeline" && (
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Project Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      week: "Week 1-2",
                      phase: "Discovery & Strategy",
                      tasks: "Brand workshop, content audit, wireframing",
                    },
                    {
                      week: "Week 3-4",
                      phase: "Design",
                      tasks: "Visual design, client feedback, revisions",
                    },
                    {
                      week: "Week 5-6",
                      phase: "Development",
                      tasks: "Build, testing, content integration",
                    },
                    {
                      week: "Week 7",
                      phase: "Launch",
                      tasks: "Final QA, deployment, training",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-4 rounded-lg border border-border/50 bg-secondary/30 p-4"
                    >
                      <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <span className="text-sm font-semibold text-primary">
                          {item.week}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-medium">{item.phase}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.tasks}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* CTA Section */}
          {activeSection === "cta" && (
            <Card className="border-border/50 bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowRight className="h-5 w-5 text-primary" />
                  Call to Action
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="cta-headline">CTA Headline</Label>
                  <Input
                    id="cta-headline"
                    defaultValue="Ready to Transform Your Website?"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="cta-body">CTA Message</Label>
                  <Textarea
                    id="cta-body"
                    className="mt-2 min-h-[100px]"
                    defaultValue="Let's discuss how we can bring this vision to life. Schedule a call to review this proposal and take the first step toward a website that truly represents Demo Coffee Co."
                  />
                </div>
                <div>
                  <Label htmlFor="cta-button">Button Text</Label>
                  <Input
                    id="cta-button"
                    defaultValue="Schedule a Call"
                    className="mt-2"
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
