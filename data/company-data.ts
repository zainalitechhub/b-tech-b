import { siteConfig } from "@/lib/site-config"

export interface YardPrinciple {
  code: string
  title: string
  description: string
}

export interface RegionalCorridor {
  route: string
  area: string
  accessNote: string
}

export interface TradeFaqItem {
  id: string
  question: string
  answer: string
}

export const yardPrinciples: YardPrinciple[] = [
  {
    code: "01 · TRADE ACCOUNTABILITY",
    title: "Transparent UK Corporate Documentation",
    description: `All trade pro-formas and commercial VAT invoices are issued directly by ${siteConfig.name} (Company No. ${siteConfig.companyNumber}, registered in England & Wales).`,
  },
  {
    code: "02 · MULTI-LINE SUPPLY",
    title: "Broad Non-Specialised + Specialist Scope",
    description:
      "By combining SIC 46900 general wholesale with SIC 47520 hardware, paint, and glazing divisions, trade buyers reduce fragmented purchasing overhead.",
  },
  {
    code: "03 · PRACTICAL YARD PICKING",
    title: "Inspection & Pallet Segregation Before Dispatch",
    description:
      "Heavy boxed fixings, frosted/sealed coatings, and delicate glazing ironmongery are checked and strapped cleanly at our Walsall Road yard.",
  },
]

export const cannockCorridors: RegionalCorridor[] = [
  {
    route: "WS11 0HP Base",
    area: "Cannock, Hednesford & Stafford",
    accessNote: "Direct Walsall Road trade yard collection or local Staffordshire drop.",
  },
  {
    route: "M6 / A5 Access",
    area: "Wolverhampton, Walsall & Black Country",
    accessNote: "Minutes from M6 Junctions 11–12 & A5 arterial freight corridors.",
  },
  {
    route: "M6 Toll & M54",
    area: "Birmingham, Telford & West Midlands",
    accessNote: "Fast commercial route access across the West Midlands conurbation.",
  },
  {
    route: "UK Road Freight",
    area: "England, Scotland & Wales Trade Accounts",
    accessNote: "Palletised wholesale consignments quoted per delivery postcode.",
  },
]

export const companyFaqs: TradeFaqItem[] = [
  {
    id: "faq-moq",
    question: "What are your minimum order quantities across hardware, paints, and glazing?",
    answer:
      "Minimum orders depend on pack type—most boxed fasteners and silicone cases start at 3–6 master cartons, 10L paints from 12 tubs upward, and custom mixed wholesale pallets from 1 standard UK pallet.",
  },
  {
    id: "faq-collection",
    question: `Can contractors or merchants collect directly from ${siteConfig.address.street}?`,
    answer: `Yes. Pre-confirmed trade orders can be collected from ${siteConfig.address.full} during standard Monday–Saturday trade counter hours once allocation is confirmed by our desk.`,
  },
  {
    id: "faq-mix",
    question: "Can I combine paints, screws, glazing hardware, and PPE on one order?",
    answer:
      "Yes. Combining multi-category lines onto a single consolidated pallet and commercial invoice is core to our SIC 46900 non-specialised wholesale structure.",
  },
  {
    id: "faq-b2b",
    question: "Do you sell single retail units to walk-in consumers?",
    answer: `${siteConfig.name} primarily operates on B2B case quantities, outer cartons, and pallet allocations tailored to commercial tradespeople, site managers, and store resellers.`,
  },
]
