"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, User } from "lucide-react"
import { useStreak } from "@/hooks/use-streak"

// Mock leaderboard data - in a real app this would come from a database
const mockLeaderboard = [
  { name: "أحمد محمد", streak: 127, isUser: false },
  { name: "فاطمة علي", streak: 98, isUser: false },
  { name: "محمد حسن", streak: 87, isUser: false },
  { name: "عائشة أحمد", streak: 76, isUser: false },
  { name: "يوسف إبراهيم", streak: 65, isUser: false },
  { name: "زينب محمود", streak: 54, isUser: false },
  { name: "عمر خالد", streak: 43, isUser: false },
  { name: "مريم سالم", streak: 32, isUser: false },
]

export function Leaderboard() {
  const { currentStreak } = useStreak()

  // Insert user into leaderboard based on their current streak
  const leaderboardWithUser = [...mockLeaderboard, { name: "أنت", streak: currentStreak, isUser: true }]
    .sort((a, b) => b.streak - a.streak)
    .map((entry, index) => ({ ...entry, rank: index + 1 }))

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const userRank = leaderboardWithUser.find((entry) => entry.isUser)?.rank || 0

  return (
    <div className="space-y-4">
      {/* User's Current Position */}
      <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-amber-600" />
              <div>
                <p className="font-semibold text-amber-800 dark:text-amber-200">ترتيبك الحالي</p>
                <p className="text-sm text-amber-600 dark:text-amber-400">
                  #{userRank} من {leaderboardWithUser.length}
                </p>
              </div>
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-amber-800 dark:text-amber-200">{currentStreak}</p>
              <p className="text-xs text-amber-600 dark:text-amber-400">يوم</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">قائمة المتصدرين</CardTitle>
          <p className="text-center text-sm text-muted-foreground">من يصبر أكثر؟</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {leaderboardWithUser.slice(0, 10).map((entry) => (
            <div
              key={`${entry.name}-${entry.streak}`}
              className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                entry.isUser
                  ? "bg-amber-100 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800"
                  : "bg-muted/50 hover:bg-muted"
              }`}
            >
              <div className="flex items-center gap-3">
                {getRankIcon(entry.rank)}
                <div>
                  <p className={`font-medium ${entry.isUser ? "text-amber-800 dark:text-amber-200" : ""}`}>
                    {entry.name}
                  </p>
                  {entry.isUser && (
                    <Badge
                      variant="secondary"
                      className="text-xs bg-amber-200 dark:bg-amber-900 text-amber-800 dark:text-amber-200"
                    >
                      أنت
                    </Badge>
                  )}
                </div>
              </div>
              <div className="text-left">
                <p className={`text-lg font-bold ${entry.isUser ? "text-amber-800 dark:text-amber-200" : ""}`}>
                  {entry.streak}
                </p>
                <p className="text-xs text-muted-foreground">يوم</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Motivational Message */}
      <Card className="bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-950/20 dark:to-amber-950/20 border-purple-200 dark:border-purple-800">
        <CardContent className="p-4 text-center">
          <p className="text-sm text-purple-700 dark:text-purple-300 leading-relaxed">
            💪 تنافس مع الآخرين في رحلة التغيير الإيجابي
            <br />
            كل يوم جديد هو فرصة للتقدم أكثر!
          </p>
        </CardContent>
      </Card>

      {/* Future Feature Notice */}
      <Card className="border-dashed border-2 border-muted-foreground/20">
        <CardContent className="p-4 text-center">
          <p className="text-sm text-muted-foreground">🔜 قريباً: إمكانية التنافس مع الأصدقاء والعائلة</p>
        </CardContent>
      </Card>
    </div>
  )
}
