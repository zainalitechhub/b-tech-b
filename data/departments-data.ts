import { siteConfig } from "@/lib/site-config"

export interface DepartmentDossier {
  id: string
  code: string
  sicCode: string
  title: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  catalogueCategory: string
  suppliedFormats: string[]
  coreLines: string[]
}

export interface BuyerSectorProfile {
  tag: string
  title: string
  description: string
  recommendedLines: string
}

export interface PackagingStandard {
  code: string
  title: string
  detail: string
}

export const departmentDossiers: DepartmentDossier[] = [
  {
    id: "hardware",
    code: "DIVISION 01",
    sicCode: "SIC 47520",
    title: "Structural Hardware, Fasteners & Workshop Tooling",
    subtitle: "Boxed trade outers & builder ironmongery for site and counter restock",
    description:
      "Supplying independent hardware stockists, joinery shops, and building contractors with bulk zinc/stainless woodscrews, structural masonry anchors, galvanised brackets, and workshop drill tooling.",
    image:
      "https://images.unsplash.com/photo-1546827209-a218e99fdbe9?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cordless power tools, drill bits and hardware fasteners on trade bench",
    catalogueCategory: "hardware-fixings",
    suppliedFormats: [
      "200–1,000 pc Boxed Trade Outers",
      "Galvanised Builder Hardware Cases",
      "Barcoded Retail Merchandising Cartons",
    ],
    coreLines: [
      "Yellow zinc & A2 stainless countersunk screws",
      "Structural joist hangers, straps & gate hardware",
      "Masonry, SDS & HSS bit contractor packs",
    ],
  },
  {
    id: "paints",
    code: "DIVISION 02",
    sicCode: "SIC 47520",
    title: "Trade Paints, Coatings & Surface Prep Systems",
    subtitle: "5L & 10L contract tubs, primers & decorating consumables",
    description:
      "Consistent batch availability across high-opacity interior contract emulsions, breathable new-plaster finishes, exterior masonry coatings, and multi-surface priming kits paired with bulk roller sleeves and masking systems.",
    image:
      "https://images.unsplash.com/photo-1673297821205-e0575bbc2ab7?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Open tin of trade architectural paint with decorating brush",
    catalogueCategory: "paints-coatings",
    suppliedFormats: [
      "36× 10L Sealed Tub Pallets",
      "4× 5L Divider Masonry Cases",
      "20-Pack Polyamide Roller Cartons",
    ],
    coreLines: [
      "Contract matt interior white & neutral 10L tubs",
      "Weather-shield exterior render & masonry coatings",
      "Heavy cage frames, dust sheets & masking tapes",
    ],
  },
  {
    id: "glazing",
    code: "DIVISION 03",
    sicCode: "SIC 47520",
    title: "Architectural Glazing, Seals & Flat Glass Hardware",
    subtitle: "Casement fittings, neutral silicones & protected glass consumables",
    description:
      "Supporting window fabricators, shopfront glazing fitters, and conservatory installers across the Midlands and UK with Grade 304 friction stays, multipoint locks, low-modulus silicones, and bridge packers.",
    image:
      "https://images.unsplash.com/photo-1564327481459-8bcd5561cf86?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Architectural metal-framed glazed window unit with latches",
    catalogueCategory: "glazing-glass",
    suppliedFormats: [
      "25-Cartridge Sealant Trade Cases",
      "Protected Ironmongery Master Outers",
      "5,000-Pack Colour Bridge Packer Tubs",
    ],
    coreLines: [
      "Neutral cure low-modulus frame perimeter sealants",
      "Casement friction stays, locks & espagnolette handles",
      "Polypropylene glazing packers & security glazing tapes",
    ],
  },
  {
    id: "wholesale-bulk",
    code: "DIVISION 04",
    sicCode: "SIC 46900 · 96090",
    title: "Non-Specialised Multi-Line Wholesale & Site PPE",
    subtitle: "Consolidated mixed-SKU pallets billed under one UK trade invoice",
    description:
      "Registered under SIC 46900, our Cannock trade yard enables regional builders merchants and convenience stores to bundle utility lines, site helmets, EN20471 hi-vis apparel, and safety footwear onto single pallet allocations.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Wholesale warehouse aisles with commercial storage totes and pallets",
    catalogueCategory: "wholesale-bulk",
    suppliedFormats: [
      "Custom Mixed-SKU Standard Pallets",
      "Balanced UK Shoe Size Master Cartons",
      "Site Welfare & Compliance PPE Kits",
    ],
    coreLines: [
      "EN397 hard hats, hi-vis vests & nitrile site gloves",
      "S3 steel toe safety work boots in size-run outers",
      "Consolidated general merchant & janitorial stock",
    ],
  },
]

export const buyerSectorProfiles: BuyerSectorProfile[] = [
  {
    tag: "BUILDERS & CONTRACTORS",
    title: "General Construction & Refurbishment",
    description:
      "Keep active housing and commercial fit-out plots stocked with fixings, primers, and EN-certified PPE without retail counter delays.",
    recommendedLines: "Fixings, Brackets, 10L Emulsion & PPE",
  },
  {
    tag: "DECORATING TRADES",
    title: "Commercial Painters & Finishers",
    description:
      "Palletised 10L interior matt emulsions, exterior weather coatings, and box quantities of rollers and tapes sized for multi-crew sites.",
    recommendedLines: "10L Trade Tubs, Masonry & Masking Bulk",
  },
  {
    tag: "GLAZING FABRICATORS",
    title: "Window, Door & Shopfront Installers",
    description:
      "Dedicated casement stays, handles, neutral cure perimeter silicones, and bridge packers consolidated reliably from Staffordshire.",
    recommendedLines: "Silicone Cases, Friction Stays & Packers",
  },
  {
    tag: "MERCHANTS & RESELLERS",
    title: "Independent Hardware & Trade Counters",
    description:
      "Barcoded outer boxes and custom mixed-SKU wholesale pallets structured specifically for commercial store shelf replenishment.",
    recommendedLines: "Barcoded Outers & Mixed SIC 46900 Pallets",
  },
]

export const packagingStandards: PackagingStandard[] = [
  {
    code: "OUTER CARTONS",
    title: "Sealed Barcoded Trade Packs",
    detail: `Picked to order at ${siteConfig.address.street} with clear SKU outer labelling so yard goods book smoothly into your merchant or site store.`,
  },
  {
    code: "GLAZING CARE",
    title: "Segregated Fragile & Heavy Bays",
    detail:
      "Glazing fittings and sealant tubes are cushioned and packed separately from heavy structural steel brackets on every mixed pallet.",
  },
  {
    code: "MIXED PALLETS",
    title: "Full Shrink-Wrapped Consolidation",
    detail:
      "Bundle hardware, paints, glazing trim, and PPE onto 1200×1000mm UK standard pallets under one commercial invoice from Cannock.",
  },
]
