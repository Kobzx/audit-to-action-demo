"use client"

import { useState } from "react"
import { AuditHero } from "./audit-hero"
import { AuditResults } from "./audit-results"

// Dummy audit data for Demo Coffee Co.
const dummyAuditData = {
  siteName: "Demo Coffee Co.",
  url: "coffee.example.com",
  overallScore: 52,
  auditDate: new Date().toLocaleDateString(),
  categories: [
    {
      name: "Visual Design",
      score: 45,
      icon: "palette",
      issues: [
        "Outdated color scheme lacks brand cohesion",
        "Typography hierarchy needs improvement",
        "Images are low resolution and poorly cropped",
        "Inconsistent spacing throughout pages",
      ],
      suggestions: [
        "Implement a modern, warm color palette reflecting coffee culture",
        "Use 2-3 complementary fonts with clear hierarchy",
        "Replace images with high-quality, professional photography",
      ],
    },
    {
      name: "Mobile Experience",
      score: 38,
      icon: "smartphone",
      issues: [
        "Navigation menu is difficult to use on mobile",
        "Text is too small to read without zooming",
        "Buttons are too close together for touch",
        "Forms are not optimized for mobile input",
      ],
      suggestions: [
        "Implement a hamburger menu with smooth animations",
        "Increase base font size to 16px minimum",
        "Add proper touch targets (44px minimum)",
      ],
    },
    {
      name: "Speed & Performance",
      score: 62,
      icon: "zap",
      issues: [
        "Large unoptimized images slowing page load",
        "No lazy loading for below-fold content",
        "Render-blocking JavaScript detected",
      ],
      suggestions: [
        "Compress images and use WebP format",
        "Implement lazy loading for images and videos",
        "Defer non-critical JavaScript loading",
      ],
    },
    {
      name: "SEO Foundations",
      score: 55,
      icon: "search",
      issues: [
        "Missing meta descriptions on key pages",
        "No structured data for local business",
        "Poor internal linking structure",
        "Missing alt text on most images",
      ],
      suggestions: [
        "Add unique meta descriptions for each page",
        "Implement LocalBusiness schema markup",
        "Create logical internal linking hierarchy",
      ],
    },
    {
      name: "Conversion Potential",
      score: 48,
      icon: "target",
      issues: [
        "No clear call-to-action above the fold",
        "Contact information hard to find",
        "Missing social proof and testimonials",
        "Order online button blends into background",
      ],
      suggestions: [
        "Add prominent CTA button in hero section",
        "Display phone and address in header",
        "Add customer reviews section",
      ],
    },
  ],
}

export function AuditorContent() {
  const [auditData, setAuditData] = useState<typeof dummyAuditData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleRunAudit = async (url: string) => {
    setIsLoading(true)
    // Simulate audit process
    await new Promise((resolve) => setTimeout(resolve, 2500))
    setAuditData(dummyAuditData)
    setIsLoading(false)
  }

  const handleNewAudit = () => {
    setAuditData(null)
  }

  return (
    <div className="space-y-8">
      {!auditData ? (
        <AuditHero onRunAudit={handleRunAudit} isLoading={isLoading} />
      ) : (
        <AuditResults data={auditData} onNewAudit={handleNewAudit} />
      )}
    </div>
  )
}
