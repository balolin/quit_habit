"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getDailyTip, getRandomTip } from "@/lib/tips"
import { useState } from "react"
import { RefreshCw } from "lucide-react"

export function DailyTip() {
  const [currentTip, setCurrentTip] = useState(getDailyTip())
  const [isDaily, setIsDaily] = useState(true)

  const handleRefresh = () => {
    setCurrentTip(getRandomTip())
    setIsDaily(false)
  }

  const handleBackToDaily = () => {
    setCurrentTip(getDailyTip())
    setIsDaily(true)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg">{isDaily ? "نصيحة اليوم" : "نصيحة عشوائية"}</CardTitle>
        <div className="flex gap-2">
          {!isDaily && (
            <Button variant="ghost" size="sm" onClick={handleBackToDaily} className="text-xs">
              نصيحة اليوم
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={handleRefresh} className="p-2">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-foreground leading-relaxed text-pretty">{currentTip}</p>
      </CardContent>
    </Card>
  )
}
