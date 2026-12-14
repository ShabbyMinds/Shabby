"use client"

import { useMemo, useRef, useState } from "react"
import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, ArrowUpRight, Briefcase, Check, FileText, GraduationCap, MapPin, Plus, Send, Upload, X } from "lucide-react"
import SplitText from "./motion/split-text"
import Reveal from "./motion/reveal"
import { perks as rolePerks, roles, type Role, type RoleType } from "@/lib/careers"
import { cn } from "@/lib/utils"

type Filter = "all" | RoleType
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All roles" },
  { id: "internship", label: "Internships" },
  { id: "full-time", label: "Full-time" },
]

const perks = [
  { title: "Real client work", body: "Ship products that real businesses use, not practice projects." },
  { title: "Learn fast", body: "Work next to senior engineers and get reviews on every change." },
  { title: "Flexible", body: "Work from Mumbai or remotely, with hours that fit around you." },
  { title: "Grow with us", body: "Interns who do great work get full-time offers." },
]

type FieldErrors = Partial<Record<string, string[]>>

export default function CareersPage() {
  const [filter, setFilter] = useState<Filter>("all")
  const [open, setOpen] = useState<string | null>(null)
  const [selected, setSelected] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState<{ ref: string; role: string; name: string; email: string; emailed: boolean } | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const formRef = useRef<HTMLDivElement>(null)

  const shown = useMemo(() => roles.filter((r) => filter === "all" || r.type === filter), [filter])
  const count = (t: RoleType) => roles.filter((r) => r.type === t).length

  const applyFor = (role: Role) => {
    setSelected(role.slug)
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setFieldErrors({})
    setSubmitting(true)
    const data = new FormData(e.currentTarget)
    data.delete("resumeFile")
    if (file) data.set("resumeFile", file)
    if (!file && !String(data.get("resume") || "").trim()) {
      setFieldErrors({ resumeFile: ["Upload your resume or paste a link to it"] })
      setError("Please check the form")
      setSubmitting(false)
      return
    }
    try {
      // multipart/form-data: the browser sets the Content-Type with its boundary
      const res = await fetch("/api/careers", { method: "POST", body: data })
      const json = await res.json().catch(() => ({}))
      if (res.ok && json.ok) {
        setDone({
          ref: json.ref,
          role: json.role,
          name: String(data.get("name") || "").trim().split(/\s+/)[0],
          email: String(data.get("email") || "").trim(),
          emailed: !!json.emailed,
        })
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      } else if (res.status === 413) {
        setFieldErrors({ resumeFile: ["Resume must be 2 MB or smaller"] })
        setError("Please check the form")
      } else {
        setFieldErrors(json.fieldErrors || {})
        setError(json.error || "Something went wrong. Please try again.")
      }
    } catch {
      setError("Network error. Check your connection and try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const MAX_MB = 2
  const pickFile = (f: File | null | undefined) => {
    setFieldErrors((fe) => ({ ...fe, resumeFile: undefined }))
    if (!f) return
    if (!/\.(pdf|docx?)$/i.test(f.name)) {
      setFieldErrors((fe) => ({ ...fe, resumeFile: ["Upload a PDF or Word file (.pdf, .doc, .docx)"] }))
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setFieldErrors((fe) => ({ ...fe, resumeFile: [`Resume must be ${MAX_MB} MB or smaller`] }))
      return
    }
    setFile(f)
  }
  const kb = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`)

  const err = (name: string) =>
    fieldErrors[name]?.[0] ? <p className="mt-1 text-sm text-brand">{fieldErrors[name]![0]}</p> : null

  return (
    // overflow-x-clip (not hidden) lets the hero glows fade into the next section without a hard edge
    <div className="relative overflow-x-clip">
      {/* Hero */}
      <section className="relative pb-16 pt-36 md:pt-44">
        <div aria-hidden className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-blush-light/70 blur-[120px]" />
        <div aria-hidden className="absolute -right-40 top-24 h-[28rem] w-[28rem] rounded-full bg-sky-light/40 blur-[120px]" />
        <div className="u-container relative">
          <Reveal trigger="load" y="1rem">
            <p className="t-eyebrow mb-6 text-ink/45">Careers</p>
          </Reveal>
          <SplitText as="h1" trigger="load" delay={0.1} className="t-display max-w-4xl text-balance">
            Build what&apos;s <em className="italic">next.</em>
          </SplitText>
          <Reveal trigger="load" delay={0.5}>
            <p className="t-large mt-8 max-w-2xl text-ink/65">
              We build AI, web and mobile products for businesses around the world. Join us as an intern or full-time and
              ship work that real customers use.
            </p>
          </Reveal>
          <Reveal trigger="load" delay={0.65}>
            <div className="mt-10 flex flex-wrap gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 ring-1 ring-ink/10">
                <GraduationCap className="h-4 w-4" /> {count("internship")} internships
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 ring-1 ring-ink/10">
                <Briefcase className="h-4 w-4" /> {count("full-time")} full-time roles
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 ring-1 ring-ink/10">
                <MapPin className="h-4 w-4" /> Mumbai / Remote
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Perks */}
      <section className="u-container pb-20">
        <Reveal stagger={0.08} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => (
            <div key={p.title} className="rounded-[1.5rem] bg-white/70 p-6 ring-1 ring-ink/5">
              <h3 className="t-h4 mb-2">{p.title}</h3>
              <p className="text-ink/65">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Open roles */}
      <section id="roles" className="u-container pb-24">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="t-h2">
            Open <em className="italic">roles.</em>
          </h2>
          <div role="tablist" aria-label="Filter roles" className="inline-flex rounded-full bg-mist/70 p-1">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition-colors duration-300",
                  filter === f.id ? "bg-ink text-cream" : "text-ink/60 hover:text-ink",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border-b border-ink/10">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((role) => {
              const isOpen = open === role.slug
              return (
                <motion.div
                  key={role.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-ink/10"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : role.slug)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-4 py-6 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1",
                            role.type === "internship" ? "bg-sky-light/50" : "bg-sage/30",
                          )}
                        >
                          {role.type === "internship" ? "Internship" : "Full-time"}
                        </span>
                        <span className="text-ink/50">{role.team}</span>
                        <span className="text-ink/30">·</span>
                        <span className="text-ink/50">{role.location}</span>
                      </div>
                      <h3 className="t-h4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-ink/60">{role.summary}</p>
                    </div>
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 ring-ink/15 transition-transform duration-500",
                        isOpen && "rotate-45 bg-ink text-cream",
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 pb-8 md:grid-cols-2">
                          <div className="md:col-span-2">
                            <p className="t-eyebrow mb-3 text-ink/45">About the role</p>
                            <p className="max-w-3xl text-lg leading-relaxed text-ink/75">{role.about}</p>
                          </div>
                          <div>
                            <p className="t-eyebrow mb-3 text-ink/45">You will</p>
                            <ul className="space-y-2">
                              {role.youWill.map((x) => (
                                <li key={x} className="flex items-start gap-3 text-ink/75">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                                  {x}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="t-eyebrow mb-3 text-ink/45">We&apos;re looking for</p>
                            <ul className="space-y-2">
                              {role.lookingFor.map((x) => (
                                <li key={x} className="flex items-start gap-3 text-ink/75">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                                  {x}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="t-eyebrow mb-3 text-ink/45">Nice to have</p>
                            <ul className="space-y-2">
                              {role.niceToHave.map((x) => (
                                <li key={x} className="flex items-start gap-3 text-ink/65">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-ink/40" />
                                  {x}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-2xl bg-white/60 p-6 ring-1 ring-ink/5">
                            <p className="t-eyebrow mb-3 text-ink/45">What you get</p>
                            <ul className="space-y-2">
                              {rolePerks[role.type].map((x) => (
                                <li key={x} className="flex items-start gap-3 text-ink/75">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                                  {x}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="md:col-span-2">
                            <button
                              onClick={() => applyFor(role)}
                              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-cream transition-transform duration-300 active:scale-[0.98]"
                            >
                              Apply for this role
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* Application form */}
      <section className="u-container scroll-mt-28 pb-24 md:pb-32" ref={formRef}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="t-h2">
              Apply <em className="italic">now.</em>
            </h2>
            <p className="t-large mt-6 text-ink/65">
              Pick a role, tell us a little about you and share a link to your resume. We read every application and reply
              within a week.
            </p>
            <p className="mt-6 text-ink/60">
              Don&apos;t see your role? Choose the closest one and tell us what you&apos;d love to do, or write to{" "}
              <a href="mailto:career@shabbyminds.com" className="underline underline-offset-4">
                career@shabbyminds.com
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            {done ? (
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[1.75rem] bg-sage/30 p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
                  className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-ink text-cream"
                >
                  <Send className="h-6 w-6" />
                </motion.div>
                <h3 className="t-h2">Application received!</h3>
                <p className="t-large mt-4 text-ink/70">
                  Thanks{done.name ? `, ${done.name}` : ""}. Your application for <strong className="font-medium text-ink">{done.role}</strong> is
                  in.
                </p>
                <dl className="mx-auto mt-8 max-w-sm divide-y divide-ink/10 rounded-2xl bg-white/70 text-left text-sm ring-1 ring-ink/5">
                  <div className="flex justify-between gap-4 px-5 py-3">
                    <dt className="text-ink/50">Reference</dt>
                    <dd className="font-medium tracking-wide">{done.ref}</dd>
                  </div>
                  <div className="flex justify-between gap-4 px-5 py-3">
                    <dt className="text-ink/50">We&apos;ll reply to</dt>
                    <dd className="truncate font-medium">{done.email}</dd>
                  </div>
                </dl>
                <p className="mt-6 text-ink/60">
                  {done.emailed
                    ? "We've emailed you a confirmation with your reference number. We read every application and reply within a week."
                    : "We read every application and reply within a week. Keep your reference number for any questions."}
                </p>
                <button
                  onClick={() => {
                    setDone(null)
                    setFile(null)
                    setSelected("")
                  }}
                  className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm ring-1 ring-ink/15 transition-colors hover:bg-white/70"
                >
                  Apply for another role <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            ) : (
              <div className="rounded-[1.75rem] bg-mist/60 p-6 sm:p-10">
                <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
                  <div>
                    <label htmlFor="role" className="field-label">
                      Role
                    </label>
                    <select
                      id="role"
                      name="role"
                      required
                      value={selected}
                      onChange={(e) => setSelected(e.target.value)}
                      className="field"
                    >
                      <option value="" disabled>
                        Choose a role
                      </option>
                      <optgroup label="Internships">
                        {roles
                          .filter((r) => r.type === "internship")
                          .map((r) => (
                            <option key={r.slug} value={r.slug}>
                              {r.title}
                            </option>
                          ))}
                      </optgroup>
                      <optgroup label="Full-time">
                        {roles
                          .filter((r) => r.type === "full-time")
                          .map((r) => (
                            <option key={r.slug} value={r.slug}>
                              {r.title}
                            </option>
                          ))}
                      </optgroup>
                    </select>
                    {err("role")}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="field-label">
                        Full name
                      </label>
                      <input id="name" name="name" required maxLength={120} className="field" placeholder="Your name" autoComplete="name" />
                      {err("name")}
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">
                        Email
                      </label>
                      <input id="email" name="email" type="email" required className="field" placeholder="you@example.com" autoComplete="email" />
                      {err("email")}
                    </div>
                    <div>
                      <label htmlFor="phone" className="field-label">
                        Phone
                      </label>
                      <input id="phone" name="phone" type="tel" required className="field" placeholder="+91 98765 43210" autoComplete="tel" />
                      {err("phone")}
                    </div>
                    <div>
                      <label htmlFor="location" className="field-label">
                        City
                      </label>
                      <input id="location" name="location" maxLength={120} className="field" placeholder="Mumbai" autoComplete="address-level2" />
                    </div>
                    <div>
                      <label htmlFor="experience" className="field-label">
                        Experience
                      </label>
                      <select id="experience" name="experience" className="field" defaultValue="">
                        <option value="">Select</option>
                        <option>Student</option>
                        <option>Fresher (0–1 years)</option>
                        <option>1–3 years</option>
                        <option>3–5 years</option>
                        <option>5–8 years</option>
                        <option>8+ years</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="availability" className="field-label">
                        Can start
                      </label>
                      <input id="availability" name="availability" maxLength={120} className="field" placeholder="Immediately / in 1 month" />
                    </div>
                  </div>

                  <div>
                    <span className="field-label">Resume</span>
                    <input
                      ref={fileInput}
                      id="resumeFile"
                      name="resumeFile"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="sr-only"
                      onChange={(e) => {
                        pickFile(e.target.files?.[0])
                        e.target.value = ""
                      }}
                    />
                    {file ? (
                      <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 ring-1 ring-ink/10">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage/30">
                          <FileText className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate">{file.name}</span>
                          <span className="flex items-center gap-1 text-xs text-ink/50">
                            <Check className="h-3 w-3" /> {kb(file.size)} · ready to send
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setFile(null)}
                          aria-label="Remove file"
                          className="flex h-8 w-8 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-mist hover:text-ink"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="resumeFile"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault()
                          pickFile(e.dataTransfer.files?.[0])
                        }}
                        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/20 bg-white/50 px-4 py-7 text-center transition-colors hover:border-ink/40 hover:bg-white/80"
                      >
                        <Upload className="h-5 w-5 text-ink/60" />
                        <span>
                          <span className="font-medium">Upload your resume</span> <span className="text-ink/50">or drag it here</span>
                        </span>
                        <span className="text-xs text-ink/45">PDF or Word, up to {MAX_MB} MB</span>
                      </label>
                    )}
                    {err("resumeFile")}
                  </div>

                  <div>
                    <label htmlFor="resume" className="field-label">
                      Or a resume link <span className="text-ink/40">(optional if you uploaded)</span>
                    </label>
                    <input id="resume" name="resume" type="url" className="field" placeholder="https://drive.google.com/…" />
                    {err("resume")}
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="linkedin" className="field-label">
                        LinkedIn <span className="text-ink/40">(optional)</span>
                      </label>
                      <input id="linkedin" name="linkedin" type="url" className="field" placeholder="https://linkedin.com/in/…" />
                      {err("linkedin")}
                    </div>
                    <div>
                      <label htmlFor="portfolio" className="field-label">
                        GitHub / portfolio <span className="text-ink/40">(optional)</span>
                      </label>
                      <input id="portfolio" name="portfolio" type="url" className="field" placeholder="https://github.com/…" />
                      {err("portfolio")}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="field-label">
                      Why you? <span className="text-ink/40">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      maxLength={3000}
                      className="field resize-none"
                      placeholder="Tell us about something you built and what you'd like to work on."
                    />
                  </div>

                  {/* Honeypot for bots: hidden from people and screen readers */}
                  <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="company_website">Leave this empty</label>
                    <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
                  </div>

                  {error && <p className="rounded-xl bg-brand/10 px-4 py-3 text-sm text-brand">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group relative flex h-14 w-full items-center justify-center overflow-hidden rounded-full bg-ink font-medium text-cream transition-transform duration-300 active:scale-[0.98] disabled:opacity-60"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />
                        Sending...
                      </span>
                    ) : (
                      <span className="relative block overflow-hidden">
                        <span className="flex items-center gap-2 transition-transform duration-500 ease-out-expo group-hover:-translate-y-[110%]">
                          <Send className="h-4 w-4" /> Submit application
                        </span>
                        <span className="absolute inset-0 flex translate-y-[110%] items-center gap-2 transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
                          Submit application <ArrowRight className="h-4 w-4" />
                        </span>
                      </span>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
