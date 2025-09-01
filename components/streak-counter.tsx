"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useStreak } from "@/hooks/use-streak"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function StreakCounter() {
  const { currentStreak, bestStreak, resetStreak, isLoaded } = useStreak()

  if (!isLoaded) {
    return (
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="text-lg">الأيام المنجزة</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-6xl font-bold text-muted-foreground mb-4">...</div>
          <p className="text-muted-foreground mb-4">جاري التحميل</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Main Counter Card */}
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="text-lg">الأيام المنجزة</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-6xl font-bold text-primary mb-4">{currentStreak}</div>
          <p className="text-muted-foreground mb-4">
            {currentStreak === 0
              ? "ابدأ رحلتك اليوم"
              : currentStreak === 1
                ? "يوم واحد من النجاح"
                : `${currentStreak} أيام من النجاح`}
          </p>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="w-full">
                سجّل انتكاسة
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="max-w-sm mx-auto">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-right">تأكيد الانتكاسة</AlertDialogTitle>
                <AlertDialogDescription className="text-right leading-relaxed">
                  هل أنت متأكد من تسجيل انتكاسة؟ سيتم إعادة تعيين العداد إلى الصفر. تذكر أن كل انتكاسة هي درس وليس نهاية
                  الرحلة.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="flex-row-reverse gap-2">
                <AlertDialogAction
                  onClick={resetStreak}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  نعم، سجّل الانتكاسة
                </AlertDialogAction>
                <AlertDialogCancel>إلغاء</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>

      {/* Best Streak Display */}
      {bestStreak > 0 && (
        <Card className="text-center bg-secondary/10">
          <CardContent className="pt-4">
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="text-sm text-muted-foreground">أفضل إنجاز</p>
                <p className="text-xl font-bold text-secondary">{bestStreak} يوم</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
