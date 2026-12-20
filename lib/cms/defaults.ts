import {
  cannockCorridors,
  companyFaqs,
  yardPrinciples,
} from "@/data/company-data"
import {
  buyerSectorProfiles,
  departmentDossiers,
  packagingStandards,
} from "@/data/departments-data"
import {
  depotMetrics,
  divisionShowcaseItems,
  sicPillarCards,
  supplySteps,
  tradeAdvantages,
} from "@/data/home-data"
import { btechProducts } from "@/data/products-data"
import type {
  CmsPageConfig,
  CmsProductRecord,
  CmsSectionRecord,
  CmsSiteSettings,
} from "@/lib/cms/types"
import { siteConfig } from "@/lib/site-config"

export const defaultCmsSettings: CmsSiteSettings = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  companyNumber: siteConfig.companyNumber,
  sicCode: siteConfig.sicCode,
  sicDescription: siteConfig.sicDescription,
  address: { ...siteConfig.address },
  contact: {
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    hours: siteConfig.contact.hours,
  },
  branding: {
    logoLightUrl: "/images/logo-light.png",
    logoDarkUrl: "/images/logo-dark.png",
    headerCtaLabel: "Open Trade Account",
    headerCtaHref: "/trade-account",
    footerStatement:
      "Bulk UK trade supply across architectural hardware, paints, glazing materials, and non-specialised wholesale stock from our Cannock depot.",
    footerCtaLabel: "Request Wholesale Quote",
    footerCtaHref: "/trade-account",
    copyrightNote: `Company No. ${siteConfig.companyNumber} · England & Wales Registered Wholesaler`,
  },
  socials: [],
  footerLinksTitle: "Trade Resources",
  footerLinks: [
    {
      id: "fl-hw",
      label: "Hardware, Fixings & Fasteners",
      href: "/products?category=hardware-fixings",
      visible: true,
    },
    {
      id: "fl-paint",
      label: "Paints, Primers & Coatings",
      href: "/products?category=paints-coatings",
      visible: true,
    },
    {
      id: "fl-glazing",
      label: "Glazing, Flat Glass & Trim",
      href: "/products?category=glazing-glass",
      visible: true,
    },
    {
      id: "fl-bulk",
      label: "Non-Specialised Bulk Trade",
      href: "/products?category=wholesale-bulk",
      visible: true,
    },
  ],
}

export const defaultCmsPages: CmsPageConfig[] = [
  {
    slug: "/",
    navLabel: "Overview",
    metaTitle: `${siteConfig.name} | Hardware, Paints, Glazing & UK Trade Wholesale`,
    metaDescription: siteConfig.description,
    visible: true,
    sortOrder: 0,
  },
  {
    slug: "/products",
    navLabel: "Trade Catalogue",
    metaTitle: "Trade Catalogue",
    metaDescription: `Browse wholesale hardware, fasteners, contract paints, glazing consumables, and bulk PPE supplied by ${siteConfig.name} in Cannock (${siteConfig.address.postcode}).`,
    visible: true,
    sortOrder: 1,
  },
  {
    slug: "/trade-departments",
    navLabel: "Wholesale Divisions",
    metaTitle: "Wholesale Divisions",
    metaDescription: `Explore commercial wholesale divisions across structural hardware, paints, architectural glazing, and mixed bulk stock at ${siteConfig.name}.`,
    visible: true,
    sortOrder: 2,
  },
  {
    slug: "/company",
    navLabel: "Company & Yard",
    metaTitle: "Company & Yard",
    metaDescription: `Companies House credentials (Co. No. ${siteConfig.companyNumber}), Cannock WS11 0HP yard location, SIC activities, and buyer FAQs for ${siteConfig.name}.`,
    visible: true,
    sortOrder: 3,
  },
  {
    slug: "/trade-account",
    navLabel: "Trade Account",
    metaTitle: "Trade Account",
    metaDescription: `Submit a commercial hardware, paints, glazing, or mixed bulk trade requisition to ${siteConfig.name} in Cannock (${siteConfig.address.postcode}).`,
    visible: true,
    sortOrder: 4,
  },
]

