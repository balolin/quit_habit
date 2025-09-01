import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Play, ExternalLink } from "lucide-react"

export default function VideosPage() {
  const playlistId = "PLHQ7005x52n1w9h_3NlzNKGB3fmstWFHa"
  const playlistUrl = `https://youtube.com/playlist?list=${playlistId}`

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">مقاطع تحفيزية</h1>
        </div>

        {/* YouTube Playlist Embed */}
        <Card className="material-shadow rounded-2xl border-0 bg-card overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-center flex items-center justify-center gap-2">
              <Play className="h-5 w-5 text-red-500" />
              قائمة تشغيل تحفيزية
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/videoseries?list=${playlistId}&rel=0&modestbranding=1`}
                title="قائمة تشغيل تحفيزية"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-b-2xl"
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-4">
          <a href={playlistUrl} target="_blank" rel="noopener noreferrer" className="block">
            <Button
              variant="outline"
              className="w-full h-14 material-shadow rounded-2xl border-0 bg-card hover:material-shadow-md transition-all duration-200 flex items-center justify-center gap-3"
            >
              <ExternalLink className="h-5 w-5 text-primary" />
              <span className="text-base font-medium">فتح في يوتيوب</span>
            </Button>
          </a>
        </div>

        {/* Description */}
        <Card className="material-shadow rounded-2xl border-0 bg-card">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground leading-relaxed text-center text-balance">
              مجموعة من المقاطع التحفيزية والتوعوية لمساعدتك في رحلة الإقلاع عن العادات السيئة. استمع إليها يومياً لتقوية
              عزيمتك وإرادتك.
            </p>
          </CardContent>
        </Card>

        <div className="text-center pt-4 pb-4">
          <p className="text-xs text-muted-foreground">المحتوى من يوتيوب - تأكد من اتصالك بالإنترنت</p>
        </div>
      </div>
    </div>
  )
}
