"use client"
import { motion } from "framer-motion"
import { useForm, ValidationError } from "@formspree/react"
import { ArrowRight, CheckCircle, Users, TrendingUp, Shield, Check } from "lucide-react"
import AnimatedButton from "@/components/animated-button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Link from "next/link"
import SplitText from "@/components/motion/split-text"
import Reveal from "@/components/motion/reveal"

const benefits = [
  {
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Expand Your Offerings",
    description:
      "Instantly expand your service portfolio with our comprehensive suite of technology solutions without investing in development resources.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Increase Revenue",
    description:
      "Create new revenue streams by offering premium technology services to your clients with competitive margins and flexible pricing models.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Zero Technical Risk",
    description:
      "Deliver high-quality technical solutions without the risks associated with hiring and managing a development team.",
  },
]

const whyPartner = [
  "Comprehensive Technical Support - Our expert team handles all technical aspects, from development to deployment and maintenance.",
  "Competitive Profit Margins - Earn up to 45% profit margins on projects with our tiered partnership structure.",
  "Complete White Labeling - All solutions are delivered under your brand with no mention of our involvement.",
  "Sales and Marketing Support - Access to sales materials, proposal templates, and technical consultation for client meetings.",
  "Flexible Partnership Model - No upfront fees or minimum commitments—you only pay for projects you bring in.",
]

const processSteps = [
  {
    number: "1",
    title: "Application",
    description: "Complete and submit the partner application form below.",
  },
  {
    number: "2",
    title: "Evaluation",
    description: "Our team reviews your application and schedules an introductory call.",
  },
  {
    number: "3",
    title: "Onboarding",
    description: "Complete our comprehensive onboarding process and receive all necessary resources.",
  },
  {
    number: "4",
    title: "Active Partnership",
    description: "Start offering services to your clients with our full support.",
  },
]

const services = [
  "Web Development",
  "Mobile App Development",
  "E-commerce Solutions",
  "CRM Systems",
  "AI Solutions",
  "Blockchain Applications",
  "Cloud Services",
  "DevOps",
  "UI/UX Design",
  "Quality Assurance",
]

const capacityOptions = ["1-5 clients", "6-10 clients", "11-20 clients", "21-50 clients", "50+ clients"]

const communicationOptions = ["Email", "Phone", "WhatsApp", "Slack", "Microsoft Teams"]

