"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Search, Users, Code, Rocket, CheckCircle, ArrowRight, BarChart, FileText, MessageSquare, UserPlus, Check, Quote } from "lucide-react"
import AnimatedButton from "./animated-button"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import Drawer from "./motion/drawer"
import DrawLine from "./motion/draw-line"
import Parallax from "./motion/parallax"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const
const stepTints = ["bg-blush", "bg-sky-light", "bg-sage", "bg-blush-light", "bg-sky-light/60", "bg-sage/60"]

// Partnership steps data
const partnershipSteps = [
  {
    number: "01",
    title: "Apply",
    description: "Complete our simple application form to tell us about your business and experience.",
    icon: <FileText className="h-5 w-5" />,
    color: "purple",
  },
  {
    number: "02",
    title: "Interview",
    description: "We'll schedule a call to discuss the partnership and answer all your questions.",
    icon: <MessageSquare className="h-5 w-5" />,
    color: "blue",
  },
  {
    number: "03",
    title: "Onboarding",
    description: "Once approved, complete our comprehensive onboarding and training program.",
    icon: <UserPlus className="h-5 w-5" />,
    color: "cyan",
  },
  {
    number: "04",
    title: "Find Clients",
    description: "Use your network and our sales materials to find clients who need tech solutions.",
    icon: <Search className="h-5 w-5" />,
    color: "green",
  },
  {
    number: "05",
    title: "We Work",
    description: "Our expert team handles all technical aspects under your brand.",
    icon: <Code className="h-5 w-5" />,
    color: "yellow",
  },
  {
    number: "06",
    title: "You Profit",
    description: "Bill your clients directly and keep your share of the revenue.",
    icon: <BarChart className="h-5 w-5" />,
    color: "red",
  },
]

// Detailed working process data
const workingProcess = [
  {
    step: "1",
    title: "Client Acquisition",
    description:
      "You identify potential clients through your network, marketing efforts, or sales activities. You'll use our professionally designed sales materials to pitch our services under your brand.",
    details: [
      "Use our ready-made pitch decks and proposals",
      "Set your own pricing (we provide recommended ranges)",
      "Schedule technical support for complex sales calls",
      "Complete control over the client relationship",
    ],
  },
  {
    step: "2",
    title: "Project Scoping",
    description:
      "Once a client shows interest, you'll work with them to define the project scope. Our team will provide technical guidance to ensure accurate scoping.",
    details: [
      "Use our project scoping templates",
      "Get technical input from our experts",
      "Prepare formal proposals with accurate timelines",
      "Handle client negotiations directly",
    ],
  },
  {
    step: "3",
    title: "Project Handoff",
    description:
      "After the client signs off, you'll gather detailed requirements and hand off the project to our team through our partner portal.",
    details: [
      "Simple project intake forms",
      "Secure file sharing for assets and documents",
      "Dedicated project manager assignment",
      "Kickoff meeting with our technical team",
    ],
  },
  {
    step: "4",
    title: "Development Phase",
    description:
      "Our team begins work on the project, providing regular updates that you relay to your client under your brand.",
    details: [
      "Regular progress updates through partner portal",
      "White-labeled demonstration sessions",
      "Client feedback collection and implementation",
      "Quality assurance and testing",
    ],
  },
  {
    step: "5",
    title: "Client Approvals",
    description:
      "You present the completed work to your client, gathering feedback and approval. Our team makes any necessary adjustments.",
    details: [
      "Presentation materials and scripts",
      "Technical support for client questions",
      "Revision management and tracking",
      "Final approval documentation",
    ],
  },
  {
    step: "6",
    title: "Project Delivery",
    description:
      "Once the client is satisfied, you deliver the final product. You bill the client directly and pay our agreed service fee.",
    details: [
      "White-labeled delivery documentation",
      "Client training materials",
      "Invoice templates and payment tracking",
      "Commission payout within 7 days",
    ],
  },
  {
    step: "7",
    title: "Ongoing Support",
    description:
      "We provide ongoing maintenance and support for the delivered solution, which you can resell to your clients as a monthly service.",
    details: [
      "24/7 technical monitoring",
      "Regular maintenance and updates",
      "Issue resolution and bug fixes",
      "Additional commission on monthly support packages",
    ],
  },
]

