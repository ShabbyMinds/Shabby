"use client"

import { Children, cloneElement, isValidElement, useLayoutEffect, useRef } from "react"
import type React from "react"
import { gsap, EASE, BLUR_IN, prefersReducedMotion } from "./gsap"

type Props = {
  children: React.ReactNode
  as?: keyof JSX.IntrinsicElements
  className?: string
  /** "load" animates on mount, "scroll" when it enters the viewport */
  trigger?: "load" | "scroll"
  delay?: number
  stagger?: number
}

function splitNode(node: React.ReactNode, keyPrefix = "w"): React.ReactNode {
  if (typeof node === "string") {
    const parts = node.split(/(\s+)/)
    return parts.map((part, i) =>
      /^\s+$/.test(part) ? (
        part
      ) : part ? (
        <span key={`${keyPrefix}-${i}`} className="split-word">
          {part}
        </span>
      ) : null,
    )
  }
  if (Array.isArray(node)) return node.map((n, i) => splitNode(n, `${keyPrefix}-${i}`))
  if (isValidElement(node)) {
    const el = node as React.ReactElement<{ children?: React.ReactNode }>
    if (el.type === "br") return el
    // Keep a phrase whole (e.g. a gradient accent) and reveal it as a single unit
    if ((el.props as Record<string, unknown>)["data-nosplit"] !== undefined) {
      return (
        <span key={keyPrefix} className="split-word">
          {el}
        </span>
      )
    }
    return cloneElement(el, {}, splitNode(el.props.children, keyPrefix))
  }
  return node
}

/**
 * Word-by-word blur-up reveal: each word starts blurred, transparent and pushed down,
 * then settles with a short stagger.
 */
export default function SplitText({
  children,
  as = "div",
  className,
  trigger = "scroll",
  delay = 0,
  stagger = 0.08,
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const words = el.querySelectorAll(".split-word")
    const ctx = gsap.context(() => {
      gsap.from(words, {
        ...BLUR_IN,
        duration: 1.4,
        stagger,
        delay,
        ease: EASE,
        scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
      })
    }, el)
    return () => ctx.revert()
  }, [trigger, delay, stagger])

  const Tag = as as React.ElementType
  return (
    <Tag ref={ref} className={className}>
      {Children.map(children, (c, i) => splitNode(c, `s${i}`))}
    </Tag>
  )
}