export default function BecomePartnerPage() {
  const [state, handleSubmit] = useForm("xovlpyyl")

  if (state.succeeded) {
    return (
      <div className="relative min-h-screen">
        <Navbar />
        <div className="flex min-h-screen items-center justify-center px-4 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-[2rem] bg-sage/30 p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
              className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-ink text-cream"
            >
              <CheckCircle className="h-7 w-7" />
            </motion.div>
            <h2 className="t-h2">Application Submitted!</h2>
            <p className="t-large mt-4 text-ink/70">Thank you for your interest in becoming a ShabbyMinds partner.</p>
            <p className="mt-4 text-ink/60">
              Our team will review your application and get back to you within 24-48 hours. We&apos;re excited to
              potentially work with you!
            </p>
            <div className="mt-8">
              <Link href="/">
                <AnimatedButton>Back to Home</AnimatedButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-36 md:pt-44">
        <div aria-hidden className="absolute -right-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-blush-light/80 blur-[120px]" />
        <div className="u-container relative">
          <Reveal trigger="load" y="1rem">
            <p className="t-eyebrow mb-6 text-ink/45">Partnership</p>
          </Reveal>
          <SplitText as="h1" trigger="load" delay={0.1} className="t-display max-w-4xl text-balance">
            Become a <em className="italic text-brand">partner.</em>
          </SplitText>
          <Reveal trigger="load" delay={0.5}>
            <p className="t-large mt-8 max-w-2xl text-ink/65">
              Join our white label partnership program and transform your business with our enterprise-grade technology
              solutions.
            </p>
          </Reveal>
          <Reveal trigger="load" delay={0.7} className="mt-10 flex flex-wrap gap-3">
            <a href="#apply">
              <AnimatedButton size="lg">
                Apply now <ArrowRight className="h-4 w-4" />
              </AnimatedButton>
            </a>
            <Link href="/pricing">
              <AnimatedButton variant="outline" size="lg">
                View Partnership Tiers
              </AnimatedButton>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="u-container pb-24">
        <Reveal stagger={0.12} className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.title}
              className={`group rounded-[1.75rem] p-8 transition-transform duration-700 ease-out-expo hover:-translate-y-1.5 ${
                ["bg-blush", "bg-sky-light", "bg-sage"][i % 3]
              }`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/70 transition-transform duration-700 ease-out-expo group-hover:rotate-[-10deg] group-hover:scale-110">
                {benefit.icon}
              </span>
              <h3 className="t-h4 mt-14">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{benefit.description}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Why partner (dark) */}
      <section data-nav="dark" className="u-section bg-ink text-cream">
        <div className="u-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitText as="h2" className="t-h2">
              Why partner <em className="italic text-blush">with us?</em>
            </SplitText>
            <Reveal delay={0.2} className="mt-8">
              <Link href="/pricing">
                <AnimatedButton variant="light">View Partnership Tiers</AnimatedButton>
              </Link>
            </Reveal>
          </div>
          <Reveal stagger={0.08} className="border-b border-white/10 lg:col-span-7">
            {whyPartner.map((reason, i) => {
              const [title, ...rest] = reason.split(" - ")
              return (
                <div key={i} className="group flex gap-5 border-t border-white/10 py-6">
                  <span className="w-8 shrink-0 font-serif text-xl text-cream/35 transition-colors duration-500 group-hover:text-blush">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-lg font-medium">{title}</p>
                    {rest.length > 0 && <p className="mt-1 text-cream/60">{rest.join(" - ")}</p>}
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="u-section u-container">
        <SplitText as="h2" className="t-h2 mb-14 text-center">
          Partnership <em className="italic">process.</em>
        </SplitText>
        <Reveal stagger={0.1} className="grid grid-cols-1 gap-3 md:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.number} className="rounded-[1.5rem] bg-white/70 p-7 ring-1 ring-ink/5">
              <span className="font-serif text-5xl text-ink/20">0{step.number}</span>
              <h3 className="mt-10 font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{step.description}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Application form */}
      <section id="apply" className="u-container scroll-mt-24 pb-24">
        <Reveal>
          <div className="rounded-[2rem] bg-mist/60 p-6 sm:p-12">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="t-h2">Apply to become a partner</h2>
              <p className="mt-4 text-ink/60">
                Complete the form below to apply for our white label partnership program. All fields marked with * are
                required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mx-auto max-w-4xl space-y-6">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="field-label">First Name *</label>
                  <input type="text" id="firstName" name="firstName" required className="field" placeholder="Enter your first name" />
                </div>
                <div>
                  <label htmlFor="lastName" className="field-label">Last Name *</label>
                  <input type="text" id="lastName" name="lastName" required className="field" placeholder="Enter your last name" />
                </div>
              </div>

              <div>
                <label htmlFor="companyName" className="field-label">Company Name *</label>
                <input type="text" id="companyName" name="companyName" required className="field" placeholder="Enter your company name" />
                <p className="mt-1.5 text-xs text-ink/45">Just starting out? No problem! You can use your personal brand name.</p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="email" className="field-label">Email Address *</label>
                  <input type="email" id="email" name="email" required className="field" placeholder="you@example.com" />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-sm text-brand" />
                </div>
                <div>
                  <label htmlFor="phone" className="field-label">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" required className="field" placeholder="+1 (555) 123-4567" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="whatsapp" className="field-label">WhatsApp Number (optional)</label>
                  <input type="tel" id="whatsapp" name="whatsapp" className="field" placeholder="+1 (555) 123-4567" />
                  <p className="mt-1.5 text-xs text-ink/45">Don&apos;t use WhatsApp? No problem, this field is optional.</p>
                </div>
                <div>
                  <label htmlFor="country" className="field-label">Country *</label>
                  <input type="text" id="country" name="country" required className="field" placeholder="Enter your country" />
                </div>
              </div>

              <div>
                <p className="field-label">Services Interested In *</p>
                <div className="flex flex-wrap gap-2">
                  {services.map((service) => (
                    <label key={service} className="cursor-pointer">
                      <input type="checkbox" name="servicesInterested" value={service} className="peer sr-only" />
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-ink/10 transition-all duration-300 hover:ring-ink/30 peer-checked:bg-ink peer-checked:text-cream peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink">
                        {service}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-xs text-ink/45">
                  Not sure which services you want to offer? Select a few to start with - you can always add more later!
                </p>
              </div>

              <div>
                <label htmlFor="experience" className="field-label">Previous Experience *</label>
                <textarea id="experience" name="experience" required rows={4} className="field resize-none" placeholder="Tell us about your background and experience..." />
                <p className="mt-1.5 text-xs text-ink/45">
                  New to white labeling? No problem! Just tell us about your background and why you&apos;re interested.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="capacity" className="field-label">Monthly Client Capacity *</label>
                  <select id="capacity" name="capacity" required className="field appearance-none">
                    <option value="">Select capacity</option>
                    {capacityOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-xs text-ink/45">Just starting? Choose 1-5. We&apos;ll help you scale up!</p>
                </div>
                <div>
                  <label htmlFor="communication" className="field-label">Preferred Communication *</label>
                  <select id="communication" name="communication" required className="field appearance-none">
                    <option value="">Select preferred method</option>
                    {communicationOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="additionalInfo" className="field-label">Additional Information (optional)</label>
                <textarea id="additionalInfo" name="additionalInfo" rows={3} className="field resize-none" placeholder="Anything else you'd like us to know..." />
              </div>

              <label htmlFor="needLandingPage" className="flex cursor-pointer items-start gap-3 text-sm text-ink/70">
                <input type="checkbox" id="needLandingPage" name="needLandingPage" className="peer sr-only" />
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-ink/20 transition-colors peer-checked:bg-ink peer-checked:ring-ink [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
                  <Check className="h-3.5 w-3.5 text-cream" />
                </span>
                <span>
                  I need a $99 landing page for my agency (optional) -{" "}
                  <Link href="/partner-landing-page" className="underline underline-offset-4">View Details</Link>
                </span>
              </label>

              <label htmlFor="agreeToTerms" className="flex cursor-pointer items-start gap-3 text-sm text-ink/70">
                <input type="checkbox" id="agreeToTerms" name="agreeToTerms" required className="peer sr-only" />
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-ink/20 transition-colors peer-checked:bg-ink peer-checked:ring-ink peer-focus-visible:ring-2 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
                  <Check className="h-3.5 w-3.5 text-cream" />
                </span>
                <span>
                  I agree to the{" "}
                  <Link href="/terms-conditions" className="underline underline-offset-4">Terms of Service</Link> and{" "}
                  <Link href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>. *
                </span>
              </label>

              <div className="pt-4 text-center">
                <AnimatedButton type="submit" disabled={state.submitting} size="lg">
                  {state.submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </AnimatedButton>
              </div>
            </form>
          </div>
        </Reveal>
      </section>

      {/* Questions */}
      <section className="u-container pb-24 text-center">
        <Reveal>
          <h3 className="t-h3">Have Questions?</h3>
          <p className="mt-3 text-ink/60">Our team is ready to answer any questions you may have about our partnership program.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/faq">
              <AnimatedButton variant="outline">View FAQ</AnimatedButton>
            </Link>
            <Link href="/contact">
              <AnimatedButton variant="outline">Contact Us</AnimatedButton>
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  )
}
