import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CannockOperationsGrid } from "@/components/sections/company/cannock-operations-grid"
import { CompanyCharterSection } from "@/components/sections/company/company-charter-section"
import { CompanyFaqSection } from "@/components/sections/company/company-faq-section"
import { PageArchitectHeader } from "@/components/sections/shared/page-architect-header"
import { TradeCtaBanner } from "@/components/sections/shared/trade-cta-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/company")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function CompanyPage() {
  const { settings, pages, sections } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/company")
  if (page && !page.visible) notFound()

  const hdr = sections["company.header"]
  const charter = sections["company.charter"]
  const faqs = sections["company.faqs"]

  return (
    <main>
      {hdr?.visible !== false && (
        <PageArchitectHeader
          settings={settings}
          breadcrumbLabel={String(
            hdr?.data?.breadcrumbLabel || "Company & Yard"
          )}
          eyebrow={String(
            hdr?.data?.eyebrow || "CANNOCK STAFFORDSHIRE · CO. NO. 14398678"
          )}
          title={String(
            hdr?.data?.title ||
              "UK Wholesale Accountability Backed by Walsall Road Operations."
          )}
          description={String(
            hdr?.data?.description ||
              "Registered in England & Wales for non-specialised wholesale trade alongside specialised hardware, paints, and glass distribution."
          )}
          ctaLabel="Open Trade Requisition"
          ctaHref="/trade-account"
        />
      )}
      {charter?.visible !== false && (
        <>
          <CompanyCharterSection data={charter?.data} settings={settings} />
          <CannockOperationsGrid data={charter?.data} />
        </>
      )}
      {faqs?.visible !== false && <CompanyFaqSection data={faqs?.data} />}
      <TradeCtaBanner />
    </main>
  )
}
