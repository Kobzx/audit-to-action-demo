"use client"

import { cn } from "@/lib/utils"

interface ScoreGaugeProps {
  score: number
  size?: "sm" | "md" | "lg"
}

function getScoreColor(score: number) {
  if (score >= 70) return { stroke: "stroke-chart-3", text: "text-chart-3" }
  if (score >= 50) return { stroke: "stroke-chart-4", text: "text-chart-4" }
  return { stroke: "stroke-destructive", text: "text-destructive" }
}

function getScoreLabel(score: number) {
  if (score >= 70) return "Good"
  if (score >= 50) return "Needs Work"
  return "Poor"
}

export function ScoreGauge({ score, size = "md" }: ScoreGaugeProps) {
  const colors = getScoreColor(score)
  const label = getScoreLabel(score)

  const dimensions = {
    sm: { width: 80, strokeWidth: 6, fontSize: "text-xl" },
    md: { width: 120, strokeWidth: 8, fontSize: "text-3xl" },
    lg: { width: 160, strokeWidth: 10, fontSize: "text-4xl" },
  }

  const { width, strokeWidth, fontSize } = dimensions[size]
  const radius = (width - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={width} height={width} className="-rotate-90 transform">
        {/* Background circle */}
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-secondary"
        />
        {/* Progress circle */}
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn("transition-all duration-1000 ease-out", colors.stroke)}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className={cn("font-bold", fontSize, colors.text)}>{score}</span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
    </div>
  )
}
