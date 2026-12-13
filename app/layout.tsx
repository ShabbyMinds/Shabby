import "./globals.css"
import { Inter_Tight, Instrument_Serif, DotGothic16 } from "next/font/google"
import type React from "react"
import type { Metadata } from "next"
import SmoothScroll from "@/components/motion/smooth-scroll"

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})
const dotGothic = DotGothic16({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dot-gothic",
})

export const metadata: Metadata = {
  title: "ShabbyMinds - AI & Web Solutions",
  description:
    "Your trusted partner for premium white label technology solutions. Transform your business with our enterprise-grade AI and web development services.",
  generator: "v0.dev",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} ${dotGothic.variable} bg-cream font-sans text-ink antialiased`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
