"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Check, X, Globe, Smartphone, Zap, Shield, Users, BarChart3, Clock, Star, ArrowRight } from "lucide-react"
import Link from "next/link"
import AnimatedButton from "./animated-button"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import Parallax from "./motion/parallax"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const

function Cell({ value, highlight }: { value: boolean | string; highlight?: boolean }) {
  if (value === true)
    return (
      <span className={cn("mx-auto flex h-6 w-6 items-center justify-center rounded-full", highlight ? "bg-ink text-cream" : "bg-ink/10")}>
        <Check className="h-3.5 w-3.5" />
      </span>
    )
  if (value === false)
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full text-ink/30">
        <X className="h-3.5 w-3.5" />
      </span>
    )
  return <span className={cn("text-sm", highlight ? "font-medium" : "text-ink/60")}>{value}</span>
}

const features = [
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Professional Design",
    description: "Modern, conversion-optimized landing page design that reflects your brand",
  },
  {
    icon: <Smartphone className="h-5 w-5" />,
    title: "Mobile Responsive",
    description: "Perfectly optimized for all devices - desktop, tablet, and mobile",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Fast Loading",
    description: "Optimized for speed with 99.9% uptime guarantee",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "SSL Security",
    description: "Secure HTTPS connection with SSL certificate included",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Lead Generation",
    description: "Built-in contact forms and lead capture functionality",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Analytics Ready",
    description: "Google Analytics integration for tracking visitor behavior",
  },
]

const benefits = [
  {
    title: "Professional Credibility",
    description: "Establish trust with potential clients through a professional online presence",
    stats: "87% of clients research online before making contact",
  },
  {
    title: "24/7 Lead Generation",
    description: "Your landing page works around the clock to generate leads while you sleep",
    stats: "Average 3x increase in qualified leads",
  },
  {
    title: "Competitive Advantage",
    description: "Stand out from competitors who lack professional web presence",
    stats: "73% more likely to win projects with professional website",
  },
  {
    title: "Cost Effective Marketing",
    description: "One-time investment that pays for itself with just one client acquisition",
    stats: "ROI typically achieved within 30 days",
  },
]

const comparisonData = [
  {
    feature: "Professional Design",
    diy: false,
    agency: true,
    shabbyminds: true,
  },
  {
    feature: "Domain Registration",
    diy: false,
    agency: false,
    shabbyminds: true,
  },
  {
    feature: "1 Year Hosting",
    diy: false,
    agency: false,
    shabbyminds: true,
  },
  {
    feature: "Mobile Responsive",
    diy: "Maybe",
    agency: true,
    shabbyminds: true,
  },
  {
    feature: "SSL Certificate",
    diy: false,
    agency: "Extra Cost",
    shabbyminds: true,
  },
  {
    feature: "Lead Generation Forms",
    diy: false,
    agency: true,
    shabbyminds: true,
  },
  {
    feature: "Analytics Integration",
    diy: false,
    agency: "Extra Cost",
    shabbyminds: true,
  },
  {
    feature: "SEO Optimization",
    diy: false,
    agency: "Extra Cost",
    shabbyminds: true,
  },
  {
    feature: "Total Cost",
    diy: "$0 (Your Time)",
    agency: "$500-2000+",
    shabbyminds: "$99",
  },
  {
    feature: "Delivery Time",
    diy: "Weeks/Months",
    agency: "2-4 Weeks",
    shabbyminds: "3-5 Days",
  },
]

const testimonials = [
  {
    quote:
      "The landing page ShabbyMinds created for me has generated over 50 qualified leads in just 2 months. Best $99 I've ever spent!",
    author: "Sarah M.",
    role: "Digital Marketing Consultant",
    rating: 5,
  },
  {
    quote:
      "Professional, fast, and exactly what I needed to establish credibility with potential clients. Highly recommend!",
    author: "Mike R.",
    role: "Business Development Partner",
    rating: 5,
  },
  {
    quote: "The ROI was immediate. I closed my first client within a week of launching the landing page.",
    author: "Jennifer L.",
    role: "Tech Solutions Partner",
    rating: 5,
  },
]

