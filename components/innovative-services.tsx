"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import Link from "next/link"
import AnimatedButton from "./animated-button"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import { cn } from "@/lib/utils"

type Metric = { label: string; value: string; accent?: string }

const tabs: {
  id: string
  label: string
  description: string
  features: string[]
  panelTitle: string
  panelMeta: string
  metrics: Metric[]
  caption: string
  tint: string
  href: string
}[] = [
  {
    id: "paid-social",
    label: "Paid Social",
    description:
      "Drive growth and engagement with data-driven paid social media ads, using targeted strategies to elevate your brand.",
    features: [
      "Audience targeting and segmentation",
      "Creative ad development",
      "A/B testing and optimization",
      "Performance tracking and reporting",
    ],
    panelTitle: "Campaign Dashboard",
    panelMeta: "Last 30 days",
    metrics: [
      { label: "Impressions", value: "+15.2K" },
      { label: "Clicks", value: "1,247" },
      { label: "CTR", value: "8.2%", accent: "text-sage" },
      { label: "Quality Score", value: "9/10", accent: "text-sky" },
    ],
    caption: "Targeted campaigns across Facebook, Instagram, TikTok, and more",
    tint: "bg-blush",
    href: "/services/paid-social",
  },
  {
    id: "google-ads",
    label: "Google Ads",
    description:
      "Reach customers at the right moment with Google Ads, driving traffic and sales through targeted online ads.",
    features: [
      "Keyword research and selection",
      "Ad copy and creative development",
      "Landing page optimization",
      "Conversion tracking and ROI analysis",
    ],
    panelTitle: "Campaign Dashboard",
    panelMeta: "Last 30 days",
    metrics: [
      { label: "Impressions", value: "+15.2K" },
      { label: "Clicks", value: "1,247" },
      { label: "CTR", value: "8.2%", accent: "text-sage" },
      { label: "Quality Score", value: "9/10", accent: "text-sky" },
    ],
    caption: "Search, Display, Shopping, and YouTube ad campaigns",
    tint: "bg-sky-light",
    href: "/services/google-ads",
  },
  {
    id: "email",
    label: "Email / SMS",
    description: "Reach customers with targeted email and SMS marketing that drives sales, growth, and loyalty.",
    features: ["Automated email sequences", "SMS campaign management", "Audience segmentation", "A/B testing and optimization"],
    panelTitle: "Email / SMS",
    panelMeta: "Send",
    metrics: [
      { label: "Open Rate", value: "32.5%" },
      { label: "Click Rate", value: "12.8%", accent: "text-sky" },
      { label: "Conversion", value: "5.2%", accent: "text-sage" },
    ],
    caption: "Targeted messaging that drives engagement and conversions",
    tint: "bg-sage/50",
    href: "/services/email-sms",
  },
  {
    id: "seo",
    label: "SEO",
    description:
      "Enhance your search engine visibility with SEO services, including audits, keyword analysis, and optimization.",
    features: [
      "Technical SEO audits",
      "Keyword research and strategy",
      "On-page optimization",
      "Link building and authority development",
    ],
    panelTitle: "SEO Report",
    panelMeta: "Ranking #1 for target keywords",
    metrics: [
      { label: "Impressions", value: "12.5K" },
      { label: "Clicks", value: "2.1K", accent: "text-sky" },
      { label: "Visitors", value: "1.8K", accent: "text-sage" },
    ],
    caption: "Improve search visibility and drive organic traffic",
    tint: "bg-blush-light",
    href: "/services/seo",
  },
  {
    id: "analytics",
    label: "Analytics",
    description:
      "Track performance and gain insights with comprehensive analytics and reporting solutions for data-driven decisions.",
    features: ["Custom dashboard setup", "Goal and conversion tracking", "User behavior analysis", "Regular performance reporting"],
    panelTitle: "Analytics",
    panelMeta: "Last 30 days",
    metrics: [
      { label: "Users · +12.5%", value: "24,582" },
      { label: "Sessions · +8.3%", value: "32,147", accent: "text-sky" },
      { label: "Conversion Rate · +2.1%", value: "4.7%", accent: "text-sage" },
    ],
    caption: "Data-driven insights to optimize your marketing strategy",
    tint: "bg-sky-light",
    href: "/services/analytics",
  },
  {
    id: "web",
    label: "Web Development",
    description:
      "We create everything from simple to complex websites, with flexible plans and custom solutions tailored to your needs.",
    features: [
      "Responsive design for all devices",
      "SEO-friendly architecture",
      "Fast loading speeds",
      "Secure and reliable hosting",
    ],
    panelTitle: "www.motionmedia.com",
    panelMeta: "HTTPS",
    metrics: [
      { label: "SSL Secured", value: "HTTPS" },
      { label: "No Monthly Fees", value: "One-time", accent: "text-sky" },
      { label: "Uptime", value: "99.9%", accent: "text-sage" },
    ],
    caption: "Custom websites and web applications for your business",
    tint: "bg-sage/50",
    href: "/services/web-development",
  },
]

