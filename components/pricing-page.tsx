"use client"

import { Check, Star, ArrowRight, Users, Zap, Crown, MessageSquare, Mail } from "lucide-react"
import AnimatedButton from "./animated-button"
import Link from "next/link"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import Drawer from "./motion/drawer"
import { cn } from "@/lib/utils"

const pricingTiers = [
  {
    name: "Starter Partner",
    price: "Free",
    description: "Perfect for getting started with white-label services",
    features: [
      "Up to 35% revenue share",
      "Basic service catalog access",
      "Email support",
      "Marketing materials provided",
      "Client management dashboard",
      "Monthly performance reports",
    ],
    cta: "Start Free",
    popular: false,
    icon: <Users className="h-5 w-5" />,
  },
  {
    name: "Growth Partner",
    price: "Free",
    description: "Ideal for scaling agencies with higher volume needs",
    features: [
      "Up to 40% revenue share",
      "Full service catalog access",
      "Priority email & chat support",
      "Advanced marketing materials",
      "White-label client portal",
      "Weekly performance reports",
      "Dedicated account manager",
      "Custom pricing options",
    ],
    cta: "Get Started",
    popular: true,
    icon: <Zap className="h-5 w-5" />,
  },
  {
    name: "Enterprise Partner",
    price: "Free",
    description: "For established agencies requiring premium support",
    features: [
      "Up to 45% revenue share",
      "Complete service ecosystem",
      "24/7 phone & chat support",
      "Custom marketing materials",
      "Fully branded solutions",
      "Real-time analytics dashboard",
      "Dedicated success team",
      "Custom integrations",
      "Priority development requests",
    ],
    cta: "Contact Sales",
    popular: false,
    icon: <Crown className="h-5 w-5" />,
  },
]

const faqs = [
  {
    question: "How does the revenue sharing work?",
    answer:
      "You earn a percentage of every project based on your tier level. Payments are processed monthly with detailed reporting.",
  },
  {
    question: "What kind of support do you provide?",
    answer:
      "We provide comprehensive technical support, marketing materials, and dedicated account management based on your tier.",
  },
  {
    question: "Can I upgrade my tier later?",
    answer: "Yes, you can upgrade your partnership tier at any time based on your volume and performance metrics.",
  },
  {
    question: "Do you provide training?",
    answer: "Yes, we offer comprehensive onboarding and ongoing training to ensure your success with our platform.",
  },
]

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pb-16 pt-36 text-center md:pt-44">
        <div aria-hidden className="absolute left-1/2 top-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-sage/20 blur-[120px]" />
        <div className="u-container relative">
          <Reveal trigger="load" y="1rem">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm ring-1 ring-ink/10">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" />
              All partnerships are 100% free
            </span>
          </Reveal>
          <SplitText as="h1" trigger="load" delay={0.1} className="t-display mx-auto mt-8 max-w-4xl text-balance">
            Partnership <em className="italic">pricing.</em>
          </SplitText>
          <Reveal trigger="load" delay={0.5}>
            <p className="t-large mx-auto mt-6 max-w-2xl text-ink/65">
              Choose the perfect partnership tier for your agency. All tiers are completely free to join.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Tiers */}
      <section className="u-container pb-24">
        <Reveal stagger={0.12} className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "group relative flex flex-col rounded-[1.75rem] p-8 transition-transform duration-700 ease-out-expo hover:-translate-y-1.5",
                tier.popular ? "bg-ink text-cream" : "bg-white/70 ring-1 ring-ink/5",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-700 ease-out-expo group-hover:rotate-[-10deg] group-hover:scale-110",
                    tier.popular ? "bg-blush text-ink" : "bg-mist",
                  )}
                >
                  {tier.icon}
                </span>
                {tier.popular && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink">
                    <Star className="h-3 w-3" /> Most Popular
                  </span>
                )}
              </div>
              <h3 className="t-h4 mt-10">{tier.name}</h3>
              <p className={cn("mt-2 text-sm", tier.popular ? "text-cream/60" : "text-ink/60")}>{tier.description}</p>
              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-serif text-6xl tracking-display">{tier.price}</span>
                <span className={tier.popular ? "text-cream/50" : "text-ink/50"}>forever</span>
              </div>
              <ul className={cn("mt-8 space-y-3 border-t pt-8", tier.popular ? "border-white/10" : "border-ink/10")}>
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", tier.popular ? "text-blush" : "text-ink/70")} />
                    <span className={tier.popular ? "text-cream/80" : "text-ink/75"}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/become-partner" className="mt-auto block pt-10">
                <AnimatedButton variant={tier.popular ? "light" : "default"} className="w-full">
                  {tier.cta}
                </AnimatedButton>
              </Link>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Optional landing page service */}
      <section className="u-container pb-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 overflow-hidden rounded-[2rem] bg-blush-light p-8 md:grid-cols-2 md:p-14">
            <div>
              <p className="t-eyebrow mb-4 text-ink/50">&ldquo;Optional&rdquo;</p>
              <SplitText as="h2" className="t-h2">
                Landing page <em className="italic">service.</em>
              </SplitText>
              <p className="mt-5 max-w-md text-ink/65">
                Want to focus purely on sales? We can create a professional landing page for your agency and handle all
                the technical details.
              </p>
              <div className="mt-8 rounded-2xl bg-cream/70 p-6">
                <p className="font-serif text-4xl">One-time Setup</p>
                <p className="mt-1 text-sm text-ink/55">Professional landing page</p>
              </div>
              <div className="mt-6">
                <Link href="/partner-landing-page">
                  <AnimatedButton>Request Landing Page</AnimatedButton>
                </Link>
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-medium">What&apos;s Included:</h3>
              <Reveal stagger={0.06} className="border-b border-ink/10">
                {[
                  "Professional landing page design",
                  "Your branding and messaging",
                  "Lead capture forms",
                  "Mobile-responsive design",
                  "SEO optimization",
                  "Analytics integration",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3 border-t border-ink/10 py-4">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-cream">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {feature}
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="u-section u-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <SplitText as="h2" className="t-h2 lg:col-span-5">
            Frequently asked <em className="italic">questions.</em>
          </SplitText>
          <Reveal className="lg:col-span-7">
            <Drawer items={faqs.map((f) => ({ title: f.question, content: f.answer }))} />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="u-container pb-24 text-center">
        <div className="rounded-[2rem] bg-sky-light/50 px-6 py-20">
          <SplitText as="h2" className="t-h1 mx-auto max-w-3xl text-balance">
            Ready to start your <em className="italic ">partnership?</em>
          </SplitText>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-ink/60">
              Join hundreds of successful partners who are building profitable tech agencies with our white-label
              solutions.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/become-partner">
                <AnimatedButton size="lg">
                  Become a Partner <ArrowRight className="h-4 w-4" />
                </AnimatedButton>
              </Link>
              <Link href="/contact">
                <AnimatedButton variant="outline" size="lg">
                  Contact Sales
                </AnimatedButton>
              </Link>
            </div>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-ink/50 sm:flex-row sm:gap-8">
              <span className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" /> 24/7 Support Available
              </span>
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> info@shabbyminds.com
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