export default function PartnerLandingPageComponent() {
  const [activeTab, setActiveTab] = useState(0)
  const tabs = ["Features", "Benefits", "Comparison", "Testimonials"]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 md:pt-44">
        <div aria-hidden className="absolute -right-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-blush-light/80 blur-[120px]" />
        <div className="u-container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal trigger="load" y="1rem">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm ring-1 ring-ink/10">
                &ldquo;Optional&rdquo; · Partner add-on
              </span>
            </Reveal>
            <SplitText as="h1" trigger="load" delay={0.1} className="t-display mt-8 text-balance">
              Partner landing page <em className="italic">service.</em>
            </SplitText>
            <Reveal trigger="load" delay={0.5}>
              <p className="t-large mt-8 max-w-xl text-ink/65">
                Get a professional landing page for your agency at just $99 with domain, hosting, and everything you need
                to start generating leads immediately.
              </p>
              <p className="mt-5 flex items-center gap-2 text-sm text-ink/55">
                <Clock className="h-4 w-4" /> Delivered in 3-5 business days
              </p>
            </Reveal>
            <Reveal trigger="load" delay={0.7} className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact">
                <AnimatedButton size="lg">
                  Order Your Landing Page <ArrowRight className="h-4 w-4" />
                </AnimatedButton>
              </Link>
              <AnimatedButton
                variant="outline"
                size="lg"
                onClick={() => document.getElementById("details")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </AnimatedButton>
            </Reveal>
          </div>

          {/* Price card */}
          <Reveal trigger="load" delay={0.8} className="lg:col-span-5">
            <Parallax from={0} to={-10}>
              <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-cream shadow-[0_40px_80px_-40px_rgba(18,18,18,0.6)]">
                <div aria-hidden className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blush/30 blur-[80px]" />
                <p className="relative t-eyebrow text-blush">Limited Time Offer</p>
                <p className="relative mt-6 font-serif text-8xl leading-none tracking-display">$99</p>
                <p className="relative mt-2 text-cream/50">one-time payment</p>
                <div className="relative mt-8 grid grid-cols-2 gap-2">
                  {["Domain Included", "1 Year Hosting", "SSL Certificate", "Mobile Responsive"].map((f) => (
                    <div key={f} className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-3 text-sm">
                      <Check className="h-4 w-4 text-blush" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            </Parallax>
          </Reveal>
        </div>
      </section>

      {/* Tabs */}
      <section id="details" className="u-container scroll-mt-24 pb-24 md:pb-32">
        <Reveal className="mb-12 flex justify-center">
          <div className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-mist/70 p-1.5 [scrollbar-width:none]" data-lenis-prevent>
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={cn(
                  "relative shrink-0 rounded-full px-5 py-2.5 text-sm transition-colors duration-300",
                  activeTab === i ? "text-cream" : "text-ink/60 hover:text-ink",
                )}
              >
                {activeTab === i && (
                  <motion.span layoutId="lp-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                )}
                <span className="relative">{tab}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
            transition={{ duration: 0.5, ease }}
          >
            {activeTab === 0 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((f, i) => (
                  <div key={f.title} className="group rounded-[1.5rem] bg-white/70 p-7 ring-1 ring-ink/5">
                    <span className={cn("flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-700 ease-out-expo group-hover:rotate-[-10deg] group-hover:scale-110", ["bg-blush", "bg-sky-light", "bg-sage"][i % 3])}>
                      {f.icon}
                    </span>
                    <h3 className="t-h4 mt-10">{f.title}</h3>
                    <p className="mt-2 text-sm text-ink/60">{f.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 1 && (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {benefits.map((b) => (
                  <div key={b.title} className="rounded-[1.5rem] bg-white/70 p-8 ring-1 ring-ink/5">
                    <h3 className="t-h4">{b.title}</h3>
                    <p className="mt-2 text-ink/60">{b.description}</p>
                    <p className="mt-8 border-t border-ink/10 pt-5 font-serif text-2xl">{b.stats}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 2 && (
              <div className="overflow-x-auto rounded-[1.5rem] bg-white/70 ring-1 ring-ink/5" data-lenis-prevent>
                <table className="w-full min-w-[36rem] text-center">
                  <thead>
                    <tr className="text-sm">
                      <th className="p-5 text-left font-medium text-ink/50">Feature</th>
                      <th className="p-5 font-medium text-ink/50">DIY</th>
                      <th className="p-5 font-medium text-ink/50">Other Agencies</th>
                      <th className="bg-blush-light p-5 font-medium">ShabbyMinds</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row) => (
                      <tr key={row.feature} className="border-t border-ink/10">
                        <td className="p-4 text-left text-sm">{row.feature}</td>
                        <td className="p-4"><Cell value={row.diy} /></td>
                        <td className="p-4"><Cell value={row.agency} /></td>
                        <td className="bg-blush-light p-4"><Cell value={row.shabbyminds} highlight /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 3 && (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {testimonials.map((t, i) => (
                  <figure key={t.author} className={cn("flex flex-col rounded-[1.75rem] p-8", ["bg-blush-light", "bg-sky-light/50", "bg-sage/30"][i % 3])}>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, k) => (
                        <Star key={k} className="h-4 w-4 fill-ink" />
                      ))}
                    </div>
                    <blockquote className="mt-6 font-serif text-2xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption className="mt-auto pt-8">
                      <span className="block font-medium">{t.author}</span>
                      <span className="block text-sm text-ink/55">{t.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Stats */}
      <section data-nav="dark" className="bg-ink py-20 text-cream">
        <Reveal stagger={0.1} className="u-container grid grid-cols-2 gap-y-12 md:grid-cols-4">
          {[
            { number: "3-5", label: "Days Delivery" },
            { number: "99.9%", label: "Uptime Guarantee" },
            { number: "100+", label: "Landing Pages Created" },
            { number: "$99", label: "All Inclusive Price" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-5xl tracking-display md:text-6xl">{stat.number}</div>
              <div className="mt-2 text-sm text-cream/50">{stat.label}</div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Process */}
      <section className="u-section u-container">
        <SplitText as="h2" className="t-h2 mb-14 text-center">
          How it <em className="italic">works.</em>
        </SplitText>
        <Reveal stagger={0.1} className="grid grid-cols-1 gap-3 md:grid-cols-4">
          {[
            { step: "1", title: "Order", description: "Place your order and provide your business details" },
            { step: "2", title: "Design", description: "We create your custom landing page design" },
            { step: "3", title: "Review", description: "Review and request any changes needed" },
            { step: "4", title: "Launch", description: "We launch your site with domain and hosting" },
          ].map((s) => (
            <div key={s.step} className="rounded-[1.5rem] bg-white/70 p-7 ring-1 ring-ink/5">
              <span className="font-serif text-5xl text-ink/20">0{s.step}</span>
              <h3 className="mt-10 font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{s.description}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* CTA */}
      <section className="u-container pb-24">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] bg-blush-light px-6 py-20 text-center">
            <SplitText as="h2" className="t-h2 text-balance">
              Ready to get your <em className="italic">landing page?</em>
            </SplitText>
            <p className="mt-5 max-w-2xl text-ink/65">
              Join hundreds of partners who have boosted their credibility and lead generation with our professional
              landing page service.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact">
                <AnimatedButton size="lg">Order Now - $99</AnimatedButton>
              </Link>
              <Link href="/become-partner">
                <AnimatedButton variant="outline" size="lg">
                  Become Partner First
                </AnimatedButton>
              </Link>
            </div>
            <p className="mt-6 text-sm text-ink/50">Remember: This is completely optional. Partnership is always free!</p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
