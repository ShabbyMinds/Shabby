"use client"

import { useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface CountingStatsProps {
  stats: Array<{
    value: number
    suffix: string
    label: string
  }>
  className?: string
  dark?: boolean
}

/** Numbers count up with an ease-out curve when scrolled into view. */
export default function CountingStats({ stats, className, dark }: CountingStatsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    if (!isInView) return
    const duration = 2200
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 4)
      setCounts(stats.map((s) => Math.round(s.value * eased)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isInView, stats])

  return (
    <div
      ref={ref}
      className={cn(
        "mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x",
        dark ? "divide-white/10" : "divide-ink/10",
        className,
      )}
    >
      {stats.map((stat, index) => (
        <div key={index} className="px-2 text-center">
          <div className="font-serif text-4xl tabular-nums tracking-display sm:text-6xl">
            {counts[index]}
            <span className={dark ? "text-blush" : "text-brand"}>{stat.suffix}</span>
          </div>
          <div className={cn("mt-1 text-xs sm:text-sm", dark ? "text-cream/50" : "text-ink/50")}>{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
