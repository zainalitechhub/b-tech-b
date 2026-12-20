import Link from "next/link"
import { ArrowRightIcon, LayersIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

interface TradeCtaBannerProps {
  badge?: string
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}

export function TradeCtaBanner({
  badge = "Commercial Accounts & Bulk Pricing",
  title = "Setting Up Ongoing Site or Merchant Supply Across the UK?",
  description = `Send your hardware, paint, glazing, or mixed trade schedule to ${siteConfig.name} in Cannock for clear pallet and carton pricing.`,
  primaryLabel = "Open Trade Requisition",
  primaryHref = "/trade-account",
  secondaryLabel = "Browse Full Catalogue",
  secondaryHref = "/products",
}: TradeCtaBannerProps) {
  return (
    <section className="section-pad-sm bg-background">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-2xl border border-terracotta/25 bg-iron-deep p-8 text-white shadow-lg md:p-12 lg:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <Badge variant="terracotta" className="font-mono text-[11px]">
                {badge}
              </Badge>
              <h2 className="type-h1 text-white">{title}</h2>
              <p className="type-lead max-w-2xl text-white/75">{description}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col xl:items-end">
              <Button
                variant="terracotta"
                size="xl"
                className="w-full xl:w-auto"
                render={<Link href={primaryHref} />}
                nativeButton={false}
              >
                {primaryLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white xl:w-auto"
                render={<Link href={secondaryHref} />}
                nativeButton={false}
              >
                <LayersIcon data-icon="inline-start" />
                {secondaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
