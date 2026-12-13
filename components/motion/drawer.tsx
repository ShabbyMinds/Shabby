"use client"

import { useState } from "react"
import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export type DrawerItem = {
  id?: string
  title: React.ReactNode
  content: React.ReactNode
  meta?: React.ReactNode
}

/**
 * Drawer accordion: hairline-separated rows, one open at a time.
 * The plus icon morphs into a minus and the body eases open.
 */
export default function Drawer({
  items,
  dark,
  defaultOpen = null,
  className,
  titleClassName,
}: {
  items: DrawerItem[]
  dark?: boolean
  defaultOpen?: number | null
  className?: string
  titleClassName?: string
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen)

  return (
    <div className={cn("border-b", dark ? "border-white/10" : "border-ink/10", className)}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.id ?? i} className={cn("border-t", dark ? "border-white/10" : "border-ink/10")}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-center gap-5 py-6 text-left"
            >
              {item.meta && (
                <span className={cn("w-8 shrink-0 font-serif text-xl", dark ? "text-cream/40" : "text-ink/35")}>
                  {item.meta}
                </span>
              )}
              <span
                className={cn(
                  "flex-1 text-lg font-medium tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-1 md:text-xl",
                  titleClassName,
                )}
              >
                {item.title}
              </span>
              <span
                className={cn(
                  "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500",
                  isOpen
                    ? dark
                      ? "bg-cream text-ink"
                      : "bg-ink text-cream"
                    : dark
                      ? "ring-1 ring-white/20"
                      : "ring-1 ring-ink/15",
                )}
              >
                <span className="absolute h-[1.5px] w-3.5 bg-current" />
                <span
                  className={cn(
                    "absolute h-3.5 w-[1.5px] bg-current transition-transform duration-500 ease-out-expo",
                    isOpen && "rotate-90 scale-y-0",
                  )}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="overflow-hidden"
                >
                  <motion.div
                    initial={{ y: 12, filter: "blur(6px)" }}
                    animate={{ y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={cn("pb-7 leading-relaxed", item.meta && "pl-[3.25rem]", dark ? "text-cream/60" : "text-ink/60")}
                  >
                    {item.content}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
