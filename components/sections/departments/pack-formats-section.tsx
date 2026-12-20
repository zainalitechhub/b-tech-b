import { BoxesIcon } from "lucide-react"

import {
  packagingStandards,
  type PackagingStandard,
} from "@/data/departments-data"

interface PackFormatsSectionProps {
  data?: Record<string, unknown>
}

export function PackFormatsSection({ data }: PackFormatsSectionProps) {
  const eyebrow = String(data?.eyebrow || "YARD PICKING & PACK INTEGRITY")
  const headline = String(
    data?.headline ||
      "From Barcoded Outer Boxes to Shrink-Wrapped Mixed Pallets."
  )
  const items: PackagingStandard[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as PackagingStandard[])
      : packagingStandards

  return (
    <section className="section-pad bg-stone-surface/55">
      <div className="site-container flex flex-col gap-10">
        <div className="max-w-2xl space-y-3">
          <span className="type-eyebrow text-terracotta">{eyebrow}</span>
          <h2 className="type-h2 text-foreground">{headline}</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.code}
              className="flex flex-col gap-3 rounded-xl border bg-card p-6 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-terracotta">
                  {item.code}
                </span>
                <BoxesIcon className="size-4 text-muted-foreground" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
