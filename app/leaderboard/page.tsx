import { Button } from "@/components/ui/button"
import { Leaderboard } from "@/components/leaderboard"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between py-4">
          <h1 className="text-2xl font-bold text-foreground">قائمة المتصدرين</h1>
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Leaderboard Component */}
        <Leaderboard />
      </div>
    </div>
  )
}
