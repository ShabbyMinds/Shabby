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

const siteTitle = "ShabbyMinds - AI & Web Solutions"
const siteDescription =
  "Your trusted partner for premium white label technology solutions. Transform your business with our enterprise-grade AI and web development services."

export const metadata: Metadata = {
  metadataBase: new URL("https://shabbyminds.com"),
  title: siteTitle,
  description: siteDescription,
  // Link previews (WhatsApp, LinkedIn, Slack, X, iMessage) show the site itself, not the logo
  openGraph: {
    type: "website",
    url: "/",
    siteName: "ShabbyMinds",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ShabbyMinds — Launch your own tech agency without technical expertise." }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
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
