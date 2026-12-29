"use client"

import { useState } from "react"
import { Globe, Sparkles, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface AuditHeroProps {
  onRunAudit: (url: string) => void
  isLoading: boolean
}

export function AuditHero({ onRunAudit, isLoading }: AuditHeroProps) {
  const [url, setUrl] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (url.trim()) {
      onRunAudit(url.trim())
    }
  }

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-1/4 top-1/2 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl space-y-8">
        {/* Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
          <Globe className="h-10 w-10 text-primary" />
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Website Auditor
          </h1>
          <p className="mx-auto max-w-lg text-lg text-muted-foreground">
            Get a comprehensive analysis of any website in seconds. Identify issues,
            discover opportunities, and create winning proposals.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mx-auto w-full max-w-xl">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Globe className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Paste any website URL to audit..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="h-14 pl-12 text-base"
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-14 px-8 text-base"
              disabled={isLoading || !url.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Run Full Audit
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-4 pt-8">
            <div className="mx-auto h-2 w-64 overflow-hidden rounded-full bg-secondary">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" 
                style={{ animation: "loading 1.5s ease-in-out infinite" }} />
            </div>
            <p className="text-sm text-muted-foreground">
              Analyzing design, performance, SEO, and more...
            </p>
          </div>
        )}

        {/* Features */}
        {!isLoading && (
          <div className="grid grid-cols-3 gap-6 pt-8 text-sm text-muted-foreground">
            <div className="space-y-2">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <span className="text-lg font-semibold text-primary">5</span>
              </div>
              <p>Categories Analyzed</p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <span className="text-lg font-semibold text-primary">30s</span>
              </div>
              <p>Average Audit Time</p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <span className="text-lg font-semibold text-primary">AI</span>
              </div>
              <p>Powered Insights</p>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  )
}
