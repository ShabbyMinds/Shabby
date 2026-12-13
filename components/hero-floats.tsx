"use client"

import Image from "next/image"
import type React from "react"
import Floating, { FloatItem } from "./motion/floating"
import { cn } from "@/lib/utils"

/** Frosted card shell used by every floating element */
function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[1.25rem] bg-white/85 p-3.5 shadow-[0_24px_60px_-28px_rgba(18,18,18,0.45)] ring-1 ring-ink/[0.06] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Spinning conic-gradient orb — stands in for an "AI" glyph */
function Orb({ size = 36 }: { size?: number }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <span
        className="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-full"
        style={{ background: "conic-gradient(from 0deg, #ff6b4a, #e23d6d, #b04bd9, #6c63ff, #95cbf3, #ff6b4a)" }}
      />
      <span className="absolute inset-[3px] rounded-full bg-white/70 backdrop-blur-sm" />
      <span
        className="absolute inset-[30%] animate-pulse rounded-full"
        style={{ background: "radial-gradient(circle, #e23d6d 0%, #b04bd9 60%, transparent 70%)" }}
      />
    </span>
  )
}

function Sparkline() {
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-[120px]" aria-hidden>
      <defs>
        <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#96ac56" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#96ac56" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 30 L15 26 L30 28 L45 18 L60 21 L75 12 L90 15 L105 6 L120 4 L120 36 L0 36 Z" fill="url(#spark-fill)" />
      <path
        d="M0 30 L15 26 L30 28 L45 18 L60 21 L75 12 L90 15 L105 6 L120 4"
        fill="none"
        stroke="#7d9440"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="120" cy="4" r="3" fill="#7d9440" />
    </svg>
  )
}

function Donut({ value }: { value: number }) {
  const c = 2 * Math.PI * 15
  return (
    <svg viewBox="0 0 40 40" className="h-11 w-11 -rotate-90" aria-hidden>
      <circle cx="20" cy="20" r="15" fill="none" stroke="rgba(18,18,18,0.08)" strokeWidth="5" />
      <circle
        cx="20"
        cy="20"
        r="15"
        fill="none"
        stroke="#6ba5cf"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={`${c * value} ${c}`}
      />
    </svg>
  )
}

function Bars() {
  return (
    <span className="flex h-8 items-end gap-[3px]" aria-hidden>
      {[35, 55, 40, 70, 60, 90, 75].map((h, i) => (
        <span key={i} className="w-[5px] rounded-full bg-gradient-to-t from-[#e23d6d] to-[#ff9a7a]" style={{ height: `${h}%` }} />
      ))}
    </span>
  )
}

function Logo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <span className={cn("flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-ink/[0.06]", className)}>
      <Image src={src} alt={alt} width={20} height={20} className="h-5 w-5 object-contain" />
    </span>
  )
}

