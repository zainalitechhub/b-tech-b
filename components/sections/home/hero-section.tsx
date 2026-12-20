"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  Building2Icon,
  CheckCircle2Icon,
  ClipboardCheckIcon,
  MapPinIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { heroQuickDepts } from "@/data/home-data"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

interface HeroSectionProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

interface HeroStageSlide {
  id: string
  step: string
  label: string
  sic: string
  title: string
  caption: string
  image: string
  imageAlt: string
  href: string
}

const HERO_SLIDES: HeroStageSlide[] = [
  {
    id: "warehouse",
    step: "01",
    label: "Trade Yard",
    sic: "SIC 46900 · WHOLESALE BULK",
    title: "Walsall Road Trade Dispatch",
    caption:
      "Mixed cartons, shrink-wrapped pallets, and multi-line bulk replenishment ready for UK contractors and merchants.",
    image:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1400&q=85",
    imageAlt:
      "Wholesale pallets and stacked cartons inside commercial trade warehouse",
    href: "/products?category=wholesale-bulk",
  },
  {
    id: "hardware",
    step: "02",
    label: "Hardware",
    sic: "SIC 47520 · HARDWARE & FIXINGS",
    title: "Fixings, Brackets & Tooling",
    caption:
      "Boxed zinc & stainless fasteners, workshop bits, hinges, and heavy ironmongery packed for site teams.",
    image:
      "https://images.unsplash.com/photo-1546827209-a218e99fdbe9?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cordless power tools, fasteners and hardware bench equipment",
    href: "/products?category=hardware-fixings",
  },
  {
    id: "paints",
    step: "03",
    label: "Paints",
    sic: "SIC 47520 · PAINTS & COATINGS",
    title: "Contract Emulsions & Primers",
    caption:
      "High-opacity 5L and 10L trade tubs, exterior masonry finishes, rollers, and decorating prep supplies.",
    image:
      "https://images.unsplash.com/photo-1673297821205-e0575bbc2ab7?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Open tin of trade architectural paint with decorating brush",
    href: "/products?category=paints-coatings",
  },
  {
    id: "glazing",
    step: "04",
    label: "Glazing",
    sic: "SIC 47520 · GLASS & GLAZING",
    title: "Glazing Hardware & Trim",
    caption:
      "Casement latches, structural neutral silicones, glazing packers, and flat glass installation consumables.",
    image:
      "https://images.unsplash.com/photo-1564327481459-8bcd5561cf86?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Metal-framed architectural glazed window unit with latches",
    href: "/products?category=glazing-glass",
  },
]

