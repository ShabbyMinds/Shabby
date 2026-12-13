"use client"

import { useLayoutEffect, useRef } from "react"
import { ArrowRight, Bot, Code, Smartphone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import AnimatedButton from "./animated-button"
import CountingStats from "./counting-stats"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import HeroFloats from "./hero-floats"
import { gsap, prefersReducedMotion } from "./motion/gsap"

const stats = [
  { value: 200, suffix: "+", label: "Projects Delivered" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
  { value: 50, suffix: "+", label: "AI Solutions Built" },
]

const techStack = [
  { name: "React", logo: "/tech/react.png" },
  { name: "Next.js", logo: "/tech/nextjs.png" },
  { name: "TypeScript", logo: "/tech/typescript.png" },
  { name: "Node.js", logo: "/tech/nodejs.png" },
  { name: "MongoDB", logo: "/tech/mongodb.webp" },
  { name: "AWS", logo: "/tech/aws.png" },
  { name: "Docker", logo: "/tech/docker.webp" },
  { name: "Tailwind", logo: "/tech/tailwind.png" },
]

const offerings = [
  { icon: Bot, title: "AI Automation", sub: "Smart Solutions", tint: "bg-blush" },
  { icon: Code, title: "Web Development", sub: "Modern Apps", tint: "bg-sky-light" },
  { icon: Smartphone, title: "Mobile Apps", sub: "iOS & Android", tint: "bg-sage/60" },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  // As the next section rises, the hero blurs and fades out
  useLayoutEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        opacity: 0,
        filter: "blur(2rem)",
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "55% 45%", end: "bottom top", scrub: 0.75 },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[100svh] overflow-hidden pb-16 pt-32 md:pt-40">
      {/* Soft pastel wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[36rem] w-[36rem] rounded-full bg-blush-light/70 blur-[120px]" />
        <div className="absolute -right-40 top-40 h-[30rem] w-[30rem] rounded-full bg-sky-light/40 blur-[120px]" />
      </div>

      {/* Drifting depth-of-field cards */}
      <HeroFloats />

      <div ref={contentRef} className="u-container relative z-10">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal trigger="load" delay={0.1} y="1rem">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm ring-1 ring-ink/10 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
              Your White-Label Tech Partner
            </span>
          </Reveal>

          <SplitText as="h1" trigger="load" delay={0.2} className="t-display mt-8 text-balance">
            Launch your own tech agency <em className="italic text-brand">without technical</em> expertise.
          </SplitText>

          <Reveal trigger="load" delay={0.7}>
            <p className="t-large mx-auto mt-8 max-w-2xl text-ink/65">
              Offer cutting-edge AI &amp; Web solutions to your clients under &ldquo;YOUR&rdquo; brand, powered by our
              expert team. You sell, we build, you profit.
            </p>
          </Reveal>

          <Reveal trigger="load" delay={0.9} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/become-partner">
              <AnimatedButton size="lg">
                Start Earning <ArrowRight className="h-4 w-4" />
              </AnimatedButton>
            </Link>
            <Link href="/services">
              <AnimatedButton variant="outline" size="lg">
                View Services
              </AnimatedButton>
            </Link>
          </Reveal>

          <Reveal trigger="load" delay={1.1} stagger={0.1} className="mt-14 flex flex-wrap items-center justify-center gap-3">
            {offerings.map(({ icon: Icon, title, sub, tint }) => (
              <div
                key={title}
                className="group flex items-center gap-3 rounded-full bg-white/70 py-2 pl-2 pr-5 ring-1 ring-ink/5 backdrop-blur transition-transform duration-500 ease-out-expo hover:-translate-y-0.5"
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${tint} transition-transform duration-500 ease-out-expo group-hover:rotate-[-8deg] group-hover:scale-110`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-sm font-medium">{title}</span>
                  <span className="block text-xs text-ink/50">{sub}</span>
                </span>
              </div>
            ))}
          </Reveal>

          <CountingStats stats={stats} />
        </div>
      </div>

      {/* Tech marquee */}
      <Reveal trigger="load" delay={1.4} className="relative z-10 mt-20">
        <p className="t-eyebrow mb-6 text-center text-ink/45">Built with cutting-edge technologies</p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
          <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {[...techStack, ...techStack, ...techStack, ...techStack].map((tech, i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-full bg-white/70 px-5 py-2.5 ring-1 ring-ink/5">
                <Image src={tech.logo} alt={tech.name} width={20} height={20} className="h-5 w-5 object-contain" />
                <span className="text-sm text-ink/70">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
