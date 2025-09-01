"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatisticsCard } from "@/components/statistics-card"
import { useStreak } from "@/hooks/use-streak"
import { Calendar, TrendingUp, Target, AlertTriangle, Clock } from "lucide-react"

export function StatisticsDisplay() {
  const {
    currentStreak,
    bestStreak,
    totalRelapses,
    startDate,
    relapseHistory,
    getTotalDaysSinceStart,
    getSuccessRate,
    isLoaded,
  } = useStreak()

  if (!isLoaded) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="pt-4">
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-8 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  const totalDays = getTotalDaysSinceStart()
  const successRate = getSuccessRate()
  const startDateFormatted = new Date(startDate).toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Main Statistics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatisticsCard
          title="الأيام الحالية"
          value={currentStreak}
          subtitle="يوم متتالي"
          icon={<Calendar className="h-5 w-5" />}
          variant="success"
        />
        <StatisticsCard
          title="أفضل إنجاز"
          value={bestStreak}
          subtitle="أطول فترة"
          icon={<Target className="h-5 w-5" />}
          variant="success"
        />
        <StatisticsCard
          title="إجمالي الأيام"
          value={totalDays}
          subtitle="منذ البداية"
          icon={<Clock className="h-5 w-5" />}
        />
        <StatisticsCard
          title="معدل النجاح"
          value={`${successRate}%`}
          subtitle="نسبة الإنجاز"
          icon={<TrendingUp className="h-5 w-5" />}
          variant="success"
        />
      </div>

      {/* Journey Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">نظرة عامة على الرحلة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">تاريخ البداية</span>
            <span className="font-medium">{startDateFormatted}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">إجمالي الانتكاسات</span>
            <span className="font-medium text-destructive">{totalRelapses}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">الأيام الناجحة</span>
            <span className="font-medium text-primary">{Math.max(0, totalDays - totalRelapses)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Recent Relapses */}
      {relapseHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              سجل الانتكاسات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {relapseHistory
                .slice(-5)
                .reverse()
                .map((date, index) => {
                  const relapseDate = new Date(date)
                  const formattedDate = relapseDate.toLocaleDateString("ar-SA", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })
                  const daysAgo = Math.floor((new Date().getTime() - relapseDate.getTime()) / (1000 * 60 * 60 * 24))

                  return (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-border last:border-b-0"
                    >
                      <span className="text-sm text-muted-foreground">{formattedDate}</span>
                      <span className="text-xs text-muted-foreground">
                        {daysAgo === 0 ? "اليوم" : daysAgo === 1 ? "أمس" : `منذ ${daysAgo} أيام`}
                      </span>
                    </div>
                  )
                })}
              {relapseHistory.length > 5 && (
                <p className="text-xs text-muted-foreground text-center pt-2">وعرض آخر 5 انتكاسات فقط</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Motivational Message */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="pt-4">
          <div className="text-center">
            <p className="text-sm text-primary font-medium mb-2">رسالة تحفيزية</p>
            <p className="text-sm text-foreground leading-relaxed">
              {currentStreak === 0
                ? "كل رحلة تبدأ بخطوة واحدة. ابدأ اليوم وستصل إلى هدفك."
                : currentStreak < 7
                  ? "أنت في بداية رائعة! استمر في هذا الطريق الإيجابي."
                  : currentStreak < 30
                    ? "تقدم ممتاز! أنت تبني عادات قوية وإيجابية."
                    : "إنجاز رائع! أنت مثال يُحتذى به في القوة والعزيمة."}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
