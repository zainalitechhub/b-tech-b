import * as React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PageArchitectHeader } from "@/components/sections/shared/page-architect-header"
import { TradeRequisitionWorkspace } from "@/components/sections/trade-account/trade-requisition-workspace"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/trade-account")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function TradeAccountPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/trade-account")
  if (page && !page.visible) notFound()

  const hdr = sections["account.header"]

  return (
    <main>
      {hdr?.visible !== false && (
        <PageArchitectHeader
          settings={settings}
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Trade Account"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow || "CANNOCK TRADE DESK · WS11 0HP"
          )}
          title={String(
            hdr?.data?.title ||
              "Open a Commercial Requisition or Request Pallet Pricing."
          )}
          description={String(
            hdr?.data?.description ||
              "Build your wholesale specification across hardware, coatings, glazing, and mixed bulk lines for prompt allocation from our Walsall Road yard."
          )}
          ctaLabel="Browse Trade Catalogue"
          ctaHref="/products"
        />
      )}
      <React.Suspense
        fallback={
          <div className="site-container py-16 text-sm text-muted-foreground">
            Loading trade requisition workspace...
          </div>
        }
      >
        <TradeRequisitionWorkspace settings={settings} />
      </React.Suspense>
    </main>
  )
}