const ease = [0.16, 1, 0.3, 1] as const

export default function InnovativeServices() {
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const active = tabs.find((t) => t.id === activeTab)!

  return (
    <section className="u-section relative">
      <div className="u-container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Reveal y="1rem">
            <p className="t-eyebrow mb-5 text-ink/45">What you can sell</p>
          </Reveal>
          <SplitText as="h2" className="t-h2 text-balance">
            High-demand solutions <em className="italic">you can offer.</em>
          </SplitText>
          <Reveal delay={0.2}>
            <p className="t-large mx-auto mt-6 max-w-xl text-ink/60">
              Expand your agency&apos;s portfolio instantly with our cutting-edge AI &amp; Web services.
            </p>
          </Reveal>
        </div>

        {/* Pill tabs with a sliding indicator */}
        <Reveal className="mb-12 flex justify-center">
          <div className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-mist/70 p-1.5 [scrollbar-width:none]" data-lenis-prevent>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2.5 text-sm transition-colors duration-300 sm:px-5",
                  activeTab === tab.id ? "text-cream" : "text-ink/60 hover:text-ink",
                )}
              >
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="service-tab"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative">{tab.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="relative min-h-[34rem] md:min-h-[28rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(12px)" }}
              transition={{ duration: 0.6, ease }}
              className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <div>
                <h3 className="t-h3">{active.label}</h3>
                <p className="t-large mt-5 text-ink/60">{active.description}</p>
                <ul className="mt-8 space-y-3">
                  {active.features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease }}
                      className="flex items-center gap-3 border-b border-ink/10 pb-3"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-cream">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-ink/80">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href={active.href}>
                    <AnimatedButton>
                      Learn More <ArrowRight className="h-4 w-4" />
                    </AnimatedButton>
                  </Link>
                  <Link href="/services">
                    <AnimatedButton variant="outline">All services</AnimatedButton>
                  </Link>
                </div>
              </div>

              {/* Mock panel */}
              <div className={cn("relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8", active.tint)}>
                <div className="rounded-2xl bg-cream/90 p-5 shadow-[0_30px_60px_-30px_rgba(18,18,18,0.35)] backdrop-blur">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                      <span className="ml-2 text-xs text-ink/60">{active.panelTitle}</span>
                    </div>
                    <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[11px] text-ink/60">{active.panelMeta}</span>
                  </div>
                  <div className={cn("grid gap-3", active.metrics.length === 4 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-3")}>
                    {active.metrics.map((m, i) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease }}
                        className="rounded-xl bg-white p-4 ring-1 ring-ink/5"
                      >
                        <p className="text-[11px] text-ink/50">{m.label}</p>
                        <p className={cn("mt-1 font-serif text-3xl tracking-display", m.accent)}>{m.value}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-5 flex h-16 items-end gap-1.5">
                    {[40, 55, 35, 70, 50, 85, 65, 90, 75, 100, 80, 95].map((h, i) => (
                      <motion.span
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.04, ease }}
                        className="flex-1 rounded-t-sm bg-ink/80"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-center text-sm text-ink/70">{active.caption}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
