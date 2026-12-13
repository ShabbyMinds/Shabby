"use client"

import type React from "react"
import { isValidElement, cloneElement } from "react"
import { ArrowRight, Clock, Users, Shield, Check, Brain } from "lucide-react"
import Link from "next/link"
import AnimatedButton from "./animated-button"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import Parallax from "./motion/parallax"
import { cn } from "@/lib/utils"

interface ServiceDetailProps {
  service: {
    id: string
    title: string
    icon: React.ReactNode
    description: string
    longDescription?: string
    features: string[]
    benefits: string[]
    process: string[]
    deliveryTime: string
    color: string
    useCases?: { title: string; description: string }[]
    technologies?: string[]
  }
}

// Map each service's colour name onto the editorial pastel palette (static classes so Tailwind keeps them)
const tints: Record<string, { bg: string; soft: string }> = {
  blue: { bg: "bg-sky-light", soft: "bg-sky-light/40" },
  cyan: { bg: "bg-sky-light", soft: "bg-sky-light/40" },
  purple: { bg: "bg-blush", soft: "bg-blush-light" },
  red: { bg: "bg-blush", soft: "bg-blush-light" },
  orange: { bg: "bg-blush-light", soft: "bg-blush-light/70" },
  green: { bg: "bg-sage", soft: "bg-sage/30" },
}

const iconByName: Record<string, React.ReactNode> = { Brain: <Brain /> }

function sizedIcon(icon: React.ReactNode) {
  const node = typeof icon === "string" ? iconByName[icon] ?? <Brain /> : icon
  return isValidElement<{ className?: string }>(node) ? cloneElement(node, { className: "h-7 w-7" }) : node
}

