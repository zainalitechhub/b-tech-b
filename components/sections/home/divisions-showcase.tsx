"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon, PackageIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  divisionShowcaseItems,
  type DivisionShowcaseItem,
} from "@/data/home-data"
import { cn } from "@/lib/utils"

interface DivisionsShowcaseProps {
  data?: Record<string, unknown>
}

export function DivisionsShowcase({ data }: DivisionsShowcaseProps) {
  const items: DivisionShowcaseItem[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as DivisionShowcaseItem[])
      : divisionShowcaseItems

  const [activeId, setActiveId] = React.useState(items[0]?.id ?? "hardware")

  const eyebrow = String(data?.eyebrow || "Trade Counter Departments")
  const headline = String(
    data?.headline ||
      "Inspect Pack Formats & Commercial Buyer Lines by Department."
  )

  const current = items.find((i) => i.id === activeId) ?? items[0]

  if (!current) return null

  return (
    <section className="section-pad border-b bg-stone-surface/55">
      <div className="site-container flex flex-col gap-10">
        <div className="max-w-3xl space-y-3">
          <span className="type-eyebrow text-terracotta">{eyebrow}</span>
          <h2 className="type-h2 text-foreground">{headline}</h2>
        </div>

        {/* Distinct Architectural Split-Rail Department Explorer */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Vertical Selector Rail */}
          <div className="flex flex-col gap-2.5 lg:col-span-4">
            {items.map((item) => {
              const selected = item.id === current.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "flex items-center justify-between rounded-xl border px-5 py-4 text-left transition-all",
                    selected
                      ? "border-terracotta bg-iron-deep text-white shadow-sm"
                      : "bg-card text-foreground hover:border-foreground/30"
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        "block font-mono text-[11px] font-semibold tracking-wider uppercase",
                        selected ? "text-terracotta" : "text-muted-foreground"
                      )}
                    >
                      {item.code}
                    </span>
                    <span className="mt-0.5 block font-heading text-lg font-bold">
                      {item.title}
                    </span>
                  </div>
                  <ArrowRightIcon
                    className={cn(
                      "size-4 transition-transform",
                      selected
                        ? "translate-x-0.5 text-terracotta"
                        : "text-muted-foreground"
                    )}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Detailed Department Panel */}
          <div className="grid overflow-hidden rounded-2xl border bg-card shadow-sm lg:col-span-8 lg:grid-cols-12">
            <div className="relative min-h-64 bg-muted lg:col-span-6 lg:min-h-full">
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <Badge
                variant="terracotta"
                className="absolute bottom-4 left-4 font-mono text-[11px]"
              >
                {current.code} · {current.title}
              </Badge>
            </div>

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-6">
              <div className="space-y-4">
                <h3 className="type-h3 text-foreground">{current.headline}</h3>
                <p className="type-body text-sm text-muted-foreground">
                  {current.description}
                </p>

                <div className="space-y-2 border-t pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground uppercase">
                    <PackageIcon className="size-3.5 text-terracotta" />
                    Trade Pack Formats
                  </span>
                  <ul className="space-y-1.5">
                    {current.packFormats.map((fmt) => (
                      <li
                        key={fmt}
                        className="flex items-center gap-2 text-xs font-medium text-foreground/85"
                      >
                        <CheckCircle2Icon className="size-3.5 shrink-0 text-terracotta" />
                        <span>{fmt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 border-t pt-4">
                  <span className="block font-mono text-[11px] font-semibold text-muted-foreground uppercase">
                    Typical Trade Buyers
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {current.typicalBuyers.map((buyer) => (
                      <Badge
                        key={buyer}
                        variant="secondary"
                        className="font-normal"
                      >
                        {buyer}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  variant="terracotta"
                  size="lg"
                  render={<Link href={current.catalogueHref} />}
                  nativeButton={false}
                >
                  Open {current.title} Stock
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
