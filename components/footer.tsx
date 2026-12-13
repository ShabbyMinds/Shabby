"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Mail, MapPin, ArrowRight, ArrowUpRight } from "lucide-react"
import AnimatedButton from "./animated-button"
import WorldClock from "./world-clock"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"

const serviceLinks = [
  { name: "Paid Social", href: "/services/paid-social" },
  { name: "Google Ads", href: "/services/google-ads" },
  { name: "Email / SMS", href: "/services/email-sms" },
  { name: "SEO", href: "/services/seo" },
  { name: "Analytics", href: "/services/analytics" },
  { name: "Web Development", href: "/services/web-development" },
  { name: "AI Solutions", href: "/services/ai-solutions" },
  { name: "WhatsApp Automation", href: "/services/whatsapp-automation" },
  { name: "ERP Systems", href: "/services/erp-systems" },
  { name: "CRM Solutions", href: "/services/crm-solutions" },
  { name: "SaaS Products", href: "/services/saas-products" },
]

const companyLinks = [
  { name: "How It Works", href: "/how-it-works" },
  { name: "Pricing", href: "/pricing" },
  { name: "Success Stories", href: "/success-stories" },
  { name: "Partner Landing Page", href: "/partner-landing-page" },
  { name: "FAQ", href: "/faq" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
]

export default function Footer() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubscribed(true)
    setTimeout(() => setIsSubscribed(false), 3000)
    setEmail("")
  }

  return (
    <footer data-nav="dark" className="relative overflow-hidden bg-ink text-cream">
      {/* Big CTA */}
      <div className="u-container pb-20 pt-28 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <SplitText as="h2" className="t-h1 text-balance">
            Launch your agency. <em className="italic text-blush">We build</em> the rest.
          </SplitText>
          <Reveal delay={0.2}>
            <p className="t-large mx-auto mt-6 max-w-xl text-cream/60">
              Offer cutting-edge AI &amp; Web solutions under your brand, powered by our expert team.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href="/become-partner">
                <AnimatedButton variant="light" size="lg">
                  Become Partner <ArrowRight className="h-4 w-4" />
                </AnimatedButton>
              </Link>
              <Link href="/faq">
                <AnimatedButton variant="outline" size="lg" className="text-cream ring-white/25 hover:ring-white/70">
                  Read FAQs
                </AnimatedButton>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="u-container">
        <div className="h-px w-full bg-white/10" />
      </div>

      {/* Main grid */}
      <div className="u-container grid grid-cols-1 gap-14 py-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="space-y-8 lg:col-span-5">
          <div className="relative h-10 w-[220px]">
            <Image src="/shabbyminds-logo-light.png" alt="ShabbyMinds" fill sizes="220px" className="object-contain object-left" />
          </div>
          <p className="max-w-md text-cream/55">
            Empowering creative professionals and entrepreneurs to build powerful brands that drive real traction and
            sustainable growth in today&apos;s competitive market.
          </p>

          {/* Newsletter */}
          <div>
            <p className="t-eyebrow mb-3 text-cream/40">Stay updated with tech trends</p>
            <form onSubmit={handleSubscribe} className="group relative flex max-w-md items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-14 w-full rounded-full bg-white/[0.06] pl-6 pr-16 text-cream ring-1 ring-white/10 transition-shadow placeholder:text-cream/35 focus:outline-none focus:ring-white/40"
                required
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-500 ease-out-expo hover:scale-105 active:scale-95"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-focus-within:-rotate-45" />
              </button>
            </form>
            {isSubscribed && <p className="animate-fade-in mt-3 text-sm text-sage">Thanks for subscribing! 🎉</p>}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <WorldClock timezone="Asia/Kolkata" label="India" />
            <WorldClock timezone="America/Los_Angeles" label="LA" />
            <WorldClock timezone="Asia/Dubai" label="UAE" />
          </div>
        </Reveal>

        <Reveal stagger={0.1} className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
          <div>
            <h4 className="t-eyebrow mb-5 text-cream/40">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <FooterLink href={link.href}>{link.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="t-eyebrow mb-5 text-cream/40">Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <FooterLink href={link.href}>{link.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h4 className="t-eyebrow mb-5 text-cream/40">Get In Touch</h4>
            <div className="space-y-4 text-cream/70">
              <a href="mailto:info@shabbyminds.com" className="flex items-center gap-3 transition-colors hover:text-cream">
                <Mail className="h-4 w-4 text-blush" />
                info@shabbyminds.com
              </a>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blush" />
                We are available 24/7 - Just mail us!
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-blush" />
                Mumbai, India
              </p>
              <a href="mailto:career@shabbyminds.com" className="flex items-center gap-3 transition-colors hover:text-cream">
                <Mail className="h-4 w-4 text-blush" />
                career@shabbyminds.com
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bottom bar */}
      <div className="u-container">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} ShabbyMinds. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-cream">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="transition-colors hover:text-cream">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="translate-y-[18%] text-center font-serif text-[22vw] leading-none tracking-display text-white/[0.04]">
          shabbyminds
        </p>
      </div>
    </footer>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1 text-cream/70 transition-colors duration-300 hover:text-cream">
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
      </span>
      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:opacity-60" />
    </Link>
  )
}
