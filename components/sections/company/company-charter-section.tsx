import Image from "next/image"
import { Building2Icon, FileCheck2Icon, MapPinIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { CmsSiteSettings } from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

interface CompanyCharterSectionProps {
  data?: Record<string, unknown>
  settings?: CmsSiteSettings
}

export function CompanyCharterSection({
  data,
  settings,
}: CompanyCharterSectionProps) {
  const companyName = settings?.name ?? siteConfig.name
  const companyNumber = settings?.companyNumber ?? siteConfig.companyNumber
  const addressFull = settings?.address.full ?? siteConfig.address.full
  const postcode = settings?.address.postcode ?? siteConfig.address.postcode
  const description = settings?.description ?? siteConfig.description
  const image = String(
    data?.image ||
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85"
  )
  const imageAlt = String(
    data?.imageAlt ||
      "Wholesale warehouse aisles stacked with trade storage totes and pallets"
  )

  return (
    <section className="section-pad bg-background">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted shadow-md">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-iron-deep/90 via-iron-deep/50 to-transparent p-5 text-white">
              <span className="font-mono text-[11px] text-terracotta uppercase">
                Registered Yard · {postcode}
              </span>
              <p className="mt-0.5 font-heading text-base font-semibold">
                {addressFull}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="space-y-3">
            <Badge variant="terracotta" className="font-mono text-[11px]">
              VERIFIED COMPANIES HOUSE RECORD
            </Badge>
            <h2 className="type-h2 text-foreground">
              Staffordshire Wholesale Trade Registered Under UK Corporate
              Governance.
            </h2>
            <p className="type-body text-muted-foreground">{description}</p>
          </div>

          <div className="grid gap-4 rounded-2xl border bg-card p-6 shadow-xs sm:grid-cols-2">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground uppercase">
                <Building2Icon className="size-3.5 text-terracotta" />
                Registered Company
              </span>
              <p className="font-heading text-base font-bold text-foreground">
                {companyName}
              </p>
            </div>

            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground uppercase">
                <FileCheck2Icon className="size-3.5 text-terracotta" />
                Company Number
              </span>
              <p className="font-mono text-base font-bold text-foreground">
                {companyNumber}
              </p>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground uppercase">
                <MapPinIcon className="size-3.5 text-terracotta" />
                Registered Office &amp; Trade Yard
              </span>
              <p className="text-sm font-medium text-foreground">
                {addressFull}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {siteConfig.sicEntries.map((entry) => (
              <div
                key={entry.code}
                className="flex flex-col gap-1.5 rounded-xl border bg-stone-surface/55 p-4"
              >
                <span className="font-mono text-xs font-bold text-terracotta">
                  SIC {entry.code}
                </span>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {entry.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
