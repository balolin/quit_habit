import { Button } from "@/components/ui/button"
import { StreakCounter } from "@/components/streak-counter"
import { DailyTip } from "@/components/daily-tip"
import Link from "next/link"
import { Shield, Trophy, Settings, Lightbulb, BarChart3, Play } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center py-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">رحلتي</h1>
          <p className="text-lg text-muted-foreground">عداد الإقلاع عن العادة</p>
        </div>

        {/* Main Counter Card */}
        <StreakCounter />

        {/* Daily Tip Card */}
        <DailyTip />

        <div className="grid grid-cols-2 gap-4">
          <Link href="/tips">
            <Button
              variant="outline"
              className="h-16 w-full material-shadow rounded-2xl border-0 bg-card hover:material-shadow-md transition-all duration-200 flex flex-col gap-1"
            >
              <Lightbulb className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">النصائح</span>
            </Button>
          </Link>
          <Link href="/statistics">
            <Button
              variant="outline"
              className="h-16 w-full material-shadow rounded-2xl border-0 bg-card hover:material-shadow-md transition-all duration-200 flex flex-col gap-1"
            >
              <BarChart3 className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">الإحصائيات</span>
            </Button>
          </Link>
        </div>

        <Link href="/videos">
          <Button
            variant="outline"
            className="w-full h-16 material-shadow rounded-2xl border-0 bg-card hover:material-shadow-md transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Play className="h-6 w-6 text-red-500" />
            <span className="text-base font-medium">مقاطع تحفيزية</span>
          </Button>
        </Link>

        <Link href="/leaderboard">
          <Button
            variant="outline"
            className="w-full h-16 material-shadow rounded-2xl border-0 bg-card hover:material-shadow-md transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Trophy className="h-6 w-6 text-yellow-500" />
            <span className="text-base font-medium">قائمة المتصدرين</span>
          </Button>
        </Link>

        <Link href="/safety">
          <Button
            variant="outline"
            className="w-full h-16 material-shadow rounded-2xl border-0 bg-card hover:material-shadow-md transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Shield className="h-6 w-6 text-purple-500" />
            <span className="text-base font-medium">مكافحة الإباحية</span>
          </Button>
        </Link>

        <Link href="/settings">
          <Button
            variant="outline"
            className="w-full h-16 material-shadow rounded-2xl border-0 bg-card hover:material-shadow-md transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Settings className="h-6 w-6 text-muted-foreground" />
            <span className="text-base font-medium">الإعدادات</span>
          </Button>
        </Link>

        <div className="text-center pt-6 pb-4">
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto text-balance">
            هذا التطبيق توعوي وداعم ذاتياً، وليس بديلاً عن الاستشارة الطبية أو النفسية
          </p>
        </div>
      </div>
    </div>
  )
}
