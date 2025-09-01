import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StatisticsDisplay } from "@/components/statistics-display"

export default function StatisticsPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="p-2">
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">الإحصائيات</h1>
            <p className="text-muted-foreground text-sm">تتبع تقدمك ونجاحاتك</p>
          </div>
        </div>

        {/* Statistics Display */}
        <StatisticsDisplay />
      </div>
    </div>
  )
}
