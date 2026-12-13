"use client"

import { useState, useEffect } from "react"

interface WorldClockProps {
  timezone: string
  label: string
}

export default function WorldClock({ timezone, label }: WorldClockProps) {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }),
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [timezone])

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[0.07]">
      <div className="flex items-center justify-between">
        <span className="t-eyebrow text-cream/40 transition-colors duration-500 group-hover:text-blush">{label}</span>
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
        </span>
      </div>
      {/* Placeholder until mounted to avoid a hydration mismatch */}
      <div className="mt-2 h-6 font-dot text-lg tabular-nums text-cream/90">
        {time || <span className="inline-block h-4 w-20 animate-pulse rounded bg-white/10" />}
      </div>
    </div>
  )
}
