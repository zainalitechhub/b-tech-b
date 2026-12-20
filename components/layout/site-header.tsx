"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  Building2Icon,
  MapPinIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"
import { useTheme } from "next-themes"

import { BrandLogo } from "@/components/layout/brand-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navLinks, siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

interface SiteHeaderProps {
  companyName?: string
  shortName?: string
  addressLabel?: string
  companyNumber?: string
  sicCode?: string
  hoursLabel?: string
  ctaLabel?: string
  ctaHref?: string
  logoLightUrl?: string
  logoDarkUrl?: string
  visiblePages?: { label: string; href: string }[]
}

export function SiteHeader({
  companyName = siteConfig.name,
  shortName = siteConfig.shortName,
  addressLabel = `${siteConfig.address.street}, ${siteConfig.address.city} ${siteConfig.address.postcode}`,
  companyNumber = siteConfig.companyNumber,
  sicCode = siteConfig.sicCode,
  hoursLabel = "Mon–Fri 07:30–17:30 · Sat 08:00–13:00",
  ctaLabel = "Open Trade Account",
  ctaHref = "/trade-account",
  logoLightUrl,
  logoDarkUrl,
  visiblePages,
}: SiteHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [quickQuery, setQuickQuery] = React.useState("")

  const links =
    visiblePages && visiblePages.length > 0
      ? visiblePages
      : navLinks.map((l) => ({ label: l.label, href: l.href }))

  const isDark = mounted && resolvedTheme === "dark"

  function handleQuickSearch(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = quickQuery.trim()
    setMobileOpen(false)
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`)
    } else {
      router.push("/products")
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card/95 backdrop-blur-md">
      {/* Tier 1: Cannock Yard & Companies House Trade Strip */}
      <div className="border-b border-white/10 bg-iron-deep text-iron-deep-foreground">
        <div className="site-container flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPinIcon className="size-3.5 text-terracotta" />
              <span>{addressLabel}</span>
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-white/70 sm:inline-flex">
              <Building2Icon className="size-3 text-copper" />
              Co. No. {companyNumber} · SIC {sicCode}
            </span>
          </div>

          <div className="hidden items-center gap-4 text-[11px] text-white/75 lg:flex">
            <span className="font-mono">{hoursLabel}</span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <Link
              href="/trade-departments"
              className="font-medium text-white transition-colors hover:text-terracotta"
            >
              Bulk Hardware · Paints · Glazing
            </Link>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Architectural Navigation Bar + Quick Catalogue Search */}
      <div className="site-container flex h-18 items-center justify-between gap-4 lg:h-20">
        <Link
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-ring"
          aria-label={`${companyName} home`}
        >
          <BrandLogo
            tone={isDark ? "light" : "dark"}
            companyName={shortName}
            tagline="HARDWARE · PAINTS · GLAZING"
            customLightUrl={logoLightUrl}
            customDarkUrl={logoDarkUrl}
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {links.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "text-terracotta"
                    : "text-foreground/80 hover:text-foreground"
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-0.5 left-3.5 h-0.5 bg-terracotta"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Quick Search + Actions */}
        <div className="flex items-center gap-2.5">
          <form
            onSubmit={handleQuickSearch}
            className="relative hidden w-56 lg:block 2xl:w-64"
          >
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search SKUs, paints, glass..."
              aria-label="Search wholesale trade catalogue"
              className="h-9 bg-stone-surface/75 pl-8.5 text-xs placeholder:text-muted-foreground/80"
            />
          </form>

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Toggle colour theme"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="size-9 border-border/80"
          >
            {isDark ? (
              <SunIcon className="size-4 text-copper" />
            ) : (
              <MoonIcon className="size-4" />
            )}
          </Button>

          <Button
            variant="terracotta"
            size="lg"
            className="hidden sm:inline-flex"
            render={<Link href={ctaHref} />}
            nativeButton={false}
          >
            {ctaLabel}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>

          {/* Mobile Menu Sheet */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Open menu"
                  className="size-9 xl:hidden"
                />
              }
            >
              <MenuIcon className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="text-left">
                  <BrandLogo
                    size="sm"
                    tone={isDark ? "light" : "dark"}
                    companyName={shortName}
                    customLightUrl={logoLightUrl}
                    customDarkUrl={logoDarkUrl}
                  />
                </SheetTitle>
                <SheetDescription className="text-left font-mono text-xs">
                  Cannock Trade Depot · Co. No. {companyNumber}
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-5 py-5">
                <form onSubmit={handleQuickSearch} className="relative">
                  <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder="Search hardware, paints, glass..."
                    className="pl-9"
                  />
                </form>

                <nav
                  aria-label="Mobile Navigation"
                  className="flex flex-col gap-1"
                >
                  {links.map((item) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold transition-colors",
                          active
                            ? "bg-terracotta/12 text-terracotta"
                            : "text-foreground hover:bg-muted"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRightIcon className="size-3.5 opacity-60" />
                      </Link>
                    )
                  })}
                </nav>
              </div>

              <SheetFooter className="mt-auto border-t pt-4">
                <Button
                  variant="terracotta"
                  size="lg"
                  className="w-full"
                  render={
                    <Link
                      href={ctaHref}
                      onClick={() => setMobileOpen(false)}
                    />
                  }
                  nativeButton={false}
                >
                  {ctaLabel}
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
