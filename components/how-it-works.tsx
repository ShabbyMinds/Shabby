"use client"

import { Search, Users, Code, Rocket, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import AnimatedButton from "./animated-button"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import DrawLine from "./motion/draw-line"
import Drawer from "./motion/drawer"

const steps = [
  {
    number: "01",
    title: "Find Clients",
    description:
      "Use your network, marketing skills, and sales expertise to find clients who need tech solutions. You own the client relationship and handle all communication.",
    icon: Search,
    tint: "bg-blush",
  },
  {
    number: "02",
    title: "We Do The Work",
    description:
      "Our expert team handles all the technical aspects - development, design, automation, and implementation under your brand name.",
    icon: Code,
    tint: "bg-sky-light",
  },
  {
    number: "03",
    title: "You Earn Profits",
    description:
      "You bill the client directly and keep up to 45% of the net profit. No technical skills required, just business acumen.",
    icon: Rocket,
    tint: "bg-sage",
  },
]

const detailedProcess = [
  {
    title: "Partnership Application",
    description:
      "Apply to become a white label partner. We'll review your application and schedule a call to discuss the partnership.",
  },
  {
    title: "Onboarding & Training",
    description:
      "Once approved, you'll receive comprehensive training on our services, pricing, and how to pitch to clients.",
  },
  {
    title: "Client Acquisition",
    description:
      "Use our sales materials and your network to find clients. We'll provide support for technical questions during sales calls.",
  },
  {
    title: "Project Handoff",
    description:
      "Once a client signs, you'll gather requirements and hand off the project to our team through our partner portal.",
  },
  {
    title: "Development & Updates",
    description:
      "Our team develops the solution while providing regular updates. You relay these updates to your client under your brand.",
  },
  {
    title: "Delivery & Payment",
    description:
      "Once complete, you deliver the solution to your client, collect payment, and pay our agreed fee, keeping your profit margin.",
  },
]

const supportFeatures = [
  {
    title: "Sales Materials",
    description: "Professionally designed brochures, presentations, and proposal templates to help you close deals.",
    icon: Users,
  },
  {
    title: "Technical Consultation",
    description: "Our experts can join your client calls to answer technical questions and help you win projects.",
    icon: Code,
  },
  {
    title: "Partner Portal",
    description: "A dedicated platform to manage your projects, track progress, and communicate with our team.",
    icon: CheckCircle,
  },
  {
    title: "Regular Training",
    description: "Ongoing training sessions on new technologies, sales strategies, and industry trends.",
    icon: Rocket,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden pb-12 pt-24 md:pb-16 md:pt-36">
      <div className="u-container">
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <Reveal y="1rem">
            <p className="t-eyebrow mb-5 text-ink/45">How It Works</p>
          </Reveal>
          <SplitText as="h2" className="t-h2 text-balance">
            Your journey to building a <em className="italic">successful tech agency.</em>
          </SplitText>
          <Reveal delay={0.2}>
            <p className="t-large mx-auto mt-6 max-w-2xl text-ink/60">
              Our white labeling program makes it easy for you to offer premium tech services without any technical
              expertise. Simple, Transparent, Profitable.
            </p>
          </Reveal>
        </div>

        {/* Steps joined by a self-drawing line */}
        <div id="hiw-steps" className="relative">
          <DrawLine
            trigger="#hiw-steps"
            start="top 75%"
            end="bottom 45%"
            viewBox="0 0 1200 300"
            d="M10 150 C 200 20, 330 280, 600 150 S 1000 20, 1190 150"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-[300px] -translate-y-1/2 text-ink/25 md:block"
            strokeWidth={1.5}
          />
          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <Reveal key={step.number} delay={i * 0.15}>
                  <div className="group h-full rounded-[1.75rem] bg-white/80 p-8 ring-1 ring-ink/5 backdrop-blur transition-transform duration-700 ease-out-expo hover:-translate-y-1.5">
                    <div className="mb-14 flex items-center justify-between">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${step.tint} transition-transform duration-700 ease-out-expo group-hover:rotate-[-10deg] group-hover:scale-110`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-serif text-5xl text-ink/15">{step.number}</span>
                    </div>
                    <h3 className="t-h4">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink/60">{step.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <Reveal className="mt-14 flex justify-center" y="1rem">
            <Image src="/shabbyminds-mark.png" alt="" width={64} height={56} className="h-14 w-auto object-contain" />
          </Reveal>
        </div>

        {/* Detailed process as drawers */}
        <div className="mt-28 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitText as="h3" className="t-h2">
              Step-by-step <em className="italic">journey.</em>
            </SplitText>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-md text-ink/60">
                Here&apos;s a detailed breakdown of how our white labeling partnership works from start to finish.
              </p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <Drawer
              defaultOpen={0}
              items={detailedProcess.map((p, i) => ({
                meta: String(i + 1).padStart(2, "0"),
                title: p.title,
                content: p.description,
              }))}
            />
          </Reveal>
        </div>

        {/* Partner support */}
        <div className="mt-28">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SplitText as="h3" className="t-h2 max-w-xl">
              We&apos;re with you <em className="italic">every step</em> of the way.
            </SplitText>
            <Reveal delay={0.15}>
              <p className="max-w-sm text-ink/60">
                Our comprehensive partner support ensures you have everything you need to succeed.
              </p>
            </Reveal>
          </div>
          <Reveal stagger={0.1} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportFeatures.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.title}
                  className="group rounded-[1.5rem] bg-mist/60 p-6 transition-colors duration-500 hover:bg-blush-light"
                >
                  <Icon className="h-5 w-5 transition-transform duration-700 ease-out-expo group-hover:-translate-y-0.5 group-hover:scale-110" />
                  <h4 className="mt-10 font-medium">{f.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.description}</p>
                </div>
              )
            })}
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal className="mt-24 flex flex-col items-center text-center">
          <h3 className="t-h3">Ready to Start Your Own Tech Agency?</h3>
          <p className="mt-4 max-w-2xl text-ink/60">
            Apply now to become a white label partner and start earning up to 45% profit without any technical
            expertise.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/become-partner">
              <AnimatedButton size="lg">Apply for Partnership</AnimatedButton>
            </Link>
            <Link href="/faq">
              <AnimatedButton variant="outline" size="lg">
                Read FAQs
              </AnimatedButton>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
