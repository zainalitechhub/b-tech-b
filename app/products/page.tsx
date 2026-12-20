import * as React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { TradeCatalogueWorkspace } from "@/components/sections/products/trade-catalogue-workspace"
import { PageArchitectHeader } from "@/components/sections/shared/page-architect-header"
import { TradeCtaBanner } from "@/components/sections/shared/trade-cta-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function ProductsPage() {
  const { settings, pages, sections, products } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/products")
  if (page && !page.visible) notFound()

  const hdr = sections["products.header"]
  const dir = sections["products.directory"]
  const cta = sections["products.cta"]
  const visibleProducts = products.filter((p) => p.visible !== false)

  return (
    <main>
      {hdr?.visible !== false && (
        <PageArchitectHeader
          settings={settings}
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Trade Catalogue"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow || "SIC 46900 · 47520 TRADE STOCK DIRECTORY"
          )}
          title={String(
            hdr?.data?.title ||
              "Commercial Hardware, Coatings & Wholesale Lines."
          )}
          description={String(
            hdr?.data?.description ||
              "Filter across boxed fixings, 10L emulsion tubs, architectural glazing hardware, and mixed wholesale bulk outers ready for Cannock dispatch."
          )}
          ctaLabel="Open Custom Quote"
          ctaHref="/trade-account"
        />
      )}

      {dir?.visible !== false && (
        <React.Suspense
          fallback={
            <div className="site-container py-16 text-sm text-muted-foreground">
              Loading wholesale product directory...
            </div>
          }
        >
          <TradeCatalogueWorkspace
            products={visibleProducts}
            data={dir?.data}
          />
        </React.Suspense>
      )}

      {cta?.visible !== false && (
        <TradeCtaBanner
          badge={cta?.data?.badge ? String(cta.data.badge) : undefined}
          title={cta?.data?.title ? String(cta.data.title) : undefined}
          description={
            cta?.data?.description ? String(cta.data.description) : undefined
          }
        />
      )}
    </main>
  )
}
