"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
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
import { useStreak } from "@/hooks/use-streak"
import { useSettings } from "@/hooks/use-settings"
import { useState } from "react"
import { Calendar, Download, Upload, Trash2, Bell, Clock } from "lucide-react"

export function SettingsForm() {
  const {
    lastResetDate,
    updateLastResetDate,
    resetAllData,
    exportData,
    importData,
    isLoaded: streakLoaded,
  } = useStreak()

  const { settings, updateSetting, isLoaded: settingsLoaded } = useSettings()
  const [dateInput, setDateInput] = useState("")
  const [importText, setImportText] = useState("")

  if (!streakLoaded || !settingsLoaded) {
    return (
      <div className="space-y-4">
        <Card className="animate-pulse">
          <CardContent className="pt-4">
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-8 bg-muted rounded"></div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleDateUpdate = () => {
    if (dateInput) {
      const newDate = new Date(dateInput)
      if (!isNaN(newDate.getTime())) {
        updateLastResetDate(newDate)
        setDateInput("")
      }
    }
  }

  const handleExportData = () => {
    const data = exportData()
    const blob = new Blob([data], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `habit-tracker-backup-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleImportData = () => {
    if (importText.trim()) {
      const success = importData(importText.trim())
      if (success) {
        setImportText("")
        alert("تم استيراد البيانات بنجاح!")
      } else {
        alert("خطأ في استيراد البيانات. تأكد من صحة الملف.")
      }
    }
  }

  const currentDate = new Date(lastResetDate).toISOString().split("T")[0]

  return (
    <div className="space-y-6">
      {/* Date Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            إعدادات التاريخ
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="current-date" className="text-sm text-muted-foreground">
              تاريخ آخر انتكاسة
            </Label>
            <p className="text-sm font-medium mb-2">
              {new Date(lastResetDate).toLocaleDateString("ar-SA", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-date">تعديل التاريخ</Label>
            <div className="flex gap-2">
              <Input
                id="new-date"
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                max={new Date().toISOString().split("T")[0]}
              />
              <Button onClick={handleDateUpdate} disabled={!dateInput}>
                تحديث
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="h-5 w-5" />
            إعدادات التذكير
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="notifications" className="text-sm font-medium">
                تفعيل التذكيرات اليومية
              </Label>
              <p className="text-xs text-muted-foreground">تذكيرات تحفيزية يومية (متاح في التطبيقات المحمولة)</p>
            </div>
            <Switch
              id="notifications"
              checked={settings.notificationsEnabled}
              onCheckedChange={(checked) => updateSetting("notificationsEnabled", checked)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reminder-time" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              وقت التذكير
            </Label>
            <Input
              id="reminder-time"
              type="time"
              value={settings.reminderTime}
              onChange={(e) => updateSetting("reminderTime", e.target.value)}
              disabled={!settings.notificationsEnabled}
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">إدارة البيانات</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={handleExportData} className="flex items-center gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              تصدير البيانات
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Upload className="h-4 w-4" />
                  استيراد البيانات
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="max-w-sm mx-auto">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-right">استيراد البيانات</AlertDialogTitle>
                  <AlertDialogDescription className="text-right">
                    الصق محتوى ملف النسخ الاحتياطي هنا
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="py-4">
                  <textarea
                    className="w-full h-32 p-2 border rounded text-sm"
                    placeholder="الصق البيانات هنا..."
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                  />
                </div>
                <AlertDialogFooter className="flex-row-reverse gap-2">
                  <AlertDialogAction onClick={handleImportData} disabled={!importText.trim()}>
                    استيراد
                  </AlertDialogAction>
                  <AlertDialogCancel>إلغاء</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="w-full flex items-center gap-2">
                <Trash2 className="h-4 w-4" />
                حذف جميع البيانات
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="max-w-sm mx-auto">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-right">تأكيد الحذف</AlertDialogTitle>
                <AlertDialogDescription className="text-right leading-relaxed">
                  هل أنت متأكد من حذف جميع البيانات؟ سيتم فقدان جميع الإحصائيات والسجلات نهائياً. هذا الإجراء لا يمكن
                  التراجع عنه.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="flex-row-reverse gap-2">
                <AlertDialogAction
                  onClick={resetAllData}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  نعم، احذف كل شيء
                </AlertDialogAction>
                <AlertDialogCancel>إلغاء</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-lg">تنويه مهم</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            هذا التطبيق توعوي وداعم ذاتياً، وهو مصمم لمساعدتك في تتبع تقدمك الشخصي. التطبيق ليس بديلاً عن الاستشارة الطبية
            أو النفسية المتخصصة. إذا كنت تواجه صعوبات جدية، ننصحك بطلب المساعدة من المختصين.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
