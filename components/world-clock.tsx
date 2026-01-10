"use client"

import { useState, useEffect } from "react"
import { Clock } from 'lucide-react'

interface WorldClockProps {
  timezone: string
  label: string
}

export default function WorldClock({ timezone, label }: WorldClockProps) {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const options: Intl.DateTimeFormatOptions = {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }
      setTime(now.toLocaleTimeString('en-US', options))
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)

    return () => clearInterval(timer)
  }, [timezone])

  // Prevent hydration mismatch by returning null on server or a placeholder
  // Prevent hydration mismatch by returning null on server or a placeholder
  if (!time) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-white/5 bg-white/5 p-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-white/5 animate-pulse" />
          <div className="space-y-2">
            <div className="h-3 w-12 rounded bg-white/5 animate-pulse" />
            <div className="h-4 w-20 rounded bg-white/5 animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/5 p-4 transition-all duration-300 hover:bg-white/10 hover:border-white/10 backdrop-blur-sm min-w-[140px]">
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-[family-name:var(--font-dot-gothic)] text-xs font-medium uppercase tracking-wider text-gray-500 group-hover:text-red-400 transition-colors duration-300">
            {label}
          </span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="font-[family-name:var(--font-dot-gothic)] text-xl font-semibold text-gray-200 group-hover:text-white transition-colors duration-300 tracking-tight">
              {time}
            </span>
          </div>
        </div>

        {/* Animated Icon/Indicator */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-gray-400 transition-colors duration-300 group-hover:bg-red-500/10 group-hover:text-red-500">
          <Clock className="h-4 w-4" />
        </div>
      </div>

      {/* Live Indicator */}
      <div className="absolute top-2 right-2 flex items-center gap-1">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </span>
      </div>
    </div>
  )
}
