"use client"

import { useState, useEffect } from "react"

interface StreakData {
  currentStreak: number
  bestStreak: number
  lastResetDate: string
  totalRelapses: number
  startDate: string
  relapseHistory: string[]
}

const STORAGE_KEY = "habit-tracker-streak"

export function useStreak() {
  const [streakData, setStreakData] = useState<StreakData>({
    currentStreak: 0,
    bestStreak: 0,
    lastResetDate: new Date().toISOString(),
    totalRelapses: 0,
    startDate: new Date().toISOString(),
    relapseHistory: [],
  })

  const [isLoaded, setIsLoaded] = useState(false)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY)
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        if (!parsed.relapseHistory) {
          parsed.relapseHistory = []
        }
        setStreakData(parsed)
      } catch (error) {
        console.error("Error parsing streak data:", error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save data to localStorage whenever streakData changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(streakData))
    }
  }, [streakData, isLoaded])

  // Calculate current streak based on last reset date
  const getCurrentStreak = () => {
    if (!streakData.lastResetDate) return 0

    const lastReset = new Date(streakData.lastResetDate)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - lastReset.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    return diffDays
  }

  const resetStreak = () => {
    const currentStreak = getCurrentStreak()
    const newBestStreak = Math.max(currentStreak, streakData.bestStreak)
    const resetDate = new Date().toISOString()

    setStreakData((prev) => ({
      ...prev,
      currentStreak: 0,
      bestStreak: newBestStreak,
      lastResetDate: resetDate,
      totalRelapses: prev.totalRelapses + 1,
      relapseHistory: [...prev.relapseHistory, resetDate],
    }))
  }

  const updateLastResetDate = (date: Date) => {
    setStreakData((prev) => ({
      ...prev,
      lastResetDate: date.toISOString(),
    }))
  }

  const resetAllData = () => {
    const now = new Date().toISOString()
    setStreakData({
      currentStreak: 0,
      bestStreak: 0,
      lastResetDate: now,
      totalRelapses: 0,
      startDate: now,
      relapseHistory: [],
    })
  }

  const exportData = () => {
    return JSON.stringify(streakData, null, 2)
  }

  const importData = (jsonData: string) => {
    try {
      const parsed = JSON.parse(jsonData)
      if (!parsed.relapseHistory) {
        parsed.relapseHistory = []
      }
      setStreakData(parsed)
      return true
    } catch (error) {
      console.error("Error importing data:", error)
      return false
    }
  }

  const getTotalDaysSinceStart = () => {
    const start = new Date(streakData.startDate)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - start.getTime())
    return Math.floor(diffTime / (1000 * 60 * 60 * 24))
  }

  const getSuccessRate = () => {
    const totalDays = getTotalDaysSinceStart()
    if (totalDays === 0) return 100
    const successfulDays = totalDays - streakData.totalRelapses
    return Math.max(0, Math.round((successfulDays / totalDays) * 100))
  }

  const currentStreak = getCurrentStreak()

  return {
    currentStreak,
    bestStreak: Math.max(currentStreak, streakData.bestStreak),
    totalRelapses: streakData.totalRelapses,
    lastResetDate: streakData.lastResetDate,
    startDate: streakData.startDate,
    relapseHistory: streakData.relapseHistory,
    resetStreak,
    updateLastResetDate,
    resetAllData, // Expose new functions
    exportData,
    importData,
    getTotalDaysSinceStart,
    getSuccessRate,
    isLoaded,
  }
}
