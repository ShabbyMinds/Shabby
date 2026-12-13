"use client"

import { useLayoutEffect, useRef } from "react"
import { gsap, prefersReducedMotion } from "./gsap"

type Props = {
  d: string
  viewBox: string
  className?: string
  stroke?: string
  strokeWidth?: number
  start?: string
  end?: string
  /** Element (selector) whose scroll range drives the drawing; defaults to the svg itself */
  trigger?: string
}

/** An SVG path that draws itself as you scroll (scrubbed stroke-dashoffset). */
export default function DrawLine({
  d,
  viewBox,
  className,
  stroke = "currentColor",
  strokeWidth = 2,
  start = "top 70%",
  end = "bottom 30%",
  trigger,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  useLayoutEffect(() => {
    const path = pathRef.current
    if (!path) return
    const len = path.getTotalLength()
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: trigger || svgRef.current, start, end, scrub: true },
        },
      )
    })
    return () => ctx.revert()
  }, [start, end, trigger])

  return (
    <svg ref={svgRef} viewBox={viewBox} fill="none" className={className} preserveAspectRatio="none" aria-hidden>
      <path
        ref={pathRef}
        d={d}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
