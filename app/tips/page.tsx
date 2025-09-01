import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { dailyTips } from "@/lib/tips"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function TipsPage() {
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
            <h1 className="text-2xl font-bold text-foreground">النصائح</h1>
            <p className="text-muted-foreground text-sm">جميع النصائح التحفيزية</p>
          </div>
        </div>

        {/* Tips List */}
        <div className="space-y-4">
          {dailyTips.map((tip, index) => (
            <Card key={index} className="hover:bg-accent/5 transition-colors">
              <CardContent className="pt-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">{index + 1}</span>
                  </div>
                  <p className="text-foreground leading-relaxed text-pretty flex-1">{tip}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom spacing */}
        <div className="h-8" />
      </div>
    </div>
  )
}