// Partner support features data
const supportFeatures = [
  {
    title: "Sales Materials",
    description: "Professionally designed brochures, presentations, and proposal templates to help you close deals.",
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: "Technical Consultation",
    description: "Our experts can join your client calls to answer technical questions and help you win projects.",
    icon: <Code className="h-5 w-5" />,
  },
  {
    title: "Partner Portal",
    description: "A dedicated platform to manage your projects, track progress, and communicate with our team.",
    icon: <CheckCircle className="h-5 w-5" />,
  },
  {
    title: "Regular Training",
    description: "Ongoing training sessions on new technologies, sales strategies, and industry trends.",
    icon: <Rocket className="h-5 w-5" />,
  },
]

// Partner testimonials data
const testimonials = [
  {
    quote:
      "I went from struggling freelancer to agency owner making $35K+ monthly without writing a single line of code. ShabbyMinds handles all the tech while I focus on sales.",
    author: "Jason R.",
    role: "Marketing Agency Owner",
    imageSrc: "/placeholder.svg?height=400&width=400",
  },
  {
    quote:
      "The white-label program allowed me to expand my service offerings without hiring technical staff. My clients are thrilled with the results, and I'm earning more than ever.",
    author: "Sarah T.",
    role: "Branding Consultant",
    imageSrc: "/placeholder.svg?height=400&width=400",
  },
  {
    quote:
      "As a sales professional with no technical background, I was skeptical at first. But within 3 months, I closed $50K in projects and earned over $15K in commissions.",
    author: "Michael P.",
    role: "Former Sales Executive",
    imageSrc: "/placeholder.svg?height=400&width=400",
  },
]

// FAQs data
const faqs = [
  {
    question: "Do I need technical knowledge to become a partner?",
    answer:
      "Not at all. Our white-label program is specifically designed for non-technical partners. We handle all the technical aspects while you focus on client relationships and sales.",
  },
  {
    question: "How quickly can I start selling projects?",
    answer:
      "Once approved, you can start selling immediately. Our onboarding process typically takes 1-2 weeks, during which we'll provide you with all the sales materials and training you need to start pitching to clients.",
  },
  {
    question: "What types of projects can I sell?",
    answer:
      "You can sell all our services including web development, AI solutions, WhatsApp automation, mobile apps, custom software, and IoT solutions. We provide detailed service descriptions and pricing guides for each offering.",
  },
  {
    question: "How do payments work?",
    answer:
      "You bill the client directly for the full amount and keep your commission. You then pay us our portion of the project fee. This arrangement gives you complete control over the client relationship and billing process.",
  },
  {
    question: "What if my client has very specific or unique requirements?",
    answer:
      "We can handle custom and complex requirements. Before you finalize any deal with unique specifications, we'll review the requirements to ensure we can deliver. Our team has extensive experience with custom development across various industries.",
  },
  {
    question: "Can I white-label your services under my own brand?",
    answer:
      "That's the core concept of our partnership program. All deliverables, communications, and materials can be white-labeled with your branding. Your clients will never know we're involved.",
  },
]

