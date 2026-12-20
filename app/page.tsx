import type { Metadata } from "next"

import { DepotMetricsBand } from "@/components/sections/home/depot-metrics-band"
import { DivisionsShowcase } from "@/components/sections/home/divisions-showcase"
import { HeroSection } from "@/components/sections/home/hero-section"
import { SicPillarsBento } from "@/components/sections/home/sic-pillars-bento"
import { SupplyExecutionSection } from "@/components/sections/home/supply-execution-section"
import { WholesaleStandardsSection } from "@/components/sections/home/wholesale-standards-section"
import { TradeCtaBanner } from "@/components/sections/shared/trade-cta-banner"
import { getCmsSnapshot } from "@/lib/cms/db"

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getCmsSnapshot()
  const page = pages.find((p) => p.slug === "/")
  return page
    ? { title: page.metaTitle, description: page.metaDescription }
    : {}
}

export default async function HomePage() {
  const { settings, sections } = await getCmsSnapshot()
  const cta = sections["home.cta"]

  return (
    <main>
      {sections["home.hero"]?.visible !== false && (
        <HeroSection data={sections["home.hero"]?.data} settings={settings} />
      )}
      {sections["home.metrics"]?.visible !== false && (
        <DepotMetricsBand data={sections["home.metrics"]?.data} />
      )}
      {sections["home.pillars"]?.visible !== false && (
        <SicPillarsBento data={sections["home.pillars"]?.data} />
      )}
      {sections["home.divisions"]?.visible !== false && (
        <DivisionsShowcase data={sections["home.divisions"]?.data} />
      )}
      {sections["home.supply"]?.visible !== false && (
        <SupplyExecutionSection data={sections["home.supply"]?.data} />
      )}
      {sections["home.standards"]?.visible !== false && (
        <WholesaleStandardsSection data={sections["home.standards"]?.data} />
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
