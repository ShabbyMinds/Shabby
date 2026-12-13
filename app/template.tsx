"use client"

import { motion } from "framer-motion"
import type React from "react"

/** Soft page transition on every navigation (fade in with an expo ease). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
