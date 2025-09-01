import type React from "react"
import type { Metadata } from "next"
import { Changa } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const changa = Changa({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-changa",
})

export const metadata: Metadata = {
  title: "رحلتي - عداد الإقلاع عن العادة",
  description: "تطبيق توعوي وتحفيزي يساعد على الإقلاع عن العادات السيئة",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head><link rel="manifest" href="/manifest.json" />
      <meta name="theme-color" content="#2196f3" /></head>
       <body className={`font-sans ${changa.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
       </body>
    </html>
  )
}
