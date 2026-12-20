import Image from "next/image"

import { cn } from "@/lib/utils"

interface BrandLogoProps {
  tone?: "dark" | "light"
  size?: "sm" | "md"
  customLightUrl?: string
  customDarkUrl?: string
  companyName?: string
  tagline?: string
  className?: string
}

export function BrandLogo({
  tone = "dark",
  size = "md",
  customLightUrl,
  customDarkUrl,
  companyName = "B TECH B,HAM LTD",
  className,
}: BrandLogoProps) {
  const lightLogo = customLightUrl?.trim() || "/images/logo-light.png"
  const darkLogo = customDarkUrl?.trim() || "/images/logo-dark.png"
  const activeUrl = tone === "light" ? darkLogo : lightLogo

  return (
    <div className={cn("inline-flex items-center", className)}>
      <Image
        src={activeUrl}
        alt={companyName}
        width={size === "sm" ? 166 : 206}
        height={size === "sm" ? 42 : 52}
        priority
        className={cn(
          "w-auto object-contain",
          size === "sm" ? "h-9 sm:h-10" : "h-11 sm:h-12"
        )}
      />
    </div>
  )
}
