import { siteConfig } from "@/lib/site-config"

export interface DepotMetric {
  code: string
  value: string
  label: string
}

export interface SicPillarCard {
  sicCode: string
  title: string
  subtitle: string
  image: string
  imageAlt: string
  highlights: string[]
  ctaLabel: string
  ctaHref: string
}

export interface DivisionShowcaseItem {
  id: string
  code: string
  title: string
  headline: string
  description: string
  image: string
  imageAlt: string
  packFormats: string[]
  typicalBuyers: string[]
  catalogueHref: string
}

export interface SupplyStep {
  step: string
  title: string
  summary: string
}

export interface TradeAdvantage {
  tag: string
  title: string
  description: string
}

export const depotMetrics: DepotMetric[] = [
  {
    code: "CH-14398678",
    value: "Registered",
    label: "England & Wales Limited Company",
  },
  {
    code: "SIC-46900",
    value: "Multi-Line",
    label: "Non-Specialised UK Wholesale Trade",
  },
  {
    code: "SIC-47520",
    value: "3 Core Depts",
    label: "Hardware, Paints & Architectural Glass",
  },
  {
    code: "WS11 0HP",
    value: "Cannock",
    label: "Staffordshire Trade Yard & Dispatch",
  },
]

export const sicPillarCards: SicPillarCard[] = [
  {
    sicCode: "SIC 47520 · DIVISION A",
    title: "Hardware, Fixings & Coatings",
    subtitle:
      "Bulk steel fasteners, trade ironmongery, masonry emulsions, timber stains, and priming systems.",
    image:
      "https://images.unsplash.com/photo-1546827209-a218e99fdbe9?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cordless power tools, fasteners and hardware bench equipment",
    highlights: [
      "Zinc-plated & stainless structural fixings",
      "Contract interior & masonry trade coatings",
      "Bulk brush, roller & surface prep consumables",
    ],
    ctaLabel: "Browse Hardware & Paints",
    ctaHref: "/products?category=hardware-fixings",
  },
  {
    sicCode: "SIC 47520 · DIVISION B",
    title: "Glazing, Flat Glass & Trim",
    subtitle:
      "Sealed glazing units, safety glass consumables, structural silicones, and window hardware latches.",
    image:
      "https://images.unsplash.com/photo-1564327481459-8bcd5561cf86?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Metal-framed architectural glazed window unit with latches",
    highlights: [
      "Window & casement hardware ironmongery",
      "Glazing packers, neutral silicones & beading",
      "Stillage-ready commercial site deliveries",
    ],
    ctaLabel: "Explore Glazing Stock",
    ctaHref: "/products?category=glazing-glass",
  },
  {
    sicCode: "SIC 46900 · DIVISION C",
    title: "Non-Specialised Trade Wholesale",
    subtitle:
      "Mixed pallet lots, janitorial site essentials, PPE safety gear, and consolidated commercial resale stock.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Wholesale warehouse aisles with commercial storage totes and pallets",
    highlights: [
      "Mixed-SKU cartons for independent merchants",
      "Site PPE, helmets, gloves & hi-vis packs",
      "Flexible single-invoice trade consolidation",
    ],
    ctaLabel: "View Wholesale Bulk",
    ctaHref: "/products?category=wholesale-bulk",
  },
]

