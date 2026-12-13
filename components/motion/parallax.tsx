"use client"

import { useLayoutEffect, useRef } from "react"
import type React from "react"
import { gsap, prefersReducedMotion } from "./gsap"

type Props = {
  children: React.ReactNode
  className?: string
  /** yPercent at the moment the element enters the viewport */
  from?: number
  /** yPercent when it leaves */
  to?: number
  scrub?: number
}

/** Scrubbed vertical drift tied to scroll position. */
export default function Parallax({ children, className, from = 10, to = -10, scrub = 0.75 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: from },
        {
          yPercent: to,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [from, to, scrub])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
