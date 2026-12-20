import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DivisionDossier } from "@/components/sections/departments/division-dossier"
import { PackFormatsSection } from "@/components/sections/departments/pack-formats-section"
import { TradeBuyersGrid } from "@/components/sections/departments/trade-buyers-grid"
import { PageArchitectHeader } from "@/components/sections/shared/page-architect-header"
import { TradeCtaBanner } from "@/components/sections/shared/trade-cta-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/trade-departments")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function TradeDepartmentsPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/trade-departments")
  if (page && !page.visible) notFound()

  const hdr = sections["departments.header"]
  const dossier = sections["departments.dossier"]
  const buyers = sections["departments.buyers"]
  const packaging = sections["departments.packaging"]

  return (
    <main>
      {hdr?.visible !== false && (
        <PageArchitectHeader
          settings={settings}
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Wholesale Divisions"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow || "SIC 46900 · 47520 · 96090 CAPABILITIES"
          )}
          title={String(
            hdr?.data?.title ||
              "Four Wholesale Divisions Engineered for Reliable Replenishment."
          )}
          description={String(
            hdr?.data?.description ||
              "See how we structure outer case quantities, segregated paint and glazing handling, and consolidated pallet supply from Cannock."
          )}
          ctaLabel="Start Trade Requisition"
          ctaHref="/trade-account"
        />
      )}
      {dossier?.visible !== false && <DivisionDossier data={dossier?.data} />}
      {buyers?.visible !== false && <TradeBuyersGrid data={buyers?.data} />}
      {packaging?.visible !== false && (
        <PackFormatsSection data={packaging?.data} />
      )}
      <TradeCtaBanner />
    </main>
  )
}
