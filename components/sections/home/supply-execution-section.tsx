import Image from "next/image"

import { supplySteps, type SupplyStep } from "@/data/home-data"

interface SupplyExecutionSectionProps {
  data?: Record<string, unknown>
}

export function SupplyExecutionSection({ data }: SupplyExecutionSectionProps) {
  const eyebrow = String(data?.eyebrow || "How Wholesale Orders Run")
  const headline = String(
    data?.headline || "From Trade Enquiry to Pallet Loading in Four Steps."
  )
  const description = String(
    data?.description ||
      "Whether ordering mixed paints and fixings for a refurbishment site or replenishing retail hardware shelves, every order follows a clear Cannock trade workflow."
  )
  const image = String(
    data?.image ||
      "https://images.unsplash.com/photo-1644079446600-219068676743?auto=format&fit=crop&w=1400&q=85"
  )
  const imageAlt = String(
    data?.imageAlt ||
      "Bulk cartons and palletised wholesale goods inside trade warehouse"
  )
  const steps: SupplyStep[] =
    Array.isArray(data?.steps) && data.steps.length > 0
      ? (data.steps as SupplyStep[])
      : supplySteps

  return (
    <section className="section-pad border-b bg-background">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Numbered Architectural Steps */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="space-y-3">
            <span className="type-eyebrow text-terracotta">{eyebrow}</span>
            <h2 className="type-h2 text-foreground">{headline}</h2>
            <p className="type-body max-w-2xl text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col gap-2.5 rounded-xl border bg-card p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-8 items-center justify-center rounded-md bg-iron-deep font-mono text-xs font-bold text-terracotta">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-border ml-3" />
                </div>
                <h3 className="font-heading text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Framed Warehouse Bay Photography */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-muted shadow-md">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-iron-deep/90 p-5 text-white backdrop-blur-xs">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-terracotta uppercase">
                Mixed-Load Consolidation
              </span>
              <p className="mt-1 font-heading text-lg font-bold">
                Paints, Heavy Fixings &amp; Fragile Glazing Packed Together
                Safely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