export default function HeroFloats() {
  return (
    <Floating className="pointer-events-none absolute inset-0">
      {/* ---------- Far plane: completely blurred out ---------- */}
      <FloatItem depth={0.08} className="left-[30%] top-[10%]">
        <div className="h-28 w-40 rounded-[1.75rem] bg-blush" />
      </FloatItem>
      <FloatItem depth={0.1} className="right-[28%] top-[74%]">
        <div className="h-24 w-24 rounded-full bg-sky-light" />
      </FloatItem>
      <FloatItem depth={0.18} className="left-[16%] top-[10%]">
        <Card className="w-56 space-y-2 p-3 text-xs">
          <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-mist px-3 py-2">Hi! Is my order shipped?</div>
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-[#25d366] px-3 py-2 text-white">
            Yes! It left today 🚚
          </div>
        </Card>
      </FloatItem>
      <FloatItem depth={0.2} className="right-[22%] top-[8%]">
        <Card className="flex items-center gap-2 py-2.5">
          <Logo src="/tech/aws.png" alt="AWS" />
          <Logo src="/tech/docker.webp" alt="Docker" className="-ml-4" />
          <Logo src="/tech/mongodb.webp" alt="MongoDB" className="-ml-4" />
        </Card>
      </FloatItem>
      <FloatItem depth={0.22} className="left-[22%] top-[82%]">
        <Card className="flex items-center gap-2 rounded-full px-4 py-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-sage" />
            <span className="relative h-2 w-2 rounded-full bg-sage" />
          </span>
          <span className="text-xs">99.9% Uptime</span>
        </Card>
      </FloatItem>
      <FloatItem depth={0.26} className="right-[18%] top-[86%]">
        <Card className="flex items-end gap-3">
          <Bars />
          <span>
            <span className="block text-[10px] text-ink/50">Open Rate</span>
            <span className="block font-serif text-xl leading-none">32.5%</span>
          </span>
        </Card>
      </FloatItem>

      {/* ---------- Mid plane: soft focus ---------- */}
      <FloatItem depth={0.55} className="left-[6%] top-[68%] hidden md:block">
        <Card className="flex items-center gap-3 pr-5">
          <span className="flex">
            <Logo src="/tech/react.png" alt="React" />
            <Logo src="/tech/nextjs.png" alt="Next.js" className="-ml-3" />
            <Logo src="/tech/typescript.png" alt="TypeScript" className="-ml-3" />
          </span>
          <span>
            <span className="block text-[10px] text-ink/50">Shipped with</span>
            <span className="block text-xs font-medium">Modern stack</span>
          </span>
        </Card>
      </FloatItem>
      <FloatItem depth={0.62} className="right-[3%] top-[50%] hidden md:block">
        <Card className="flex items-center gap-3 pr-5">
          <span className="relative">
            <Donut value={0.82} />
          </span>
          <span>
            <span className="block text-[10px] text-ink/50">CTR</span>
            <span className="block text-sm font-medium">8.2%</span>
          </span>
          <span className="mx-1 h-7 w-px bg-ink/10" />
          <span>
            <span className="block text-[10px] text-ink/50">Quality</span>
            <span className="block text-sm font-medium">9/10</span>
          </span>
        </Card>
      </FloatItem>

      {/* ---------- Near plane: sharp ---------- */}
      <FloatItem depth={1} className="left-[2%] top-[45%] hidden md:block">
        <Card className="flex items-center gap-3 pr-5">
          <Orb />
          <span>
            <span className="block text-xs font-medium">AI Agent</span>
            <span className="mt-0.5 flex items-center gap-1.5 text-[10px] text-ink/50">
              <span className="flex gap-0.5">
                <span className="h-1 w-3 rounded-full bg-sage" />
                <span className="h-1 w-3 rounded-full bg-sage" />
                <span className="h-1 w-3 animate-pulse rounded-full bg-sky" />
              </span>
              Task Analysis · Complete
            </span>
          </span>
        </Card>
      </FloatItem>
      <FloatItem depth={0.92} className="right-[3%] top-[11%] hidden md:block">
        <Card>
          <span className="block text-[10px] text-ink/50">Campaign Dashboard · Last 30 days</span>
          <span className="mt-1 flex items-end justify-between gap-4">
            <span>
              <span className="block font-serif text-3xl leading-none">+15.2K</span>
              <span className="block text-[10px] text-[#7d9440]">impressions</span>
            </span>
            <Sparkline />
          </span>
        </Card>
      </FloatItem>
      {/* ---------- Extra cards ---------- */}
      {/* Far: WhatsApp auto-responses toggle */}
      <FloatItem depth={0.24} className="left-[9%] top-[30%]">
        <Card className="flex items-center gap-3 rounded-full py-2.5 pl-4 pr-2.5">
          <span className="text-xs">Auto responses</span>
          <span className="relative h-5 w-9 rounded-full bg-[#25d366]">
            <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow" />
          </span>
        </Card>
      </FloatItem>

      {/* Near: partner earnings with a coin */}
      <FloatItem depth={0.82} className="left-[4%] top-[17%] hidden lg:block">
        <Card className="flex items-center gap-3 pr-5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full font-serif text-lg text-white shadow-inner"
            style={{ background: "radial-gradient(circle at 30% 30%, #c9dc8c, #7d9440 70%)" }}
          >
            $
          </span>
          <span>
            <span className="block text-[10px] text-ink/50">Your Earnings · AI Solution</span>
            <span className="block font-serif text-2xl leading-none">$8,750</span>
          </span>
        </Card>
      </FloatItem>

      {/* Mid: SEO ranking */}
      <FloatItem depth={0.7} className="right-[6%] top-[72%] hidden md:block">
        <Card className="flex items-center gap-3 pr-5">
          <svg viewBox="0 0 44 32" className="h-8 w-11" aria-hidden>
            <rect x="2" y="18" width="10" height="12" rx="2" fill="#e9e9e9" />
            <rect x="17" y="4" width="10" height="26" rx="2" fill="#121212" />
            <rect x="32" y="12" width="10" height="18" rx="2" fill="#e9e9e9" />
            <text x="22" y="16" textAnchor="middle" fontSize="8" fill="#fbfaf7" fontFamily="serif">1</text>
          </svg>
          <span>
            <span className="block text-[10px] text-ink/50">SEO Ranking</span>
            <span className="block text-xs font-medium">#1 for target keywords</span>
          </span>
        </Card>
      </FloatItem>

      {/* Mid-far: project delivered */}
      <FloatItem depth={0.42} className="right-[1%] top-[33%] hidden md:block">
        <Card className="w-52">
          <span className="flex items-center justify-between text-[10px] text-ink/50">
            Web Development
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
              <circle cx="8" cy="8" r="8" fill="#96ac56" />
              <path d="M4.5 8.2 L7 10.5 L11.5 5.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="mt-1 block text-xs font-medium">Project delivered</span>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-ink/10">
            <span className="block h-full w-full rounded-full bg-gradient-to-r from-sky to-sage" />
          </span>
        </Card>
      </FloatItem>
    </Floating>
  )
}
