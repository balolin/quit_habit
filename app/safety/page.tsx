"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SafetyModeToggle } from "@/components/safety-mode-toggle"
import Link from "next/link"
import { ArrowRight, ExternalLink, Shield, Smartphone, Globe, Router } from "lucide-react"

export default function SafetyPage() {
  const blockingTools = [
    {
      name: "CleanBrowsing DNS",
      description: "خدمة DNS مجانية لحجب المحتوى الضار",
      url: "https://cleanbrowsing.org",
      type: "dns",
      icon: Globe,
    },
    {
      name: "BlockSite",
      description: "تطبيق لحجب المواقع والتطبيقات",
      url: "https://blocksite.co",
      type: "app",
      icon: Smartphone,
    },
    {
      name: "OpenDNS",
      description: "حماية على مستوى الشبكة",
      url: "https://www.opendns.com",
      type: "dns",
      icon: Router,
    },
    {
      name: "Cold Turkey Blocker",
      description: "أداة قوية لحجب المواقع والتطبيقات",
      url: "https://getcoldturkey.com",
      type: "software",
      icon: Shield,
    },
  ]

  const safesearchLinks = [
    {
      name: "Google SafeSearch",
      url: "https://www.google.com/preferences#languages",
      description: "تفعيل البحث الآمن في جوجل",
    },
    {
      name: "Bing SafeSearch",
      url: "https://www.bing.com/account/general",
      description: "تفعيل البحث الآمن في بينج",
    },
    {
      name: "YouTube Restricted Mode",
      url: "https://www.youtube.com/account_playback",
      description: "تفعيل الوضع المقيد في يوتيوب",
    },
  ]

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3 py-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">مكافحة الإباحية</h1>
            <p className="text-sm text-muted-foreground">أدوات الحماية والأمان</p>
          </div>
        </div>

        {/* Safety Mode Toggle */}
        <SafetyModeToggle />

        {/* Blocking Tools */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">أدوات الحجب والحماية</h2>

          {blockingTools.map((tool, index) => {
            const IconComponent = tool.icon
            return (
              <Card key={index} className="border-purple-200 dark:border-purple-800">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <IconComponent className="h-5 w-5 text-purple-600" />
                    <div className="flex-1">
                      <CardTitle className="text-base">{tool.name}</CardTitle>
                      <CardDescription className="text-sm">{tool.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => window.open(tool.url, "_blank")}
                  >
                    <ExternalLink className="h-4 w-4 ml-2" />
                    فتح الموقع
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* SafeSearch Settings */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">إعدادات البحث الآمن</h2>

          {safesearchLinks.map((link, index) => (
            <Card key={index} className="border-green-200 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-foreground">{link.name}</h3>
                    <p className="text-sm text-muted-foreground">{link.description}</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => window.open(link.url, "_blank")}>
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Important Notice */}
        <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
                <p className="font-medium mb-2">تنبيه مهم:</p>
                <p>
                  هذه الأدوات مساعدة وليست حلولاً نهائية. الإرادة القوية والدعم النفسي هما الأساس في التغلب على أي إدمان.
                  اطلب المساعدة المهنية عند الحاجة.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
