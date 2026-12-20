import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { departmentDossiers, type DepartmentDossier } from "@/data/departments-data"

interface DivisionDossierProps {
  data?: Record<string, unknown>
}

export function DivisionDossier({ data }: DivisionDossierProps) {
  const eyebrow = String(
    data?.eyebrow || "4 SPECIALISED & NON-SPECIALISED TRACKS"
  )
  const headline = String(
    data?.headline ||
      "Structured Divisions Built Around UK Building, Decorating & Merchant Supply."
  )
  const dossiers: DepartmentDossier[] =
    Array.isArray(data?.dossiers) && data.dossiers.length > 0
      ? (data.dossiers as DepartmentDossier[])
      : departmentDossiers

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-12">
        <div className="max-w-3xl space-y-3">
          <span className="type-eyebrow text-terracotta">{eyebrow}</span>
          <h2 className="type-h2 text-foreground">{headline}</h2>
        </div>

        <div className="flex flex-col gap-8">
          {dossiers.map((dept, idx) => {
            const reverse = idx % 2 === 1
            return (
              <div
                key={dept.id}
                className="grid overflow-hidden rounded-2xl border bg-card shadow-xs lg:grid-cols-12"
              >
                <div
                  className={`relative aspect-[16/10] bg-muted lg:col-span-5 lg:aspect-auto ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={dept.image}
                    alt={dept.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>

                <div
                  className={`flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="terracotta" className="font-mono text-[11px]">
                        {dept.code}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        {dept.sicCode}
                      </span>
                    </div>

                    <h3 className="type-h3 text-foreground">{dept.title}</h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {dept.subtitle}
                    </p>
                    <p className="type-body text-muted-foreground">
                      {dept.description}
                    </p>
                  </div>

                  <div className="grid gap-5 border-t pt-5 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 font-mono text-[11px] font-semibold text-foreground uppercase">
                        Core Stock Lines
                      </p>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {dept.coreLines.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <CheckCircle2Icon className="mt-0.5 size-3.5 shrink-0 text-terracotta" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-2 font-mono text-[11px] font-semibold text-foreground uppercase">
                        Supplied Pack Formats
                      </p>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {dept.suppliedFormats.map((fmt) => (
                          <li key={fmt} className="flex items-start gap-2">
                            <CheckCircle2Icon className="mt-0.5 size-3.5 shrink-0 text-copper" />
                            <span>{fmt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      variant="default"
                      size="lg"
                      render={
                        <Link
                          href={`/products?category=${dept.catalogueCategory}`}
                        />
                      }
                      nativeButton={false}
                    >
                      View Division Catalogue
                      <ArrowRightIcon data-icon="inline-end" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      render={
                        <Link
                          href={`/trade-account?department=${dept.catalogueCategory}`}
                        />
                      }
                      nativeButton={false}
                    >
                      Request Division Quote
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
