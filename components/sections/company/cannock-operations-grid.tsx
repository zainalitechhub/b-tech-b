import { MapPinIcon, ShieldCheckIcon } from "lucide-react"

import {
  cannockCorridors,
  yardPrinciples,
  type RegionalCorridor,
  type YardPrinciple,
} from "@/data/company-data"

interface CannockOperationsGridProps {
  data?: Record<string, unknown>
}

export function CannockOperationsGrid({ data }: CannockOperationsGridProps) {
  const principles: YardPrinciple[] =
    Array.isArray(data?.principles) && data.principles.length > 0
      ? (data.principles as YardPrinciple[])
      : yardPrinciples
  const corridors: RegionalCorridor[] =
    Array.isArray(data?.corridors) && data.corridors.length > 0
      ? (data.corridors as RegionalCorridor[])
      : cannockCorridors

  return (
    <section className="section-pad border-y bg-stone-surface/55">
      <div className="site-container flex flex-col gap-14">
        {/* Operating Principles */}
        <div className="flex flex-col gap-8">
          <div className="max-w-2xl space-y-2.5">
            <span className="type-eyebrow text-terracotta">
              HOW WE OPERATE
            </span>
            <h2 className="type-h2 text-foreground">
              Disciplined Wholesale Fulfilment Without Hidden Retail Markups.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item.code}
                className="flex flex-col gap-3 rounded-xl border bg-card p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-terracotta">
                    {item.code}
                  </span>
                  <ShieldCheckIcon className="size-4 text-muted-foreground" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Arterial Road Corridors */}
        <div className="rounded-2xl border bg-iron-deep p-6 text-white sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <span className="font-mono text-xs tracking-wider text-terracotta uppercase">
                MIDLANDS ARTERIAL ACCESS
              </span>
              <h3 className="type-h3 text-white">
                Cannock Yard Position &amp; UK Supply Reach
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-white/70">
              Positioned in Cannock near M6, M6 Toll, and A5 links for direct
              contractor yard collection and palletised UK freight dispatch.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corridors.map((zone) => (
              <div
                key={zone.route}
                className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-4"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-terracotta">
                  <MapPinIcon className="size-3" />
                  {zone.route}
                </span>
                <p className="font-heading text-sm font-semibold text-white">
                  {zone.area}
                </p>
                <p className="text-xs leading-relaxed text-white/70">
                  {zone.accessNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