export function HeroSection({ data, settings }: HeroSectionProps) {
  const router = useRouter()
  const [selectedDept, setSelectedDept] = React.useState<string | null>(null)
  const [requirementNote, setRequirementNote] = React.useState("")
  const [activeSlideIdx, setActiveSlideIdx] = React.useState(0)

  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const sicCode = settings?.sicCode ?? siteConfig.sicCode

  const eyebrow = String(
    data?.eyebrow || "CANNOCK TRADE DEPOT · WS11 0HP"
  )
  const headline = String(
    data?.headline || "Wholesale Hardware, Paints & Architectural Glass"
  )
  const headlineAccent = String(data?.headlineAccent || "Built for UK Trade.")
  const description = String(
    data?.description ||
      `${companyName} supplies builders, decorators, glazing installers, and commercial resellers from Walsall Road, Cannock across Staffordshire and the wider UK.`
  )

  const slides = React.useMemo(() => {
    const customPrimary = typeof data?.primaryImage === "string" ? data.primaryImage : ""
    if (!customPrimary) return HERO_SLIDES
    return HERO_SLIDES.map((s, idx) =>
      idx === 0 ? { ...s, image: customPrimary } : s
    )
  }, [data?.primaryImage])

  const activeSlide = slides[activeSlideIdx] ?? slides[0]

  function handleLauncherSubmit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (selectedDept) params.set("department", selectedDept)
    if (requirementNote.trim()) params.set("notes", requirementNote.trim())
    const qs = params.toString()
    router.push(qs ? `/trade-account?${qs}` : "/trade-account")
  }

  return (
    <section className="relative overflow-hidden border-b bg-background pt-10 pb-14 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24">
      {/* Crisp architectural hairline corner & drafting coordinate pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="site-container relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Clean Commanding Editorial Typography + Inline Action Bar */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="terracotta" className="font-mono text-[11px]">
              <MapPinIcon className="size-3" />
              {eyebrow}
            </Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground">
              <Building2Icon className="size-3 text-terracotta" />
              Co. No. {companyNumber}
            </span>
          </div>

          <h1 className="type-display text-balance text-foreground">
            {headline}{" "}
            <span className="block text-terracotta sm:inline">
              {headlineAccent}
            </span>
          </h1>

          <p className="type-lead max-w-xl text-muted-foreground">
            {description}
          </p>

          {/* Primary CTAs — clean uncluttered breathing space */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Button
              variant="terracotta"
              size="xl"
              render={<Link href="/trade-account" />}
              nativeButton={false}
            >
              Request Trade Quote
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              render={<Link href="/products" />}
              nativeButton={false}
            >
              Browse Trade Catalogue
            </Button>
          </div>

          {/* Slim Single-Row Quick Requisition Launcher */}
          <form
            onSubmit={handleLauncherSubmit}
            className="mt-2 flex flex-col gap-2.5 rounded-xl border bg-card/90 p-3 shadow-xs backdrop-blur-xs"
          >
            <div className="flex items-center justify-between px-1 text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-foreground uppercase">
                <ClipboardCheckIcon className="size-3.5 text-terracotta" />
                Quick Stock Requisition
              </span>
              <span className="font-mono text-muted-foreground">
                Pre-fills full trade quote
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <Select
                  items={heroQuickDepts}
                  value={selectedDept}
                  onValueChange={(val) => setSelectedDept(val || null)}
                >
                  <SelectTrigger className="h-10 w-full bg-stone-surface/55 text-xs">
                    <SelectValue placeholder="Choose Division" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {heroQuickDepts.map((dept) => (
                        <SelectItem key={dept.value} value={dept.value}>
                          {dept.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="sm:col-span-5">
                <Input
                  value={requirementNote}
                  onChange={(e) => setRequirementNote(e.target.value)}
                  placeholder="E.g. 20× 10L emulsion, screws..."
                  className="h-10 bg-stone-surface/55 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  variant="default"
                  className="h-10 w-full px-3 text-xs font-semibold"
                >
                  Go
                  <ArrowRightIcon className="size-3.5" />
                </Button>
              </div>
            </div>
          </form>

          {/* Compact UK Credential Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-4 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2Icon className="size-3.5 text-terracotta" />
              Cartons, Tubs &amp; Full Pallets
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2Icon className="size-3.5 text-terracotta" />
              SIC {sicCode} Multi-Line Wholesale
            </span>
          </div>
        </div>

        {/* Right Column: Single Architectural Showcase Frame with Division Switcher */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border bg-iron-deep shadow-2xl">
            {/* Clean High-Resolution Division Photograph */}
            <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[4/3]">
              <Image
                key={activeSlide.image}
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500"
              />

              {/* Subtle lower-third gradient only so top/center photograph remains bright & clear */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-iron-deep via-iron-deep/65 to-transparent"
              />

              {/* Top-left crisp SIC pill & Top-right link */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <span className="rounded-md border border-white/20 bg-iron-deep/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-md">
                  {activeSlide.sic}
                </span>
                <Link
                  href={activeSlide.href}
                  className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-iron-deep shadow-sm transition-colors hover:bg-terracotta hover:text-white"
                >
                  View Stock
                  <ArrowUpRightIcon className="size-3" />
                </Link>
              </div>

              {/* Crisp Active Division Caption */}
              <div className="absolute inset-x-5 bottom-4 text-white">
                <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
                  {activeSlide.title}
                </h2>
                <p className="mt-1 line-clamp-2 max-w-lg text-xs leading-relaxed text-white/80 sm:text-sm">
                  {activeSlide.caption}
                </p>
              </div>
            </div>

            {/* Interactive 4-Division Architectural Switcher Dock */}
            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10 bg-iron-deep sm:grid-cols-4 sm:divide-y-0">
              {slides.map((slide, idx) => {
                const isActive = idx === activeSlideIdx
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={cn(
                      "group relative flex flex-col items-start gap-0.5 px-4 py-3 text-left transition-colors",
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-white/65 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 bg-terracotta"
                      />
                    )}
                    <span
                      className={cn(
                        "font-mono text-[10px] font-semibold tracking-wider",
                        isActive ? "text-terracotta" : "text-white/45"
                      )}
                    >
                      {slide.step}
                    </span>
                    <span className="font-heading text-xs font-semibold sm:text-sm">
                      {slide.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
