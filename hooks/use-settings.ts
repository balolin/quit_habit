"use client"

import { useState, useEffect } from "react"

interface AppSettings {
  notificationsEnabled: boolean
  reminderTime: string
  theme: "light" | "dark" | "system"
}

const SETTINGS_STORAGE_KEY = "habit-tracker-settings"

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>({
    notificationsEnabled: false,
    reminderTime: "09:00",
    theme: "system",
  })

  const [isLoaded, setIsLoaded] = useState(false)

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY)
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings)
        setSettings(parsed)
      } catch (error) {
        console.error("Error parsing settings:", error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save settings to localStorage whenever settings change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings))
    }
  }, [settings, isLoaded])

  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const resetSettings = () => {
    setSettings({
      notificationsEnabled: false,
      reminderTime: "09:00",
      theme: "system",
    })
  }

  return {
    settings,
    updateSetting,
    resetSettings,
    isLoaded,
  }
}
