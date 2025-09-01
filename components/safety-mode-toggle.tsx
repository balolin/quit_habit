"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, ShieldCheck } from "lucide-react"

export function SafetyModeToggle() {
  const [safetyMode, setSafetyMode] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("safety-mode")
    setSafetyMode(saved === "true")
  }, [])

  const toggleSafetyMode = () => {
    const newMode = !safetyMode
    setSafetyMode(newMode)
    localStorage.setItem("safety-mode", newMode.toString())
  }

  return (
    <Card className="border-amber-200 dark:border-amber-800">
      <CardHeader className="text-center pb-3">
        <div className="flex justify-center mb-2">
          {safetyMode ? (
            <ShieldCheck className="h-8 w-8 text-green-600" />
          ) : (
            <Shield className="h-8 w-8 text-amber-600" />
          )}
        </div>
        <CardTitle className="text-lg">وضع الأمان</CardTitle>
        <CardDescription>{safetyMode ? "مفعل - أنت محمي" : "غير مفعل"}</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Button onClick={toggleSafetyMode} variant={safetyMode ? "default" : "outline"} className="w-full">
          {safetyMode ? "إلغاء تفعيل الأمان" : "تفعيل وضع الأمان"}
        </Button>
      </CardContent>
    </Card>
  )
}
