"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Bot, MessageSquare, Database, Users, Layers, Code, Info } from "lucide-react"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import { cn } from "@/lib/utils"

const serviceTypes = [
  { id: "ai-solutions", name: "AI Solutions", icon: Bot, baseValue: 25000, partnerShare: 0.35, description: "Agentic AI & Automation" },
  { id: "whatsapp", name: "WhatsApp Automation", icon: MessageSquare, baseValue: 8000, partnerShare: 0.4, description: "Business Chat Automation" },
  { id: "erp", name: "ERP Systems", icon: Database, baseValue: 45000, partnerShare: 0.25, description: "Enterprise Solutions" },
  { id: "crm", name: "CRM Solutions", icon: Users, baseValue: 15000, partnerShare: 0.3, description: "Customer Management" },
  { id: "saas", name: "SaaS Products", icon: Layers, baseValue: 35000, partnerShare: 0.35, description: "Complete SaaS Platforms" },
  { id: "web", name: "Web Development", icon: Code, baseValue: 5000, partnerShare: 0.4, description: "Custom Websites & Apps" },
]

const calculatePartnerEarnings = (projects: number, value: number, share: number) => Math.round(projects * value * share)
const calculateMonthlyRecurring = (projects: number, value: number, share: number) =>
  Math.round(projects * value * 0.15 * share)
const calculateAnnualEarnings = (projects: number, value: number, share: number) =>
  calculatePartnerEarnings(projects, value, share) + calculateMonthlyRecurring(projects, value, share) * 12

const ease = [0.16, 1, 0.3, 1] as const

function Rolling({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.55, ease }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function ROICalculatorHome() {
  const [selectedProjects, setSelectedProjects] = useState(3)
  const [selectedService, setSelectedService] = useState("ai-solutions")

  const selectedServiceType = serviceTypes.find((s) => s.id === selectedService)
  const baseValue = selectedServiceType?.baseValue || 25000
  const partnerShare = selectedServiceType?.partnerShare || 0.4
  const annual = calculateAnnualEarnings(selectedProjects, baseValue, partnerShare)
  const monthly = calculateMonthlyRecurring(selectedProjects, baseValue, partnerShare)
  const fill = ((selectedProjects - 1) / 9) * 100
  const ring = Math.min(annual / 500000, 1)

  return (
    <section className="relative pb-24 pt-16 md:pb-36 md:pt-24">
      <div className="u-container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Reveal y="1rem">
            <p className="t-eyebrow mb-5 text-ink/45">Earnings calculator</p>
          </Reveal>
          <SplitText as="h2" className="t-h2 text-balance">
            Calculate your <em className="italic">partner earnings.</em>
          </SplitText>
          <Reveal delay={0.2}>
            <p className="t-large mx-auto mt-6 max-w-xl text-ink/60">
              See how much you could earn by white-labeling our solutions for your clients
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 gap-3 rounded-[2rem] bg-mist/60 p-3 lg:grid-cols-2">
            {/* Controls */}
            <div className="rounded-[1.5rem] bg-cream p-6 sm:p-8">
              <p className="t-eyebrow mb-4 text-ink/50">Select Service Type</p>
              <div className="grid grid-cols-2 gap-2">
                {serviceTypes.map((service) => {
                  const Icon = service.icon
                  const active = selectedService === service.id
                  return (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={cn(
                        "group relative overflow-hidden rounded-2xl p-3.5 text-left transition-colors duration-500",
                        active ? "text-cream" : "bg-white ring-1 ring-ink/5 hover:ring-ink/20",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="roi-active"
                          className="absolute inset-0 rounded-2xl bg-ink"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                      <span className="relative flex items-center gap-2">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="text-sm font-medium leading-tight">{service.name}</span>
                      </span>
                      <span className={cn("relative mt-1 block text-xs", active ? "text-cream/60" : "text-ink/50")}>
                        {service.description}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-10">
                <div className="mb-4 flex items-end justify-between">
                  <p className="t-eyebrow text-ink/50">Monthly Projects</p>
                  <p className="font-serif text-4xl leading-none">
                    <Rolling value={String(selectedProjects)} />
                    <span className="ml-2 font-sans text-sm text-ink/50">projects per month</span>
                  </p>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={selectedProjects}
                  onChange={(e) => setSelectedProjects(Number(e.target.value))}
                  className="range-ink w-full cursor-pointer"
                  style={{ background: `linear-gradient(to right, #121212 ${fill}%, rgba(18,18,18,0.12) ${fill}%)` }}
                  aria-label="Monthly projects"
                />
                <div className="mt-2 flex justify-between text-xs text-ink/40">
                  <span>1 project</span>
                  <span>10 projects</span>
                </div>
              </div>

              <div className="mt-8 flex gap-3 rounded-2xl bg-mist/50 p-4 text-sm text-ink/60">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  As a white-label partner, you earn {Math.round(partnerShare * 100)}% of the project value plus recurring
                  revenue from maintenance and support. Our team handles all development and technical support.
                </p>
              </div>
            </div>

            {/* Results */}
            <div className="relative overflow-hidden rounded-[1.5rem] bg-ink p-6 text-cream sm:p-8">
              <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blush/25 blur-[90px]" />
              <div className="relative flex flex-col items-center">
                <div className="relative h-44 w-44">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none" />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="42"
                      stroke="#f4c5fa"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      pathLength={1}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: ring }}
                      transition={{ duration: 1, ease }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-serif text-5xl">
                      <Rolling value={`${Math.round(partnerShare * 100)}%`} />
                    </span>
                    <span className="text-xs text-cream/50">Partner Share</span>
                  </div>
                </div>
              </div>

              <div className="relative mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/10">
                  <p className="text-xs text-cream/50">Monthly Recurring</p>
                  <p className="mt-2 font-serif text-3xl sm:text-4xl">
                    <Rolling value={`$${monthly.toLocaleString()}`} />
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/10">
                  <p className="text-xs text-cream/50">Annual Earnings</p>
                  <p className="mt-2 font-serif text-3xl text-blush sm:text-4xl">
                    <Rolling value={`$${annual.toLocaleString()}`} />
                  </p>
                </div>
              </div>

              <div className="relative mt-3 rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/10">
                <p className="text-xs text-cream/50">Project Value Breakdown</p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-cream/50">Project Value</p>
                    <p className="text-xl font-medium">
                      <Rolling value={`$${baseValue.toLocaleString()}`} />
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-cream/50">Your Earnings</p>
                    <p className="text-xl font-medium text-sage">
                      <Rolling value={`$${Math.round(baseValue * partnerShare).toLocaleString()}`} />
                    </p>
                  </div>
                </div>
              </div>

              <p className="relative mt-5 text-xs leading-relaxed text-cream/40">
                ⚠️ Pricing Disclaimer: Predicted amounts based on standard pricing. Actual prices may vary depending on
                project complexity and requirements.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
