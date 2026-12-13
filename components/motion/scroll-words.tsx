"use client"

import { useLayoutEffect, useRef } from "react"
import { gsap, prefersReducedMotion } from "./gsap"

/**
 * Large statement whose words light up one by one as the section scrolls past
 * (scrubbed opacity), for big centre-stage statements.
 */
export default function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".split-word"),
        { opacity: 0.12, filter: "blur(4px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [text])

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="split-word">
          {w}
          {" "}
        </span>
      ))}
    </p>
  )
}
