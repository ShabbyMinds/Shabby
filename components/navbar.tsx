"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const services = [
  { name: "Paid Social", href: "/services/paid-social" },
  { name: "Google Ads", href: "/services/google-ads" },
  { name: "Email / SMS", href: "/services/email-sms" },
  { name: "SEO", href: "/services/seo" },
  { name: "Analytics", href: "/services/analytics" },
  { name: "Web Development", href: "/services/web-development" },
  { name: "Agentic AI Solutions", href: "/services/ai-solutions" },
  { name: "WhatsApp Automation", href: "/services/whatsapp-automation" },
  { name: "Custom ERP Systems", href: "/services/erp-systems" },
  { name: "CRM Solutions", href: "/services/crm-solutions" },
  { name: "SaaS Products", href: "/services/saas-products" },
]

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Pricing", href: "/pricing" },
  { name: "Success Stories", href: "/success-stories" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
]

const NAV_PROBE = 40 // px from the top used to detect which section sits under the nav

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [onDark, setOnDark] = useState(false)
  const [hidden, setHidden] = useState(false)
  const pathname = usePathname()

  // Nav colour switch: white text over [data-nav="dark"] sections, ink over light ones.
  // Hide on scroll down, reveal on scroll up.
  const sync = useCallback(() => {
    const darks = document.querySelectorAll<HTMLElement>('[data-nav="dark"]')
    let dark = false
    darks.forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top <= NAV_PROBE && r.bottom >= NAV_PROBE) dark = true
    })
    setOnDark(dark)
  }, [])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      sync()
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 240)
        lastY = y
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", sync)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", sync)
    }
  }, [sync])

  useEffect(() => {
    setIsOpen(false)
    setServicesOpen(false)
    setHidden(false)
    const t = setTimeout(sync, 50)
    return () => clearTimeout(t)
  }, [pathname, sync])

  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : ""
  }, [isOpen])

  const light = onDark && !isOpen
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-500 ease-out-expo",
          hidden && !isOpen && !servicesOpen ? "-translate-y-full" : "translate-y-0",
          light ? "text-cream" : "text-ink",
        )}
      >
        <div className="progressive-blur" aria-hidden>
          <div />
          <div />
          <div />
        </div>
        <div
          className={cn(
            "absolute inset-0 -bottom-4 transition-colors duration-500",
            light
              ? "bg-gradient-to-b from-ink/70 to-transparent"
              : "bg-gradient-to-b from-cream/80 to-transparent",
          )}
          aria-hidden
        />

        <div className="u-container relative flex h-20 items-center justify-between">
          {/* Logo: swaps between light and dark wordmarks */}
          <Link href="/" className="relative z-10 block h-8 w-[170px] shrink-0" aria-label="ShabbyMinds home">
            <Image
              src="/shabbyminds-logo-dark.png"
              alt="ShabbyMinds"
              fill
              priority
              sizes="170px"
              className={cn("object-contain object-left transition-opacity duration-500", light ? "opacity-0" : "opacity-100")}
            />
            <Image
              src="/shabbyminds-logo-light.png"
              alt=""
              fill
              sizes="170px"
              className={cn("object-contain object-left transition-opacity duration-500", light ? "opacity-100" : "opacity-0")}
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] transition-opacity duration-300",
                      isActive(item.href) ? "opacity-100" : "opacity-70 hover:opacity-100",
                    )}
                  >
                    {item.name}
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 transition-transform duration-500 ease-out-expo", servicesOpen && "rotate-180")}
                    />
                  </Link>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
                      >
                        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-cream/95 p-2 text-ink shadow-[0_30px_80px_-20px_rgba(18,18,18,0.25)] ring-1 ring-ink/5 backdrop-blur-xl">
                          {services.map((service, i) => (
                            <motion.div
                              key={service.name}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.4, delay: i * 0.025, ease: [0.16, 1, 0.3, 1] }}
                            >
                              <Link
                                href={service.href}
                                className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors duration-300 hover:bg-ink/[0.04]"
                              >
                                <span>{service.name}</span>
                                <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-60" />
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.92rem] transition-opacity duration-300",
                    isActive(item.href) ? "opacity-100" : "opacity-70 hover:opacity-100",
                  )}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current"
                    />
                  )}
                </Link>
              ),
            )}
          </div>

          <div className="relative z-10 flex items-center gap-3">
            <Link
              href="/become-partner"
              className={cn(
                "group hidden h-10 items-center overflow-hidden rounded-full px-5 text-sm font-medium transition-colors duration-500 sm:inline-flex",
                light ? "bg-cream text-ink" : "bg-ink text-cream",
              )}
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-[110%]">
                  Become Partner
                </span>
                <span className="absolute inset-0 block translate-y-[110%] transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
                  Become Partner
                </span>
              </span>
            </Link>

            {/* Burger → X morph */}
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="relative flex h-10 w-10 flex-col items-center justify-center lg:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <span
                className={cn(
                  "absolute h-[1.5px] w-6 bg-current transition-all duration-500 ease-in-out-quart",
                  isOpen ? "rotate-45" : "-translate-y-[7px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.5px] w-6 bg-current transition-opacity duration-200",
                  isOpen ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.5px] w-6 bg-current transition-all duration-500 ease-in-out-quart",
                  isOpen ? "-rotate-45" : "translate-y-[7px]",
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream pt-24 lg:hidden"
            data-lenis-prevent
          >
            <div className="u-container flex min-h-full flex-col pb-10">
              <div className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.05 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-ink/10"
                  >
                    {item.hasDropdown ? (
                      <>
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={cn("block py-4 font-serif text-4xl", isActive(item.href) && "italic")}
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() => setServicesOpen((v) => !v)}
                            className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-ink/15"
                            aria-label="Toggle services"
                          >
                            <ChevronDown
                              className={cn("h-4 w-4 transition-transform duration-500", servicesOpen && "rotate-180")}
                            />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {servicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-5">
                                {services.map((s) => (
                                  <Link
                                    key={s.name}
                                    href={s.href}
                                    onClick={() => setIsOpen(false)}
                                    className="py-1.5 text-sm text-ink/60 transition-colors hover:text-ink"
                                  >
                                    {s.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn("block py-4 font-serif text-4xl", isActive(item.href) && "italic")}
                      >
                        {item.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-auto pt-10"
              >
                <Link
                  href="/become-partner"
                  onClick={() => setIsOpen(false)}
                  className="flex h-14 w-full items-center justify-center rounded-full bg-ink text-cream"
                >
                  Become Partner
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
