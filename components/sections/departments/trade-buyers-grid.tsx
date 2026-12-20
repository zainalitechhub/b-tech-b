import {
  buyerSectorProfiles,
  type BuyerSectorProfile,
} from "@/data/departments-data"

interface TradeBuyersGridProps {
  data?: Record<string, unknown>
}

export function TradeBuyersGrid({ data }: TradeBuyersGridProps) {
  const eyebrow = String(data?.eyebrow || "WHO WE SUPPLY ACROSS THE UK")
  const headline = String(
    data?.headline ||
      "Dedicated Trade Supply for Contractors, Decorators & Store Resellers."
  )
  const sectors: BuyerSectorProfile[] =
    Array.isArray(data?.sectors) && data.sectors.length > 0
      ? (data.sectors as BuyerSectorProfile[])
      : buyerSectorProfiles

  return (
    <section className="section-pad border-y bg-iron-deep text-iron-deep-foreground">
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="type-eyebrow text-terracotta">{eyebrow}</span>
            <h2 className="type-h2 text-white">{headline}</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70">
            Pack formats and pallet allocations are tailored specifically to
            commercial trade workflows—never single-unit consumer pricing.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {sectors.map((sector) => (
            <div
              key={sector.tag}
              className="flex flex-col justify-between gap-4 rounded-xl border border-white/12 bg-white/[0.04] p-6"
            >
              <div className="space-y-2.5">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-terracotta uppercase">
                  {sector.tag}
                </span>
                <h3 className="font-heading text-lg font-bold text-white">
                  {sector.title}
                </h3>
                <p className="text-xs leading-relaxed text-white/75">
                  {sector.description}
                </p>
              </div>

              <div className="border-t border-white/10 pt-3">
                <span className="block font-mono text-[10px] text-white/45 uppercase">
                  Typical Allocation
                </span>
                <span className="text-xs font-medium text-copper">
                  {sector.recommendedLines}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