export const divisionShowcaseItems: DivisionShowcaseItem[] = [
  {
    id: "hardware",
    code: "DEPT 01",
    title: "Hardware & Fixings",
    headline: "Commercial Fasteners, Hinges, Anchors & Workshop Tooling.",
    description:
      "Supplied in boxed trade outer packs for contractors, fabrication shops, and retail DIY counters requiring reliable replenishment.",
    image:
      "https://images.unsplash.com/photo-1562936291-bfe45093d49c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Bulk commercial zinc steel screws and trade fasteners",
    packFormats: [
      "Boxed Trade Outers (200–1,000 pcs)",
      "Heavy Bracket & Hinge Cartons",
      "Power Drill & Bit Counter Packs",
    ],
    typicalBuyers: [
      "Joinery & carpentry contractors",
      "Independent hardware retailers",
      "Facilities maintenance teams",
    ],
    catalogueHref: "/products?category=hardware-fixings",
  },
  {
    id: "paints",
    code: "DEPT 02",
    title: "Paints & Coatings",
    headline: "Contract Emulsions, Exterior Masonry & Trade Decorating Kits.",
    description:
      "From high-opacity trade white 10L tubs to multi-surface primers, rollers, and swatch-matched finishing consumables.",
    image:
      "https://images.unsplash.com/photo-1673297821205-e0575bbc2ab7?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Open tin of trade architectural paint with decorating brush",
    packFormats: [
      "5L & 10L Trade Tubs (Palletised)",
      "Masonry & Metal Primer Cases",
      "Bulk Roller Sleeves & Tape Packs",
    ],
    typicalBuyers: [
      "Commercial decorating firms",
      "Property refurbishment groups",
      "Paint & decorator stockists",
    ],
    catalogueHref: "/products?category=paints-coatings",
  },
  {
    id: "glazing",
    code: "DEPT 03",
    title: "Glazing & Joinery",
    headline: "Architectural Glazing Hardware, Sealants & Framing Components.",
    description:
      "Purpose-packed glazing consumables, casement stays, perimeter seals, and architectural glass accessories handled with care.",
    image:
      "https://images.unsplash.com/photo-1621831337128-35676ca30868?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Modern architectural glazing facade with clean glass panels",
    packFormats: [
      "Boxed Silicone & Glazing Tapes",
      "Multipoint Lock & Handle Outers",
      "Protective Glass Handling Sleeves",
    ],
    typicalBuyers: [
      "Window & conservatory installers",
      "Shopfront glazing contractors",
      "Timber & uPVC fabricators",
    ],
    catalogueHref: "/products?category=glazing-glass",
  },
  {
    id: "wholesale",
    code: "DEPT 04",
    title: "Mixed Bulk Trade",
    headline: "Cross-Category Non-Specialised Wholesale & PPE Replenishment.",
    description:
      "Consolidate PPE helmets, heavy-duty site gloves, cleaning supplies, and fast-moving utility goods under one Cannock trade account.",
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Tradesperson in safety PPE helmet, visor and hi-vis vest on site",
    packFormats: [
      "Palletised Mixed Trade Lots",
      "Site PPE & Hi-Vis Case Packs",
      "Utility & Resale Merchandising",
    ],
    typicalBuyers: [
      "Regional builders merchants",
      "Civil & site management firms",
      "Discount & convenience traders",
    ],
    catalogueHref: "/products?category=wholesale-bulk",
  },
]

export const supplySteps: SupplyStep[] = [
  {
    step: "01",
    title: "Submit Requisition or Trade Spec",
    summary:
      "Build a draft list from our Trade Catalogue or send your paint codes, hardware SKUs, and glazing quantities to our desk.",
  },
  {
    step: "02",
    title: "Volume Allocation & Pro-Forma",
    summary:
      "Our Cannock wholesale team confirms carton/pallet availability across SIC 46900 & 47520 lines with itemised trade pricing.",
  },
  {
    step: "03",
    title: "Yard Pick, Check & Wrap",
    summary:
      "Paints, fragile glazing fittings, and heavy fixings are segregated cleanly onto shrink-wrapped pallets or trade outer boxes.",
  },
  {
    step: "04",
    title: "Walsall Road Collection or UK Delivery",
    summary:
      "Collect directly from our Cannock trade yard (WS11 0HP) or schedule palletised road dispatch to your site or warehouse.",
  },
]

export const tradeAdvantages: TradeAdvantage[] = [
  {
    tag: "MULTI-SIC RANGE",
    title: "Three Core Divisions, One Supplier",
    description:
      "Source structural fixings, decorating coatings, glazing seals, and mixed wholesale goods without juggling separate supplier accounts.",
  },
  {
    tag: "CANNOCK HUB",
    title: "Central Staffordshire Access",
    description: `Operating from ${siteConfig.address.full} with quick arterial links into Birmingham, the Black Country, M6, and M54 corridors.`,
  },
  {
    tag: "TRADE PACKS",
    title: "Built for Contractors & Resellers",
    description:
      "Case quantities, 10L paint buckets, boxed hardware outers, and pallet-lot replenishment sized strictly for commercial buyers.",
  },
  {
    tag: "VERIFIED CHARTER",
    title: "Accountable UK Documentation",
    description: `Every commercial order includes clear UK invoicing backed by ${siteConfig.name} (Company No. ${siteConfig.companyNumber}).`,
  },
]

export const heroQuickDepts = [
  { label: "Hardware & Fixings (SIC 47520)", value: "hardware-fixings" },
  { label: "Paints & Coatings (SIC 47520)", value: "paints-coatings" },
  { label: "Glazing & Joinery (SIC 47520)", value: "glazing-glass" },
  { label: "Mixed Wholesale Bulk (SIC 46900)", value: "wholesale-bulk" },
] as const
