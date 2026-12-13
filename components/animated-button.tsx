"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

interface AnimatedButtonProps {
  children: React.ReactNode
  className?: string
  /** default = ink pill, outline = hairline pill, light = cream pill (for dark sections), ghost, slim */
  variant?: "default" | "outline" | "ghost" | "slim" | "light" | "brand"
  size?: "default" | "sm" | "lg"
  onClick?: () => void
  type?: "button" | "submit"
  href?: string
  disabled?: boolean
}

const sizeClasses = {
  sm: "h-9 px-4 text-sm",
  default: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
}

const variantClasses = {
  default: "bg-ink text-cream hover:bg-ink/85",
  brand: "bg-brand text-white hover:bg-brand-dark",
  light: "bg-cream text-ink hover:bg-white/80",
  outline: "bg-transparent text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/70",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  slim: "bg-ink text-cream hover:bg-ink/85",
}

/**
 * Pill button with a vertical text-roll on hover and a soft press.
 */
export default function AnimatedButton({
  children,
  className,
  variant = "default",
  size = "default",
  onClick,
  type = "button",
  href,
  disabled = false,
}: AnimatedButtonProps) {
  const router = useRouter()

  const handleClick = () => {
    const buttonText = typeof children === "string" ? children.toLowerCase() : ""
    if (buttonText.includes("request") || buttonText.includes("lending")) {
      router.push("/partner-landing-page")
    } else if (onClick) {
      onClick()
    }
  }

  const inner = (
    <span
      className={cn(
        "group/btn relative inline-flex w-full select-none items-center justify-center overflow-hidden rounded-full font-medium",
        "transition-[background-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.97]",
        sizeClasses[variant === "slim" ? "sm" : size],
        variantClasses[variant],
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <span className="relative block overflow-hidden">
        <span className="flex items-center justify-center gap-2 transition-transform duration-500 ease-out-expo group-hover/btn:-translate-y-[110%]">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 flex translate-y-[110%] items-center justify-center gap-2 transition-transform duration-500 ease-out-expo group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
    </span>
  )

  const outer = cn("inline-flex", className?.split(" ").includes("w-full") && "w-full")

  if (href) {
    return (
      <a href={href} className={outer}>
        {inner}
      </a>
    )
  }

  return (
    <button type={type} onClick={handleClick} disabled={disabled} className={outer}>
      {inner}
    </button>
  )
}
