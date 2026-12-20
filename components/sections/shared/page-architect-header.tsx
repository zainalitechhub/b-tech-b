import Link from "next/link"
import { ArrowRightIcon, Building2Icon, MapPinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface PageArchitectHeaderProps {
  breadcrumbLabel: string
  eyebrow: string
  title: string
  description: string
  sicTag?: string
  ctaLabel?: string
  ctaHref?: string
  settings?: CmsSiteSettings
}

export function PageArchitectHeader({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  sicTag,
  ctaLabel = "Open Trade Account",
  ctaHref = "/trade-account",
  settings,
}: PageArchitectHeaderProps) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const addressFull = settings?.address.full ?? siteConfig.address.full
  const activeSicTag = sicTag ?? `SIC ${settings?.sicCode ?? siteConfig.sicCode}`
  return (
    <section className="relative overflow-hidden border-b bg-stone-surface/65 py-12 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="site-container relative z-10 grid items-end gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Overview
            </Link>
            <span>/</span>
            <span className="font-semibold text-foreground">
              {breadcrumbLabel}
            </span>
          </div>

          <Badge variant="terracotta" className="w-fit font-mono text-[11px]">
            {eyebrow}
          </Badge>

          <h1 className="type-h1 text-balance text-foreground">{title}</h1>

          <p className="type-lead max-w-2xl text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground">
                <Building2Icon className="size-3.5 text-terracotta" />
                {companyName}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                Co. No. {companyNumber}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
              <p className="inline-flex items-start gap-2 text-foreground">
                <MapPinIcon className="mt-0.5 size-3.5 shrink-0 text-terracotta" />
                <span>{addressFull}</span>
              </p>
              <p className="font-mono text-[11px]">{activeSicTag}</p>
            </div>

            {ctaLabel && ctaHref && (
              <Button
                variant="terracotta"
                size="lg"
                className="w-full"
                render={<Link href={ctaHref} />}
                nativeButton={false}
              >
                {ctaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
