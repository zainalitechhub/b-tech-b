import Image from "next/image"

import { tradeAdvantages, type TradeAdvantage } from "@/data/home-data"
import { siteConfig } from "@/lib/site-config"

interface WholesaleStandardsSectionProps {
  data?: Record<string, unknown>
}

export function WholesaleStandardsSection({
  data,
}: WholesaleStandardsSectionProps) {
  const eyebrow = String(data?.eyebrow || "Trade Standards & Provenance")
  const headline = String(
    data?.headline ||
      `Built Around Practical B2B Supply From ${siteConfig.address.city}.`
  )
  const description = String(
    data?.description ||
      "Contractors and merchant stockists depend on accurate stock picks, consistent pack formats, and transparent invoicing — every line backed by verified UK registration."
  )
  const image = String(
    data?.image ||
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1400&q=85"
  )
  const imageAlt = String(
    data?.imageAlt || "Commercial workshop hand tools and trade hardware set"
  )
  const items: TradeAdvantage[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as TradeAdvantage[])
      : tradeAdvantages

  return (
    <section className="section-pad border-b bg-stone-surface/50">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border bg-muted shadow-sm lg:col-span-5">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-7 lg:col-span-7">
          <div className="space-y-3">
            <span className="type-eyebrow text-terracotta">{eyebrow}</span>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body max-w-2xl text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((adv) => (
              <div
                key={adv.title}
                className="flex flex-col gap-2 rounded-xl border bg-card p-5"
              >
                <span className="font-mono text-[11px] font-semibold tracking-wider text-copper uppercase">
                  {adv.tag}
                </span>
                <h3 className="font-heading text-base font-bold text-foreground">
                  {adv.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
