"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
  gsap.ticker.lagSmoothing(0)
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

// Shared motion vocabulary
export const EASE = "power3.out"
export const BLUR_IN = { filter: "blur(1rem)", opacity: 0, yPercent: 50 }

export { gsap, ScrollTrigger }