export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState(0)
  const [projectsPerMonth, setProjectsPerMonth] = useState(3)

  // Profit calculator
  const calculateProfits = () => {
    const services = [
      { name: "Web Development", avgPrice: 10000, commission: 0.25 },
      { name: "AI Solutions", avgPrice: 20000, commission: 0.2 },
      { name: "Mobile Apps", avgPrice: 15000, commission: 0.25 },
      { name: "Custom Software", avgPrice: 25000, commission: 0.25 },
    ]
    const monthlyEarnings = services.slice(0, projectsPerMonth).reduce((total, service) => {
      return total + service.avgPrice * service.commission
    }, 0)
    const monthlySupport = projectsPerMonth * 500 * 0.25 // $500 avg support * 25% commission
    const totalMonthly = monthlyEarnings + monthlySupport
    const yearlyEarnings = totalMonthly * 12
    return { monthlyEarnings, monthlySupport, totalMonthly, yearlyEarnings }
  }

  const profits = calculateProfits()
  const fill = ((projectsPerMonth - 1) / 9) * 100
  const active = workingProcess[activeTab]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 md:pt-44">
        <div aria-hidden className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-sky-light/40 blur-[120px]" />
        <div aria-hidden className="absolute -right-40 top-60 h-[28rem] w-[28rem] rounded-full bg-blush-light/80 blur-[120px]" />
        <div className="u-container relative grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal trigger="load" y="1rem">
              <p className="t-eyebrow mb-6 text-ink/45">How It Works</p>
            </Reveal>
            <SplitText as="h1" trigger="load" delay={0.1} className="t-display text-balance">
              How our white label <em className="italic text-brand">partnership</em> works
            </SplitText>
            <Reveal trigger="load" delay={0.5}>
              <p className="t-large mt-8 max-w-xl text-ink/65">
                Partner with us to offer premium tech services under your brand, with zero technical knowledge required.
              </p>
            </Reveal>
            <Reveal trigger="load" delay={0.7} className="mt-10">
              <Link href="/become-partner">
                <AnimatedButton size="lg">
                  Apply for Partnership <ArrowRight className="h-4 w-4" />
                </AnimatedButton>
              </Link>
            </Reveal>
          </div>

          <Reveal trigger="load" delay={0.8} className="lg:col-span-5">
            <Parallax from={0} to={-8}>
              <div className="rounded-[1.75rem] bg-ink p-7 text-cream shadow-[0_40px_80px_-40px_rgba(18,18,18,0.6)]">
                <p className="text-sm text-cream/50">Monthly Earnings Potential</p>
                <p className="mt-1 text-xs text-cream/40">Based on selling just 3 projects per month</p>
                <p className="mt-5 font-serif text-6xl text-blush">$12,500+</p>
                <div className="mt-6 border-b border-white/10 text-sm">
                  {[
                    ["1x Website Project ($10,000)", "$2,500"],
                    ["1x AI Solution ($20,000)", "$5,000"],
                    ["1x Mobile App ($15,000)", "$3,750"],
                    ["Monthly Support Packages", "$1,250+"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-t border-white/10 py-3">
                      <span className="text-cream/60">{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-between text-xs text-cream/40">
                  <span>Zero technical work required</span>
                  <span>Based on Professional tier commission rates</span>
                </div>
              </div>
            </Parallax>
          </Reveal>
        </div>

        <div className="u-container relative mt-20">
          <Reveal className="grid grid-cols-1 gap-6 border-t border-ink/10 pt-10 md:grid-cols-2">
            <h2 className="t-h3">Build Your Tech Agency Without Writing a Single Line of Code</h2>
            <p className="text-ink/65">
              Our white-label partnership program enables you to offer premium tech services to your clients without
              needing any technical expertise. You handle the sales and client relationships, we handle all the
              technical work.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Profit calculator */}
      <section className="u-container pb-24 md:pb-32">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitText as="h2" className="t-h2">
            Profit <em className="italic">calculator.</em>
          </SplitText>
          <Reveal delay={0.15}>
            <p className="mt-5 text-ink/60">
              Calculate your potential earnings as a white label partner based on the number of projects you sell per
              month.
            </p>
          </Reveal>
        </div>
        <Reveal>
          <div className="grid grid-cols-1 gap-3 rounded-[2rem] bg-mist/60 p-3 lg:grid-cols-2">
            <div className="rounded-[1.5rem] bg-cream p-6 sm:p-8">
              <div className="mb-4 flex items-end justify-between">
                <p className="t-eyebrow text-ink/50">Projects per month</p>
                <p className="font-serif text-5xl leading-none">{projectsPerMonth}</p>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={projectsPerMonth}
                onChange={(e) => setProjectsPerMonth(Number.parseInt(e.target.value))}
                className="range-ink w-full cursor-pointer"
                style={{ background: `linear-gradient(to right, #121212 ${fill}%, rgba(18,18,18,0.12) ${fill}%)` }}
                aria-label="Projects per month"
              />
              <div className="mt-2 flex justify-between text-xs text-ink/40">
                <span>1</span>
                <span>10</span>
              </div>
              <div className="mt-8 rounded-2xl bg-mist/50 p-5 text-sm">
                <p className="font-medium">Calculation Breakdown</p>
                <p className="mt-1 text-ink/55">
                  Based on Professional tier (25% commission) with average project values and monthly support packages.
                </p>
                <div className="mt-4 border-b border-ink/10">
                  {[
                    ["Web Development (avg $10K)", "25% = $2,500"],
                    ["AI Solutions (avg $20K)", "20% = $4,000"],
                    ["Mobile Apps (avg $15K)", "25% = $3,750"],
                    ["Support (avg $500/mo)", "25% = $125"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-t border-ink/10 py-2.5">
                      <span className="text-ink/60">{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-ink/45">
                  * This is not a final number. Actual earnings are calculated on a case-to-case basis depending on
                  project complexity, client requirements, and your partnership tier.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-[1.5rem] bg-ink p-3 text-cream">
              {[
                ["Project Commissions", profits.monthlyEarnings],
                ["Monthly Support", profits.monthlySupport],
                ["Monthly Total", profits.totalMonthly],
                ["Yearly Potential", profits.yearlyEarnings],
              ].map(([label, value], i) => (
                <div key={label as string} className={cn("flex flex-col justify-between rounded-2xl p-6", i === 3 ? "bg-blush text-ink" : "bg-white/[0.05]")}>
                  <p className={cn("text-sm", i === 3 ? "text-ink/60" : "text-cream/50")}>{label}</p>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={value as number}
                      initial={{ y: 20, opacity: 0, filter: "blur(6px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: -20, opacity: 0, filter: "blur(6px)" }}
                      transition={{ duration: 0.5, ease }}
                      className="mt-10 font-serif text-4xl tracking-display sm:text-5xl"
                    >
                      ${(value as number).toLocaleString()}
                    </motion.p>
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Partnership journey */}
      <section data-nav="dark" className="u-section relative overflow-hidden bg-ink text-cream">
        <div className="u-container">
          <div className="mb-16 grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
            <SplitText as="h2" className="t-h2">
              Partnership <em className="italic text-blush">journey.</em>
            </SplitText>
            <Reveal delay={0.15}>
              <p className="max-w-md text-cream/60 lg:ml-auto">
                From application to profit, here&apos;s how our partnership process works step by step.
              </p>
            </Reveal>
          </div>
          <div id="journey" className="relative">
            <DrawLine
              trigger="#journey"
              start="top 70%"
              end="bottom 60%"
              viewBox="0 0 2 100"
              d="M1 0 L1 100"
              className="absolute bottom-0 left-[1.4rem] top-0 h-full w-[2px] text-blush/60 md:left-1/2"
              strokeWidth={1.5}
            />
            <div className="space-y-6 md:space-y-0">
              {partnershipSteps.map((step, i) => (
                <Reveal
                  key={step.number}
                  className={cn("relative grid grid-cols-1 md:grid-cols-2 md:gap-20", i > 0 && "md:-mt-6")}
                >
                  <div className={cn("pl-14 md:pl-0", i % 2 === 0 ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10")}>
                    <div className="inline-block rounded-[1.5rem] bg-white/[0.04] p-6 text-left ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[0.07]">
                      <div className="flex items-center gap-3">
                        <span className={cn("flex h-10 w-10 items-center justify-center rounded-full text-ink", stepTints[i])}>
                          {step.icon}
                        </span>
                        <span className="font-serif text-3xl text-cream/30">{step.number}</span>
                      </div>
                      <h3 className="t-h4 mt-6">{step.title}</h3>
                      <p className="mt-2 max-w-sm text-sm text-cream/60">{step.description}</p>
                    </div>
                  </div>
                  <span className="absolute left-[1.4rem] top-8 h-3 w-3 -translate-x-1/2 rounded-full bg-blush ring-4 ring-ink md:left-1/2" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional landing page */}
      <section className="u-section u-container">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 rounded-[2rem] bg-blush-light p-8 md:p-14 lg:grid-cols-2">
            <div>
              <p className="t-eyebrow mb-4 text-ink/50">&ldquo;Optional&rdquo;</p>
              <h2 className="t-h2">Partner Landing Page Service</h2>
              <p className="mt-5 max-w-md text-ink/65">
                We also offer a completely optional service to create a professional landing page for your agency at
                just $99 with hosting and domain included.
              </p>
              <p className="mt-8 font-serif text-7xl">
                $99<span className="ml-2 font-sans text-base text-ink/50">one-time</span>
              </p>
              <div className="mt-8">
                <Link href="/partner-landing-page">
                  <AnimatedButton>Learn More About Landing Page</AnimatedButton>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-cream/80 p-6">
                <p className="mb-4 font-medium">What&apos;s Included:</p>
                {["Professional landing page design", "Domain registration included", "1 year hosting included", "Mobile responsive design"].map((f) => (
                  <p key={f} className="flex items-start gap-2 py-1.5 text-sm text-ink/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" /> {f}
                  </p>
                ))}
              </div>
              <div className="rounded-2xl bg-cream/80 p-6">
                <p className="mb-4 font-medium">Important Notes:</p>
                {["Completely optional service", "Not required for partnership", "Becoming a partner is free", "Can be ordered anytime"].map((f) => (
                  <p key={f} className="flex items-start gap-2 py-1.5 text-sm text-ink/70">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" /> {f}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Detailed working process (tabs) */}
      <section className="u-container pb-24 md:pb-32">
        <div className="mb-12 max-w-3xl">
          <SplitText as="h2" className="t-h2">
            Detailed working <em className="italic">process.</em>
          </SplitText>
          <Reveal delay={0.15}>
            <p className="mt-5 text-ink/60">
              A comprehensive look at our partnership workflow from client acquisition to recurring revenue.
            </p>
          </Reveal>
        </div>
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="t-eyebrow mb-4 text-ink/45">Process Steps</p>
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:px-0" data-lenis-prevent>
              {workingProcess.map((p, i) => (
                <button
                  key={p.step}
                  onClick={() => setActiveTab(i)}
                  className={cn(
                    "relative flex shrink-0 items-center gap-3 rounded-full px-5 py-3 text-left text-sm transition-colors duration-300 lg:rounded-2xl",
                    activeTab === i ? "text-cream" : "text-ink/60 hover:text-ink",
                  )}
                >
                  {activeTab === i && (
                    <motion.span layoutId="process-tab" className="absolute inset-0 rounded-full bg-ink lg:rounded-2xl" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                  )}
                  <span className="relative font-serif text-lg opacity-50">0{p.step}</span>
                  <span className="relative font-medium">{p.title}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease }}
                className="h-full rounded-[1.75rem] bg-white/70 p-8 ring-1 ring-ink/5 md:p-10"
              >
                <span className="font-serif text-7xl text-ink/10">0{active.step}</span>
                <h3 className="t-h3 mt-4">{active.title}</h3>
                <p className="t-large mt-4 text-ink/65">{active.description}</p>
                <p className="t-eyebrow mb-4 mt-10 text-ink/45">Partner Benefits in this Phase</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {active.details.map((d, i) => (
                    <motion.div
                      key={d}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease }}
                      className="flex items-start gap-3 rounded-xl bg-mist/60 p-4 text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0" />
                      {d}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </section>

      {/* Partner support */}
      <section className="u-container pb-24 md:pb-32">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitText as="h2" className="t-h2">
            Partner <em className="italic">support.</em>
          </SplitText>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-ink/60">
              We provide comprehensive support to ensure your success as a white-label partner.
            </p>
          </Reveal>
        </div>
        <Reveal stagger={0.1} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {supportFeatures.map((f) => (
            <div key={f.title} className="group rounded-[1.5rem] bg-mist/60 p-6 transition-colors duration-500 hover:bg-sky-light/50">
              <span className="block transition-transform duration-700 ease-out-expo group-hover:scale-110">{f.icon}</span>
              <h3 className="mt-10 font-medium">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.description}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Testimonials */}
      <section className="u-container pb-24 md:pb-32">
        <div className="mb-12 max-w-3xl">
          <SplitText as="h2" className="t-h2">
            Partner success <em className="italic">stories.</em>
          </SplitText>
          <Reveal delay={0.15}>
            <p className="mt-5 text-ink/60">
              Hear from our partners who have successfully built their tech agencies with zero technical expertise.
            </p>
          </Reveal>
        </div>
        <Reveal stagger={0.12} className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={t.author} className={cn("flex flex-col rounded-[1.75rem] p-8", ["bg-blush-light", "bg-sky-light/50", "bg-sage/30"][i % 3])}>
              <Quote className="h-6 w-6 text-ink/30" />
              <blockquote className="mt-6 font-serif text-2xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm text-cream">
                  {t.author.charAt(0)}
                </span>
                <span>
                  <span className="block font-medium">{t.author}</span>
                  <span className="block text-sm text-ink/55">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="u-container pb-24 md:pb-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitText as="h2" className="t-h2">
              Frequently asked <em className="italic">questions.</em>
            </SplitText>
            <Reveal delay={0.15}>
              <p className="mt-5 text-ink/60">Get answers to common questions about our white-label partnership program.</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <Drawer items={faqs.map((f) => ({ title: f.question, content: f.answer }))} />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="u-container pb-24">
        <Reveal>
          <div className="flex flex-col items-center rounded-[2rem] bg-sky-light/50 px-6 py-20 text-center">
            <SplitText as="h2" className="t-h2 text-balance">
              Start your tech agency <em className="italic">today.</em>
            </SplitText>
            <p className="mt-5 max-w-2xl text-ink/65">
              Join our white label partnership program and start offering premium tech services to your clients without
              any technical expertise. Start earning commissions of up to 35% on every project.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/become-partner">
                <AnimatedButton size="lg">Apply for Partnership</AnimatedButton>
              </Link>
              <Link href="/pricing">
                <AnimatedButton variant="outline" size="lg">
                  View Partnership Tiers
                </AnimatedButton>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
