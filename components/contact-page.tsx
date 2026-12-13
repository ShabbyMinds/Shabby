"use client"

import { Mail, MapPin, Clock, Send, ArrowRight } from "lucide-react"
import { useForm, ValidationError } from "@formspree/react"
import { motion } from "framer-motion"
import Link from "next/link"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"

const contactRows = [
  { icon: Mail, label: "Email", value: "info@shabbyminds.com", href: "mailto:info@shabbyminds.com" },
  { icon: Mail, label: "Contact", value: "We are available 24/7 - Just mail us!" },
  { icon: MapPin, label: "Location", value: "Mumbai, India" },
  { icon: Clock, label: "Business Hours", value: "24/7 Support via Email" },
]

const reasons = [
  "White-label partnership program with up to 35% commission",
  "Complete technical support for all projects",
  "No technical knowledge required from partners",
  "24/7 support and dedicated account management",
]

export default function ContactPage() {
  const [state, handleSubmit] = useForm("meozpvvk")

  if (state.succeeded) {
    return (
      <section className="flex min-h-[80vh] items-center pb-20 pt-36">
        <div className="u-container">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl rounded-[2rem] bg-sage/30 p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
              className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-ink text-cream"
            >
              <Send className="h-6 w-6" />
            </motion.div>
            <h2 className="t-h2">Message Sent!</h2>
            <p className="t-large mt-4 text-ink/70">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
            <p className="mt-6 text-ink/60">
              In the meantime, feel free to explore our{" "}
              <Link href="/services" className="underline underline-offset-4">
                services
              </Link>{" "}
              or check out our{" "}
              <Link href="/success-stories" className="underline underline-offset-4">
                success stories
              </Link>
              .
            </p>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36 md:pt-44">
        <div aria-hidden className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-blush-light/70 blur-[120px]" />
        <div className="u-container relative">
          <Reveal trigger="load" y="1rem">
            <p className="t-eyebrow mb-6 text-ink/45">Contact</p>
          </Reveal>
          <SplitText as="h1" trigger="load" delay={0.1} className="t-display max-w-4xl text-balance">
            Get in <em className="italic">touch.</em>
          </SplitText>
          <Reveal trigger="load" delay={0.5}>
            <p className="t-large mt-8 max-w-2xl text-ink/65">
              Ready to transform your business? Let&apos;s start a conversation about your goals and how we can help you
              achieve them.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="u-container pb-24 md:pb-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Info */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal className="rounded-[1.75rem] bg-white/70 p-8 ring-1 ring-ink/5">
              <h2 className="t-h4 mb-6">Contact Information</h2>
              <div className="border-b border-ink/10">
                {contactRows.map(({ icon: Icon, label, value, href }) => {
                  const inner = (
                    <>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mist transition-colors duration-500 group-hover:bg-blush">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-xs text-ink/50">{label}</span>
                        <span className="block">{value}</span>
                      </span>
                    </>
                  )
                  return href ? (
                    <a key={label} href={href} className="group flex items-center gap-4 border-t border-ink/10 py-4">
                      {inner}
                    </a>
                  ) : (
                    <div key={label} className="group flex items-center gap-4 border-t border-ink/10 py-4">
                      {inner}
                    </div>
                  )
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-[1.75rem] bg-ink p-8 text-cream">
              <h3 className="t-h4 mb-5">Why Choose ShabbyMinds?</h3>
              <ul className="space-y-3">
                {reasons.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-cream/75">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blush" />
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="rounded-[1.75rem] bg-mist/60 p-6 sm:p-10">
              <h2 className="t-h3 mb-8">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="field-label">
                      Name
                    </label>
                    <input type="text" id="name" name="name" required className="field" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">
                      Email
                    </label>
                    <input type="email" id="email" name="email" required className="field" placeholder="you@example.com" />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-sm text-brand" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="field-label">
                    Subject
                  </label>
                  <input type="text" id="subject" name="subject" required className="field" placeholder="How can we help you?" />
                </div>
                <div>
                  <label htmlFor="message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="field resize-none"
                    placeholder="Tell us about your project..."
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-sm text-brand" />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="group relative flex h-14 w-full items-center justify-center overflow-hidden rounded-full bg-ink font-medium text-cream transition-transform duration-300 active:scale-[0.98] disabled:opacity-60"
                >
                  {state.submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />
                      Sending...
                    </span>
                  ) : (
                    <span className="relative block overflow-hidden">
                      <span className="flex items-center gap-2 transition-transform duration-500 ease-out-expo group-hover:-translate-y-[110%]">
                        <Send className="h-4 w-4" /> Send Message
                      </span>
                      <span className="absolute inset-0 flex translate-y-[110%] items-center gap-2 transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
                        Send Message <ArrowRight className="h-4 w-4" />
                      </span>
                    </span>
                  )}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