export const defaultCmsSections: CmsSectionRecord[] = [
  {
    id: "home.hero",
    pageSlug: "/",
    title: "Homepage Architectural Hero & Division Switcher",
    description:
      "Top editorial headline, CTAs, quick requisition launcher, and primary division image.",
    sortOrder: 0,
    visible: true,
    data: {
      eyebrow: "CANNOCK TRADE DEPOT · WS11 0HP",
      headline: "Wholesale Hardware, Paints & Architectural Glass",
      headlineAccent: "Built for UK Trade.",
      description: `${siteConfig.name} supplies builders, decorators, glazing installers, and commercial resellers from Walsall Road, Cannock across Staffordshire and the wider UK.`,
      primaryImage:
        "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1400&q=85",
    },
  },
  {
    id: "home.metrics",
    pageSlug: "/",
    title: "Depot & SIC Metrics Strip",
    description: "Dark 4-column registration and Cannock yard summary bar.",
    sortOrder: 1,
    visible: true,
    data: {
      items: depotMetrics.map((m) => ({ ...m })),
    },
  },
  {
    id: "home.pillars",
    pageSlug: "/",
    title: "Three Specialist Wholesale Streams",
    description: "Three editorial photo cards mapped to SIC 46900 and SIC 47520.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "Core Commercial Classifications",
      headline: "Three Specialist Wholesale Streams Operating From One Cannock Base.",
      description:
        "Structured around our official UK SIC activities — covering heavy trade hardware, paints and glazing alongside flexible non-specialised wholesale distribution.",
      cards: sicPillarCards.map((c) => ({ ...c })),
    },
  },
  {
    id: "home.divisions",
    pageSlug: "/",
    title: "Interactive Trade Counter Explorer",
    description: "Left rail department tabs paired with pack formats & buyers panel.",
    sortOrder: 3,
    visible: true,
    data: {
      eyebrow: "Trade Counter Departments",
      headline: "Inspect Pack Formats & Commercial Buyer Lines by Department.",
      items: divisionShowcaseItems.map((d) => ({ ...d })),
    },
  },
  {
    id: "home.supply",
    pageSlug: "/",
    title: "4-Step Wholesale Order Workflow",
    description: "Numbered order steps paired with pallet bay photography.",
    sortOrder: 4,
    visible: true,
    data: {
      eyebrow: "How Wholesale Orders Run",
      headline: "From Trade Enquiry to Pallet Loading in Four Steps.",
      description:
        "Whether ordering mixed paints and fixings for a refurbishment site or replenishing retail hardware shelves, every order follows a clear Cannock trade workflow.",
      image:
        "https://images.unsplash.com/photo-1644079446600-219068676743?auto=format&fit=crop&w=1400&q=85",
      imageAlt: "Bulk cartons and palletised wholesale goods inside trade warehouse",
      steps: supplySteps.map((s) => ({ ...s })),
    },
  },
  {
    id: "home.standards",
    pageSlug: "/",
    title: "Trade Standards & Provenance",
    description: "Cannock provenance photo and 4 commercial trade cards.",
    sortOrder: 5,
    visible: true,
    data: {
      eyebrow: "Trade Standards & Provenance",
      headline: `Built Around Practical B2B Supply From ${siteConfig.address.city}.`,
      description:
        "Contractors and merchant stockists depend on accurate stock picks, consistent pack formats, and transparent invoicing — every line backed by verified UK registration.",
      image:
        "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1400&q=85",
      imageAlt: "Commercial workshop hand tools and trade hardware set",
      items: tradeAdvantages.map((a) => ({ ...a })),
    },
  },
  {
    id: "home.cta",
    pageSlug: "/",
    title: "Homepage Bottom Trade Banner",
    description: "Closing call-to-action banner above footer.",
    sortOrder: 6,
    visible: true,
    data: {
      badge: "Commercial Accounts & Bulk Pricing",
      title: "Setting Up Ongoing Site or Merchant Supply Across the UK?",
      description: `Send your hardware, paint, glazing, or mixed trade schedule to ${siteConfig.name} in Cannock for clear pallet and carton pricing.`,
    },
  },
  {
    id: "products.header",
    pageSlug: "/products",
    title: "Trade Catalogue Page Header",
    description: "Top architectural header band on /products.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Trade Catalogue",
      eyebrow: "SIC 46900 · 47520 TRADE STOCK DIRECTORY",
      title: "Commercial Hardware, Coatings & Wholesale Lines.",
      description:
        "Filter across boxed fixings, 10L emulsion tubs, architectural glazing hardware, and mixed wholesale bulk outers ready for Cannock dispatch.",
    },
  },
  {
    id: "products.directory",
    pageSlug: "/products",
    title: "Trade Catalogue Grid & Order Sheet",
    description: "Toggle visibility of the interactive product catalogue.",
    sortOrder: 1,
    visible: true,
    data: {
      emptyMessage:
        "No matching stock lines found. Submit a custom sourcing brief via Trade Account.",
    },
  },
  {
    id: "products.cta",
    pageSlug: "/products",
    title: "Catalogue Bottom CTA Banner",
    description: "Call-to-action banner at bottom of /products.",
    sortOrder: 2,
    visible: true,
    data: {
      badge: "Custom SKU Sourcing",
      title: "Need Palletised Mixes or Unlisted Trade SKUs?",
      description: `Send your paint codes, hardware schedule, or bulk merchant targets directly to ${siteConfig.name} in Cannock.`,
    },
  },
  {
    id: "departments.header",
    pageSlug: "/trade-departments",
    title: "Wholesale Divisions Header",
    description: "Top architectural header on /trade-departments.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Wholesale Divisions",
      eyebrow: "SIC 46900 · 47520 · 96090 CAPABILITIES",
      title: "Four Wholesale Divisions Engineered for Reliable Replenishment.",
      description:
        "See how we structure outer case quantities, segregated paint and glazing handling, and consolidated pallet supply from Cannock.",
    },
  },
  {
    id: "departments.dossier",
    pageSlug: "/trade-departments",
    title: "Wholesale Divisions Alternating Cards",
    description: "Detailed cards for Hardware, Paints, Glazing & Mixed Bulk.",
    sortOrder: 1,
    visible: true,
    data: {
      eyebrow: "4 SPECIALISED & NON-SPECIALISED TRACKS",
      headline:
        "Structured Divisions Built Around UK Building, Decorating & Merchant Supply.",
      dossiers: departmentDossiers.map((d) => ({ ...d })),
    },
  },
  {
    id: "departments.buyers",
    pageSlug: "/trade-departments",
    title: "Commercial Buyer Sectors Band",
    description: "Dark 4-column grid of trade buyers served across UK.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "WHO WE SUPPLY ACROSS THE UK",
      headline:
        "Dedicated Trade Supply for Contractors, Decorators & Store Resellers.",
      sectors: buyerSectorProfiles.map((b) => ({ ...b })),
    },
  },
  {
    id: "departments.packaging",
    pageSlug: "/trade-departments",
    title: "Packaging & Yard Handling Formats",
    description: "3-card section covering cartons, glazing care, and pallets.",
    sortOrder: 3,
    visible: true,
    data: {
      eyebrow: "YARD PICKING & PACK INTEGRITY",
      headline: "From Barcoded Outer Boxes to Shrink-Wrapped Mixed Pallets.",
      items: packagingStandards.map((p) => ({ ...p })),
    },
  },
  {
    id: "company.header",
    pageSlug: "/company",
    title: "Company & Yard Page Header",
    description: "Top architectural header on /company.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Company & Yard",
      eyebrow: "CANNOCK STAFFORDSHIRE · CO. NO. 14398678",
      title: "UK Wholesale Accountability Backed by Walsall Road Operations.",
      description:
        "Registered in England & Wales for non-specialised wholesale trade alongside specialised hardware, paints, and glass distribution.",
    },
  },
  {
    id: "company.charter",
    pageSlug: "/company",
    title: "Companies House Record & SIC Charter",
    description: "Cannock warehouse image paired with corporate registry details.",
    sortOrder: 1,
    visible: true,
    data: {
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
      imageAlt: "Wholesale warehouse aisles stacked with trade storage totes and pallets",
      principles: yardPrinciples.map((p) => ({ ...p })),
      corridors: cannockCorridors.map((c) => ({ ...c })),
    },
  },
  {
    id: "company.faqs",
    pageSlug: "/company",
    title: "Trade Buyer FAQ Accordion",
    description: "Questions on MOQs, yard collections & mixed pallets.",
    sortOrder: 2,
    visible: true,
    data: {
      eyebrow: "TRADE BUYER QUESTIONS",
      headline: "Answers on MOQs, Yard Collections & Mixed Pallets.",
      faqs: companyFaqs.map((f) => ({ ...f })),
    },
  },
  {
    id: "account.header",
    pageSlug: "/trade-account",
    title: "Trade Account Page Header",
    description: "Top architectural header on /trade-account.",
    sortOrder: 0,
    visible: true,
    data: {
      breadcrumbLabel: "Trade Account",
      eyebrow: "CANNOCK TRADE DESK · WS11 0HP",
      title: "Open a Commercial Requisition or Request Pallet Pricing.",
      description:
        "Build your wholesale specification across hardware, coatings, glazing, and mixed bulk lines for prompt allocation from our Walsall Road yard.",
    },
  },
]

export const defaultCmsProducts: CmsProductRecord[] = btechProducts.map(
  (item, idx) => ({
    ...item,
    visible: true,
    sortOrder: idx,
  })
)

export function cloneDefault<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
