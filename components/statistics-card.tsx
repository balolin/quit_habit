"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"

interface StatisticsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: React.ReactNode
  variant?: "default" | "success" | "warning"
}

export function StatisticsCard({ title, value, subtitle, icon, variant = "default" }: StatisticsCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "bg-primary/5 border-primary/20"
      case "warning":
        return "bg-destructive/5 border-destructive/20"
      default:
        return ""
    }
  }

  const getValueStyles = () => {
    switch (variant) {
      case "success":
        return "text-primary"
      case "warning":
        return "text-destructive"
      default:
        return "text-foreground"
    }
  }

  return (
    <Card className={getVariantStyles()}>
      <CardContent className="pt-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-1">{title}</p>
            <p className={`text-2xl font-bold ${getValueStyles()}`}>{value}</p>
            {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          {icon && <div className="text-muted-foreground">{icon}</div>}
        </div>
      </CardContent>
    </Card>
  )
}