export default function ServiceDetailPage({ service }: ServiceDetailProps) {
  const tint = tints[service.color] ?? tints.blue

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
        <div aria-hidden className={cn("absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full blur-[120px]", tint.soft)} />
        <div className="u-container relative">
          <Reveal trigger="load" y="1rem" className="mb-8 flex flex-wrap items-center gap-3 text-sm">
            <Link href="/services" className="text-ink/50 transition-colors hover:text-ink">
              Services
            </Link>
            <span className="text-ink/25">/</span>
            <span>{service.title}</span>
          </Reveal>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal trigger="load" delay={0.1} y="1rem">
                <span className={cn("mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl", tint.bg)}>
                  {sizedIcon(service.icon)}
                </span>
              </Reveal>
              <SplitText as="h1" trigger="load" delay={0.15} className="t-display text-balance">
                {service.title}
              </SplitText>
              <Reveal trigger="load" delay={0.5}>
                <p className="t-large mt-8 max-w-2xl text-ink/65">{service.description}</p>
              </Reveal>
            </div>
            <Reveal trigger="load" delay={0.7} className="lg:col-span-4">
              <div className="space-y-3 rounded-[1.5rem] bg-white/70 p-6 ring-1 ring-ink/5 backdrop-blur">
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-ink/50" />
                  <span className="text-ink/60">Delivery</span>
                  <span className="ml-auto font-medium">{service.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-3 border-t border-ink/10 pt-3 text-sm">
                  <Users className="h-4 w-4 text-ink/50" />
                  <span className="text-ink/60">Partners</span>
                  <span className="ml-auto font-medium">150+</span>
                </div>
                <div className="flex items-center gap-3 border-t border-ink/10 pt-3 text-sm">
                  <Shield className="h-4 w-4 text-ink/50" />
                  <span className="text-ink/60">Enterprise-grade, 99.9% uptime</span>
                </div>
                <div className="flex gap-2 pt-3">
                  <Link href="/contact" className="flex-1">
                    <AnimatedButton className="w-full">
                      Get Quote <ArrowRight className="h-4 w-4" />
                    </AnimatedButton>
                  </Link>
                  <Link href="/become-partner" className="flex-1">
                    <AnimatedButton variant="outline" className="w-full">
                      Partner
                    </AnimatedButton>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overview + features */}
      <section className="u-container pb-24 md:pb-36">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal y="1rem">
              <p className="t-eyebrow mb-5 text-ink/45">Service Overview</p>
            </Reveal>
            <SplitText as="h2" className="t-h2">
              What&apos;s <em className="italic">included.</em>
            </SplitText>
            {service.longDescription && (
              <Reveal delay={0.15}>
                <p className="t-large mt-6 text-ink/65">{service.longDescription}</p>
              </Reveal>
            )}
          </div>
          <Reveal stagger={0.05} className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-7">
            {service.features.map((feature) => (
              <div
                key={feature}
                className="group flex items-center gap-3 rounded-2xl bg-white/70 p-4 ring-1 ring-ink/5 transition-colors duration-500 hover:bg-white"
              >
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-out-expo group-hover:scale-110", tint.bg)}>
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-ink/80">{feature}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Benefits (dark) */}
      <section data-nav="dark" className="u-section bg-ink text-cream">
        <div className="u-container">
          <div className="mb-14 grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
            <SplitText as="h2" className="t-h2">
              Why it <em className="italic text-blush">pays off.</em>
            </SplitText>
            <Reveal delay={0.15}>
              <p className="max-w-md text-cream/60 lg:ml-auto">
                Ready to offer this service to your clients? Deliver these results under your own brand.
              </p>
            </Reveal>
          </div>
          <Reveal stagger={0.08} className="grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((b, i) => (
              <div key={b} className="group bg-ink p-8 transition-colors duration-500 hover:bg-white/[0.04]">
                <span className="font-serif text-4xl text-cream/25 transition-colors duration-500 group-hover:text-blush">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-10 text-lg">{b}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Use cases + technologies (only some services provide these) */}
      {(service.useCases?.length || service.technologies?.length) && (
        <section className="u-section u-container">
          {service.useCases && (
            <>
              <SplitText as="h2" className="t-h2 mb-12">
                Use <em className="italic">cases.</em>
              </SplitText>
              <Reveal stagger={0.1} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {service.useCases.map((u) => (
                  <div key={u.title} className={cn("rounded-[1.5rem] p-8", tint.soft)}>
                    <h3 className="t-h4">{u.title}</h3>
                    <p className="mt-3 text-ink/65">{u.description}</p>
                  </div>
                ))}
              </Reveal>
            </>
          )}
          {service.technologies && (
            <Reveal className="mt-12 flex flex-wrap gap-2">
              {service.technologies.map((t) => (
                <span key={t} className="rounded-full bg-white px-4 py-2 text-sm ring-1 ring-ink/10">
                  {t}
                </span>
              ))}
            </Reveal>
          )}
        </section>
      )}

      {/* Process */}
      <section className="u-section u-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SplitText as="h2" className="t-h2">
                Our <em className="italic">process.</em>
              </SplitText>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-sm text-ink/60">
                  Contact us to learn more about our white-label partnership program.
                </p>
              </Reveal>
              <Parallax from={10} to={-10} className="mt-10 hidden lg:block">
                <div className={cn("aspect-[4/3] max-w-sm rounded-[1.75rem] p-6", tint.bg)}>
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-cream/80 p-5">
                    <span className="t-eyebrow text-ink/50">Delivery time</span>
                    <span className="font-serif text-5xl">{service.deliveryTime}</span>
                  </div>
                </div>
              </Parallax>
            </div>
          </div>
          <Reveal stagger={0.08} className="border-b border-ink/10 lg:col-span-7">
            {service.process.map((step, i) => (
              <div
                key={step}
                className="group flex items-center gap-6 border-t border-ink/10 py-7 transition-colors duration-500"
              >
                <span className="w-10 font-serif text-2xl text-ink/30 transition-colors duration-500 group-hover:text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-lg font-medium tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-2 md:text-xl">
                  {step}
                </span>
                <ArrowRight className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-60" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Explore other services */}
      <section className="u-container pb-28">
        <Reveal>
          <div className={cn("flex flex-col items-center rounded-[2rem] px-6 py-16 text-center", tint.soft)}>
            <SplitText as="h2" className="t-h2">
              Explore other <em className="italic">services.</em>
            </SplitText>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/services">
                <AnimatedButton>View All Services</AnimatedButton>
              </Link>
              <Link href="/pricing">
                <AnimatedButton variant="outline">View Pricing</AnimatedButton>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
