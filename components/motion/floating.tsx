"use client"

import { useEffect, useRef } from "react"
import type React from "react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap"
import { cn } from "@/lib/utils"

/**
 * Depth-of-field floating field.
 *
 * Every <FloatItem depth={0..1}> lives on its own plane:
 *  - far items (low depth) are small, faint and fully blurred out; near items are crisp
 *  - drift: far items float up out of the window (blurring out) and rise back from below
 *    (blurring in); mid/near items bob in place and periodically dissolve into a blur and return
 *  - scroll: nearer planes travel further as the page scrolls (parallax between planes)
 *  - pointer: nearer planes follow the mouse more strongly
 * so the planes always move relative to one another.
 */
export default function Floating({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-float]"))
    const depthOf = (el: HTMLElement) => Number(el.dataset.depth ?? 1)
    const speeds = new Map<HTMLElement, number>()
    const timelines = new Map<HTMLElement, gsap.core.Timeline>()
    const baseSpeed = 45 // px/s drift for far planes

    // --- Drift + blur in / blur out -------------------------------------------
    // Visibility (opacity / blur / scale) runs on the scroll layer so it never fights the
    // drift (outer y), the entrance (outer opacity) or the pointer layer (x / y / rotation).
    // Far planes (depth < 0.5) loop out of the window and back: they blur out as they leave
    // the top and blur back in as they rise from the bottom.
    // Mid/near planes bob in place and every few seconds dissolve into a blur, then come back.
    const visTimelines = new Map<HTMLElement, gsap.core.Timeline>()
    const visLayer = (el: HTMLElement) => el.querySelector<HTMLElement>("[data-scroll-layer]")!
    const HIDDEN = { opacity: 0, filter: "blur(22px)", scale: 0.9 }
    const SHOWN = { opacity: 1, filter: "blur(0px)", scale: 1 }

    const build = () => {
      items.forEach((el) => {
        timelines.get(el)?.kill()
        visTimelines.get(el)?.kill()
        const depth = depthOf(el)
        const vis = visLayer(el)
        if (!speeds.has(el)) speeds.set(el, baseSpeed * (0.35 + depth) * gsap.utils.random(0.6, 1))
        const speed = speeds.get(el)!

        if (depth >= 0.5) {
          const bob = gsap.timeline({ repeat: -1, yoyo: true })
          bob.to(el, { y: -gsap.utils.random(14, 34) * depth, duration: gsap.utils.random(2.8, 4.4), ease: "sine.inOut" })
          timelines.set(el, bob)

          gsap.set(vis, SHOWN)
          const breathe = gsap.timeline({
            repeat: -1,
            delay: gsap.utils.random(2.5, 7),
            repeatDelay: gsap.utils.random(5, 9),
          })
          breathe
            .to(vis, { ...HIDDEN, duration: 1.1, ease: "power2.in" })
            .to(vis, { ...SHOWN, duration: 1.4, ease: "power3.out" }, "+=1.2")
          visTimelines.set(el, breathe)
          return
        }

        const y = Number(gsap.getProperty(el, "y")) || 0
        const rect = el.getBoundingClientRect()
        const restTop = rect.top + window.scrollY - y
        const distanceToTop = restTop + rect.height
        const distanceBelow = Math.max(1, window.innerHeight - restTop)
        const up = distanceToTop / speed
        const down = distanceBelow / speed
        const fadeOut = Math.min(180 / speed, up * 0.45)
        const fadeIn = Math.min(260 / speed, down * 0.5)

        const tl = gsap.timeline({ repeat: -1 })
        tl.fromTo(el, { y: 0 }, { y: -distanceToTop, duration: up, ease: "none", immediateRender: false })
          .fromTo(vis, SHOWN, { ...HIDDEN, duration: fadeOut, ease: "power2.in", immediateRender: false }, up - fadeOut)
          .set(el, { y: distanceBelow }, up)
          .to(el, { y: 0, duration: down, ease: "none" }, up)
          .fromTo(vis, HIDDEN, { ...SHOWN, duration: fadeIn, ease: "power2.out", immediateRender: false }, up)
        if (y > 0) tl.time(up + Math.max(0, distanceBelow - y) / speed)
        else if (y < 0) tl.time(Math.min(-y, distanceToTop) / speed)
        timelines.set(el, tl)
      })
    }

    // Entrance: planes fade in back-to-front
    const ordered = [...items].sort((a, b) => depthOf(a) - depthOf(b))
    gsap.fromTo(
      ordered,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.8, stagger: 0.07, ease: "power3.out", delay: 0.2 },
    )
    build()

    // --- Scroll parallax (separate layer so it composes with the drift) ----
    const scrollTweens = items.map((el) => {
      const layer = el.querySelector<HTMLElement>("[data-scroll-layer]")
      return gsap.to(layer, {
        y: () => -window.innerHeight * 0.55 * depthOf(el),
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
      })
    })

    // --- Pointer parallax --------------------------------------------------
    const movers = items.map((el) => {
      const layer = el.querySelector<HTMLElement>("[data-pointer-layer]")!
      return {
        depth: depthOf(el),
        x: gsap.quickTo(layer, "x", { duration: 1.1, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 1.1, ease: "power3.out" }),
        r: gsap.quickTo(layer, "rotation", { duration: 1.4, ease: "power3.out" }),
      }
    })
    const onPointer = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      movers.forEach((m) => {
        const amp = 18 + 60 * m.depth
        m.x(-nx * amp)
        m.y(-ny * amp * 0.7)
        m.r(nx * 4 * m.depth)
      })
    }
    window.addEventListener("pointermove", onPointer, { passive: true })

    // Rebuild drift on real resizes
    let lastW = window.innerWidth
    let lastH = window.innerHeight
    let t = 0
    const onResize = () => {
      clearTimeout(t)
      t = window.setTimeout(() => {
        if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) <= 150) return
        lastW = window.innerWidth
        lastH = window.innerHeight
        build()
        ScrollTrigger.refresh()
      }, 200)
    }
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("resize", onResize)
      window.removeEventListener("pointermove", onPointer)
      timelines.forEach((tl) => tl.kill())
      visTimelines.forEach((tl) => tl.kill())
      scrollTweens.forEach((tw) => {
        tw.scrollTrigger?.kill()
        tw.kill()
      })
      gsap.killTweensOf(items)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** One floating element on a depth plane (0 = far & fully blurred, 1 = near & sharp). */
export function FloatItem({
  depth,
  className,
  children,
}: {
  depth: number
  className?: string
  children: React.ReactNode
}) {
  const blur = Math.pow(1 - depth, 2.4) * 22
  const scale = 0.72 + 0.28 * depth
  const opacity = 0.4 + 0.6 * depth
  return (
    <div
      data-float
      data-depth={depth}
      className={cn("absolute will-change-transform", className)}
      style={{ zIndex: Math.round(depth * 10) }}
    >
      <div data-scroll-layer className="will-change-transform">
        <div data-pointer-layer className="will-change-transform">
          <div
            style={{
              filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
              transform: `scale(${scale.toFixed(3)})`,
              opacity,
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
