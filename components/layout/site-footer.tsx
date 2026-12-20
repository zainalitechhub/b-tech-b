import Link from "next/link"
import {
  ArrowUpRightIcon,
  Building2Icon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "lucide-react"

import { BrandLogo } from "@/components/layout/brand-logo"
import { Button } from "@/components/ui/button"
import { navLinks, siteConfig } from "@/lib/site-config"

export interface FooterSocialItem {
  id: string
  label: string
  url: string
  visible?: boolean
}

export interface FooterNavItem {
  id: string
  label: string
  href: string
  visible?: boolean
}

interface SiteFooterProps {
  companyName?: string
  shortName?: string
  companyNumber?: string
  sicCode?: string
  addressFull?: string
  phone?: string
  email?: string
  hours?: string
  footerStatement?: string
  ctaLabel?: string
  ctaHref?: string
  copyrightNote?: string
  logoLightUrl?: string
  logoDarkUrl?: string
  visiblePages?: { label: string; href: string }[]
  extraLinksTitle?: string
  extraLinks?: FooterNavItem[]
  socials?: FooterSocialItem[]
}

const divisionLinks = [
  {
    label: "Hardware, Fixings & Fasteners",
    href: "/products?category=hardware-fixings",
  },
  {
    label: "Paints, Primers & Coatings",
    href: "/products?category=paints-coatings",
  },
  {
    label: "Glazing, Flat Glass & Trim",
    href: "/products?category=glazing-glass",
  },
  {
    label: "Non-Specialised Bulk Trade",
    href: "/products?category=wholesale-bulk",
  },
]

export function SiteFooter({
  companyName = siteConfig.name,
  shortName = siteConfig.shortName,
  companyNumber = siteConfig.companyNumber,
  sicCode = siteConfig.sicCode,
  addressFull = siteConfig.address.full,
  phone = siteConfig.contact.phone,
  email = siteConfig.contact.email,
  hours = siteConfig.contact.hours,
  footerStatement = "Bulk UK trade supply across architectural hardware, paints, glazing materials, and non-specialised wholesale stock from our Cannock depot.",
  ctaLabel = "Request Wholesale Quote",
  ctaHref = "/trade-account",
  copyrightNote,
  logoLightUrl,
  logoDarkUrl,
  visiblePages,
  extraLinksTitle = "Trade Resources",
  extraLinks = [],
  socials = [],
}: SiteFooterProps) {
  const navItems =
    visiblePages && visiblePages.length > 0
      ? visiblePages
      : navLinks.map((l) => ({ label: l.label, href: l.href }))

  const activeSocials = socials.filter(
    (s) => s.visible !== false && s.url.trim().length > 0
  )
  const activeExtraLinks = extraLinks.filter(
    (l) => l.visible !== false && l.href.trim().length > 0
  )

  return (
    <footer className="border-t border-white/10 bg-iron-deep text-white">
      {/* Top Blueprint Statement Strip */}
      <div className="border-b border-white/10">
        <div className="site-container flex flex-col justify-between gap-6 py-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <span className="type-eyebrow text-terracotta">
              Cannock Trade Yard · Midlands &amp; Nationwide Dispatch
            </span>
            <h2 className="type-h3 text-white">
              Need Palletised Hardware, Coatings, Glazing or Mixed Trade Stock?
            </h2>
          </div>
          <Button
            variant="terracotta"
            size="xl"
            className="w-fit shrink-0"
            render={<Link href={ctaHref} />}
            nativeButton={false}
          >
            {ctaLabel}
            <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>

      {/* Main 4-Column Architectural Grid */}
      <div className="site-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        {/* Column 1: Identity */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <BrandLogo
            tone="light"
            companyName={shortName}
            tagline="HARDWARE · PAINTS · GLAZING"
            customLightUrl={logoLightUrl}
            customDarkUrl={logoDarkUrl}
          />
          <p className="type-body max-w-sm text-sm text-white/75">
            {footerStatement}
          </p>
          <div className="inline-flex w-fit items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/85">
            <ShieldCheckIcon className="size-3.5 text-terracotta" />
            Registered in England &amp; Wales · No. {companyNumber}
          </div>

          {activeSocials.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {activeSocials.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/80 transition-colors hover:border-terracotta hover:text-white"
                >
                  {item.label}
                  <ArrowUpRightIcon className="size-3" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Column 2: Wholesale Divisions */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-white/60 uppercase">
            Trade Divisions
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {divisionLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/80 transition-colors hover:text-terracotta"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Navigation */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-white/60 uppercase">
            Navigation
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/80 transition-colors hover:text-terracotta"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {activeExtraLinks.length > 0 && (
            <div className="pt-3">
              <h4 className="mb-2 font-mono text-[11px] font-semibold tracking-wider text-white/55 uppercase">
                {extraLinksTitle}
              </h4>
              <ul className="flex flex-col gap-2 text-xs">
                {activeExtraLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="text-white/75 transition-colors hover:text-terracotta"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Column 4: Registered Office & Contact */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <h3 className="font-mono text-xs font-semibold tracking-wider text-white/60 uppercase">
            Registered Trade Office
          </h3>
          <div className="flex flex-col gap-3.5 text-sm text-white/80">
            <div className="flex items-start gap-2.5">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-terracotta" />
              <span>{addressFull}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Building2Icon className="mt-0.5 size-4 shrink-0 text-terracotta" />
              <span className="font-mono text-xs text-white/75">
                SIC {sicCode}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <ClockIcon className="mt-0.5 size-4 shrink-0 text-terracotta" />
              <span className="text-xs leading-relaxed text-white/70">
                {hours}
              </span>
            </div>

            {phone?.trim() && (
              <a
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2.5 font-mono text-sm font-semibold text-white transition-colors hover:text-terracotta"
              >
                <PhoneIcon className="size-4 shrink-0 text-terracotta" />
                {phone}
              </a>
            )}

            {email?.trim() && (
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-terracotta"
              >
                <MailIcon className="size-4 shrink-0 text-terracotta" />
                <span className="truncate">{email}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col items-start justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <p className="font-mono">
            {copyrightNote ||
              `Company No. ${companyNumber} · England & Wales Registered Wholesaler`}
          </p>
        </div>
      </div>
    </footer>
  )
}
