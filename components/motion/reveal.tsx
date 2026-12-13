"use client"

import { useLayoutEffect, useRef } from "react"
import type React from "react"
import { gsap, EASE, prefersReducedMotion } from "./gsap"

type Props = {
  children: React.ReactNode
  className?: string
  as?: keyof JSX.IntrinsicElements
  /** Animate each direct child in turn instead of the wrapper as one block */
  stagger?: number
  delay?: number
  y?: string
  blur?: boolean
  trigger?: "load" | "scroll"
  style?: React.CSSProperties
}

/** Blur-up reveal for blocks: opacity 0, translateY 4rem and blur, easing into place. */
export default function Reveal({
  children,
  className,
  as = "div",
  stagger,
  delay = 0,
  y = "3rem",
  blur = true,
  trigger = "scroll",
  style,
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const targets = stagger ? Array.from(el.children) : el
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y,
        filter: blur ? "blur(0.75rem)" : "none",
        duration: 1.4,
        delay,
        stagger: stagger || 0,
        ease: EASE,
        clearProps: "filter",
        scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
      })
    }, el)
    return () => ctx.revert()
  }, [stagger, delay, y, blur, trigger])

  const Tag = as as React.ElementType
  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  )
}
