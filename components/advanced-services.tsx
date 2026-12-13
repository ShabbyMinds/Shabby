"use client"

import type React from "react"
import { ArrowUpRight, Brain, MessageSquare, Database, Users, Layers, Check } from "lucide-react"
import Link from "next/link"
import AnimatedButton from "./animated-button"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import Parallax from "./motion/parallax"
import { cn } from "@/lib/utils"

const advancedServices = [
  {
    title: "Agentic AI Solutions",
    description:
      "Intelligent AI agents that can perform complex tasks, make decisions, and interact with your systems autonomously.",
    icon: Brain,
    features: ["Natural Language Processing", "Decision Making", "Task Automation", "Learning Capabilities"],
    href: "/services/ai-solutions",
    tint: "bg-blush",
    mock: "ai",
  },
  {
    title: "WhatsApp Automation",
    description: "Complete WhatsApp business automation with chatbots, bulk messaging, and customer engagement tools.",
    icon: MessageSquare,
    features: ["Chatbot Integration", "Bulk Messaging", "Auto Responses", "Analytics Dashboard"],
    href: "/services/whatsapp-automation",
    tint: "bg-sage",
    mock: "chat",
  },
  {
    title: "Custom ERP Systems",
    description: "Tailored Enterprise Resource Planning systems to streamline your business operations and workflows.",
    icon: Database,
    features: ["Inventory Management", "Financial Tracking", "HR Management", "Reporting Tools"],
    href: "/services/erp-systems",
    tint: "bg-sky-light",
  },
  {
    title: "CRM Solutions",
    description: "Customer Relationship Management systems designed to enhance customer interactions and boost sales.",
    icon: Users,
    features: ["Lead Management", "Sales Pipeline", "Customer Analytics", "Email Integration"],
    href: "/services/crm-solutions",
    tint: "bg-blush-light",
  },
  {
    title: "SaaS Products",
    description:
      "Complete Software-as-a-Service platforms with subscription management, user authentication, and scalable architecture.",
    icon: Layers,
    features: ["Multi-tenant Architecture", "Subscription Billing", "User Management", "API Integration"],
    href: "/services/saas-products",
    tint: "bg-mist",
  },
]

function AiMock() {
  const rows = [
    { label: "Task Analysis", state: "Complete", dot: "bg-sage" },
    { label: "Decision Making", state: "In Progress", dot: "bg-sky animate-pulse" },
    { label: "Execution", state: "Queued", dot: "bg-ink/20" },
  ]
  return (
    <div className="rounded-2xl bg-cream/90 p-4 shadow-[0_30px_60px_-30px_rgba(18,18,18,0.4)]">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-cream">
          <Brain className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-medium">AI Agent</p>
          <p className="text-[11px] text-ink/50">Processing Tasks</p>
        </div>
      </div>
      {rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between border-t border-ink/5 py-2 text-xs">
          <span className="text-ink/60">{r.label}</span>
          <span className="flex items-center gap-1.5">
            <span className={cn("h-1.5 w-1.5 rounded-full", r.dot)} />
            {r.state}
          </span>
        </div>
      ))}
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10">
        <div className="h-full w-3/4 origin-left animate-pulse rounded-full bg-ink" />
      </div>
    </div>
  )
}

function ChatMock() {
  return (
    <div className="space-y-2 rounded-2xl bg-cream/90 p-4 text-xs shadow-[0_30px_60px_-30px_rgba(18,18,18,0.4)]">
      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 ring-1 ring-ink/5">
        Hi! Is my order shipped?
      </div>
      <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-ink px-3 py-2 text-cream">
        Yes! It left our warehouse today 🚚
      </div>
      <div className="flex items-center gap-1 pl-1 pt-1">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40 [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40 [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40" />
        <span className="ml-2 text-[11px] text-ink/50">Auto Responses</span>
      </div>
    </div>
  )
}

function ServiceCard({ service, large }: { service: (typeof advancedServices)[number]; large?: boolean }) {
  const Icon = service.icon
  return (
    <Link
      href={service.href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 text-ink transition-transform duration-700 ease-out-expo hover:-translate-y-1.5 sm:p-8",
        service.tint,
      )}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/70 transition-transform duration-700 ease-out-expo group-hover:rotate-[-10deg] group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-700 ease-out-expo group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>

      {large && (
        <div className="my-8 transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]">
          {service.mock === "ai" ? <AiMock /> : <ChatMock />}
        </div>
      )}

      <div className={cn("mt-auto", !large && "pt-16")}>
        <h3 className="t-h4">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">{service.description}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {service.features.map((f) => (
            <span key={f} className="inline-flex items-center gap-1 rounded-full bg-cream/60 px-2.5 py-1 text-[11px]">
              <Check className="h-3 w-3" />
              {f}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}

export default function AdvancedServices() {
  return (
    <section data-nav="dark" className="u-section relative overflow-hidden bg-ink text-cream">
      <div className="u-container">
        <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
          <SplitText as="h2" className="t-h2 text-balance">
            Advanced technology <em className="italic text-blush">solutions.</em>
          </SplitText>
          <Reveal delay={0.2}>
            <p className="t-large max-w-md text-cream/60 lg:ml-auto">
              Enterprise-grade solutions powered by cutting-edge AI and modern technology stack.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Reveal className="h-full">
            <ServiceCard service={advancedServices[0]} large />
          </Reveal>
          <Parallax from={6} to={-6} className="h-full">
            <Reveal delay={0.1} className="h-full">
              <ServiceCard service={advancedServices[1]} large />
            </Reveal>
          </Parallax>
        </div>
        <Reveal stagger={0.12} className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {advancedServices.slice(2).map((s) => (
            <ServiceCard key={s.title} service={s} />
          ))}
        </Reveal>

        <Reveal className="mt-24 flex flex-col items-center text-center">
          <h3 className="t-h3">Ready to Build Your Tech Agency?</h3>
          <p className="mt-4 max-w-2xl text-cream/60">
            Join our white-label program to offer these cutting-edge solutions to &ldquo;YOUR&rdquo; clients and unlock
            significant new revenue.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/become-partner">
              <AnimatedButton variant="light">Become a Partner</AnimatedButton>
            </Link>
            <Link href="/services">
              <AnimatedButton variant="outline" className="text-cream ring-white/25 hover:ring-white/70">
                View All Services
              </AnimatedButton>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
