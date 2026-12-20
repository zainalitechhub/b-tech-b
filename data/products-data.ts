export type BTechCategory =
  | "hardware-fixings"
  | "paints-coatings"
  | "glazing-glass"
  | "wholesale-bulk"

export interface BTechProduct {
  id: string
  sku: string
  sicCode: string
  name: string
  category: BTechCategory
  categoryLabel: string
  packFormat: string
  moqUnits: number
  palletTier: string
  availability: "In Stock" | "Pallet Lot" | "Order to Spec"
  handlingClass: string
  image: string
  imageAlt: string
  description: string
  specs: string[]
}

export const btechCategoryTabs: {
  id: "all" | BTechCategory
  label: string
  sic: string
}[] = [
  { id: "all", label: "All Trade Lines", sic: "SIC 46900 · 47520" },
  {
    id: "hardware-fixings",
    label: "Hardware & Fixings",
    sic: "SIC 47520",
  },
  {
    id: "paints-coatings",
    label: "Paints & Coatings",
    sic: "SIC 47520",
  },
  {
    id: "glazing-glass",
    label: "Glazing & Flat Glass",
    sic: "SIC 47520",
  },
  {
    id: "wholesale-bulk",
    label: "Non-Specialised Bulk & PPE",
    sic: "SIC 46900",
  },
]

export const btechProducts: BTechProduct[] = [
  {
    id: "btech-hw-001",
    sku: "BT-FIX-405",
    sicCode: "SIC 47520",
    name: "Zinc-Plated Woodscrew Trade Master Case",
    category: "hardware-fixings",
    categoryLabel: "Hardware & Fixings",
    packFormat: "12× Boxes of 200 pcs (Pozi CSK)",
    moqUnits: 5,
    palletTier: "40 Master Cases / UK Pallet",
    availability: "In Stock",
    handlingClass: "Standard Carton Racking",
    image:
      "https://images.unsplash.com/photo-1562936291-bfe45093d49c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Bulk zinc steel commercial woodscrews sorted in trade box",
    description:
      "Double-countersunk yellow zinc-passivated timber screws supplied in barcoded trade counter outer boxes for joinery and retail restock.",
    specs: [
      "Assorted 4.0×30mm to 5.0×80mm trade sizing",
      "Deep Pozi recess to resist cam-out on impact drivers",
      "Retail-ready rigid inner tubs per master carton",
    ],
  },
  {
    id: "btech-hw-002",
    sku: "BT-TOL-218",
    sicCode: "SIC 47520",
    name: "Heavy-Duty Workshop Tool & Drill Bit Assortment",
    category: "hardware-fixings",
    categoryLabel: "Hardware & Fixings",
    packFormat: "6× Contractor Carry Cases / Carton",
    moqUnits: 3,
    palletTier: "24 Cartons / Half-Pallet",
    availability: "In Stock",
    handlingClass: "Boxed Hardware Shelf",
    image:
      "https://images.unsplash.com/photo-1546827209-a218e99fdbe9?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Commercial power drill and workshop fasteners on trade bench",
    description:
      "High-speed masonry and HSS twist bit sets alongside workshop driver kits curated for site maintenance contractors and ironmongers.",
    specs: [
      "DIN-standard chrome vanadium sockets & bits",
      "Heavy latch moulded storage cases",
      "Direct counter replenishment outer packaging",
    ],
  },
  {
    id: "btech-hw-003",
    sku: "BT-IRN-312",
    sicCode: "SIC 47520",
    name: "Galvanised Joist Hanger & Builder Hardware Bulk Pack",
    category: "hardware-fixings",
    categoryLabel: "Hardware & Fixings",
    packFormat: "Box of 50 Brackets / Strap Ties",
    moqUnits: 4,
    palletTier: "36 Boxes / Timber Yard Pallet",
    availability: "In Stock",
    handlingClass: "Heavy Ironmongery Pallet",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Steel workshop tools, wrenches and architectural hardware",
    description:
      "Structural galvanised angle brackets, frame straps, and heavy butt hinges boxed cleanly for timber merchants and site framing crews.",
    specs: [
      "Hot-dip & pre-galvanised structural corrosion protection",
      "Consistent punch hole alignment for 30mm twist nails",
      "Barcoded contractor box labels on every outer",
    ],
  },
  {
    id: "btech-pt-001",
    sku: "BT-PNT-101",
    sicCode: "SIC 47520",
    name: "Contract Matt Interior Emulsion 10L Trade Tub (White)",
    category: "paints-coatings",
    categoryLabel: "Paints & Coatings",
    packFormat: "36× 10L Sealed Tubs / Full Pallet",
    moqUnits: 12,
    palletTier: "36 Tubs / Banded Coat Pallet",
    availability: "In Stock",
    handlingClass: "Frost-Protected Coat Bay",
    image:
      "https://images.unsplash.com/photo-1673297821205-e0575bbc2ab7?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Open trade tin of architectural white emulsion with paint brush",
    description:
      "High-opacity breathable contract matt formulated for new plasterwork, commercial fit-outs, and rapid multi-coat project turnarounds.",
    specs: [
      "Low-VOC water-based wipeable trade formulation",
      "Coverage approx. 12–14m² per litre on sealed walls",
      "Clip-sealed metal handle buckets stacked cleanly on pallets",
    ],
  },
  {
    id: "btech-pt-002",
    sku: "BT-PNT-209",
    sicCode: "SIC 47520",
    name: "Smooth Exterior Masonry Coating 5L × 4 Case Pack",
    category: "paints-coatings",
    categoryLabel: "Paints & Coatings",
    packFormat: "Boxed 4× 5L Weatherproof Tubs",
    moqUnits: 6,
    palletTier: "24 Cases (96 Tubs) / UK Pallet",
    availability: "In Stock",
    handlingClass: "Sealed Liquid Case Bay",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Trade decorator applying smooth architectural coating with roller",
    description:
      "Weather-resistant textured & smooth exterior render coating with anti-fungal shield, packed in sturdy 4-tub wholesale trade cartons.",
    specs: [
      "Reinforced UV colour retention & rain-repellent resin",
      "Available in Magnolia, Brilliant White & Graphite Grey",
      "Heavy corrugated divider cartons prevent transit denting",
    ],
  },
  {
    id: "btech-pt-003",
    sku: "BT-DEC-115",
    sicCode: "SIC 47520",
    name: "Trade Decorating Rollers, Frames & Masking Bundle",
    category: "paints-coatings",
    categoryLabel: "Paints & Coatings",
    packFormat: "20× Sleeves + 10× 9-Inch Frames / Carton",
    moqUnits: 4,
    palletTier: "30 Cartons / Merchandising Pallet",
    availability: "In Stock",
    handlingClass: "Dry Decorating Consumables",
    image:
      "https://images.unsplash.com/photo-1581079289196-67865ea83118?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Paint swatches, decorating brushes and coating tins prepared for trade",
    description:
      "Lint-free woven polyamide roller refills, steel cage frames, and sharp-edge UV decorating tapes bundled for decorating centres.",
    specs: [
      "Medium-pile sleeves compatible with standard 1.75\" cores",
      "Bulk multi-roll masking sleeves included per box",
      "Compact shelf-ready outer boxes",
    ],
  },
  {
    id: "btech-gl-001",
    sku: "BT-GLZ-502",
    sicCode: "SIC 47520",
    name: "Architectural Window Hardware & Casement Stay Set",
    category: "glazing-glass",
    categoryLabel: "Glazing & Flat Glass",
    packFormat: "25× Lock & Hinge Pairs / Trade Outer",
    moqUnits: 4,
    palletTier: "48 Outers / Stillage Crate",
    availability: "In Stock",
    handlingClass: "Glazing Ironmongery Shelf",
    image:
      "https://images.unsplash.com/photo-1564327481459-8bcd5561cf86?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Close-up of architectural metal-framed glazed window unit and latches",
    description:
      "Stainless steel friction stays, espagnolette handles, and heavy-duty window catches boxed for uPVC, aluminium, and timber fabricators.",
    specs: [
      "BS EN corrosion tested Grade 304 stainless tracks",
      "Side-hung and top-hung opening geometries stocked",
      "Includes matching fastener packs & strike plates",
    ],
  },
  {
    id: "btech-gl-002",
    sku: "BT-GLZ-614",
    sicCode: "SIC 47520",
    name: "Neutral Cure Perimeter Glazing Silicone 310ml (Box of 25)",
    category: "glazing-glass",
    categoryLabel: "Glazing & Flat Glass",
    packFormat: "25× 310ml Foil Cartridges / Case",
    moqUnits: 6,
    palletTier: "60 Cases / Pallet",
    availability: "In Stock",
    handlingClass: "Temperature-Controlled Sealant Bay",
    image:
      "https://images.unsplash.com/photo-1621831337128-35676ca30868?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Modern commercial building facade with clean architectural glass panels",
    description:
      "Low-modulus neutral cure glazing and frame perimeter sealant compatible with coated glass, powder-coated aluminium, and uPVC frames.",
    specs: [
      "Non-staining formula on architectural trim & stone",
      "White, Translucent Clear & Anthracite RAL 7016 stocked",
      "Nozzle-included wholesale 25-tube carton",
    ],
  },
  {
    id: "btech-gl-003",
    sku: "BT-GLZ-708",
    sicCode: "SIC 47520",
    name: "Flat Glass Glazing Packers, Security Tape & Wedges Bulk",
    category: "glazing-glass",
    categoryLabel: "Glazing & Flat Glass",
    packFormat: "5,000× Colour-Coded Packers / Trade Tub",
    moqUnits: 5,
    palletTier: "40 Bulk Tubs / Pallet",
    availability: "Order to Spec",
    handlingClass: "Glazing Installation Consumables",
    image:
      "https://images.unsplash.com/photo-1574073285276-2793c8aaf369?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Glazing workshop glass preparation and sealed edge detailing",
    description:
      "Colour-coded polypropylene toe-and-heel glazing bridge packers, double-sided security glazing tape reels, and suction lifter consumables.",
    specs: [
      "1mm to 6mm balanced compression bridge packers",
      "32mm wide width prevents edge seal pressure points",
      "Heavy trade grab-bucket packaging",
    ],
  },
  {
    id: "btech-wh-001",
    sku: "BT-WHL-801",
    sicCode: "SIC 46900",
    name: "Mixed Non-Specialised Wholesale Merchant Pallet Lot",
    category: "wholesale-bulk",
    categoryLabel: "Non-Specialised Bulk & PPE",
    packFormat: "Mixed-SKU 1200×1000mm UK Standard Pallet",
    moqUnits: 1,
    palletTier: "1 to 26 Full Pallets / Artic Dispatch",
    availability: "Pallet Lot",
    handlingClass: "Cannock High-Bay Pallet Yard",
    image:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Stacked wholesale cartons and wrapped pallets inside trade depot",
    description:
      "Custom-consolidated wholesale trade pallets blending hardware outers, utility goods, fasteners, and fast-turning general stock lines.",
    specs: [
      "Customisable SKU mix under single VAT invoice",
      "Double-strapped and black-wrap export/road protection",
      "Collected from Walsall Road WS11 0HP or UK road haulage",
    ],
  },
  {
    id: "btech-wh-002",
    sku: "BT-PPE-904",
    sicCode: "SIC 46900",
    name: "Site PPE Bundle: EN397 Hard Hats, Gloves & Hi-Vis",
    category: "wholesale-bulk",
    categoryLabel: "Non-Specialised Bulk & PPE",
    packFormat: "20× Worker Compliance Kits / Carton",
    moqUnits: 5,
    palletTier: "24 Cartons / Bulk Site Pallet",
    availability: "In Stock",
    handlingClass: "Clean Safety Goods Racking",
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Site contractor wearing protective safety helmet and hi-vis workwear",
    description:
      "High-visibility waistcoats, ventilated hard hats, and nitrile grip gloves bulk-packed for building sites, logistics yards, and resellers.",
    specs: [
      "BS EN ISO 20471 Class 2 hi-vis compliance",
      "Cut-resistant dipped palm work gloves in 12-pair bundles",
      "Quick replenishment for site welfare cabins",
    ],
  },
  {
    id: "btech-wh-003",
    sku: "BT-PPE-919",
    sicCode: "SIC 46900",
    name: "Steel Toe Site Footwear & Heavy Utility Carton",
    category: "wholesale-bulk",
    categoryLabel: "Non-Specialised Bulk & PPE",
    packFormat: "10× Mixed UK Size Pairs (7–12) / Carton",
    moqUnits: 3,
    palletTier: "20 Master Cartons / Pallet",
    availability: "In Stock",
    handlingClass: "Dry Wholesale Goods Yard",
    image:
      "https://images.unsplash.com/photo-1567954970774-58d6aa6c50dc?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Heavy leather work boots and site protective hardware gear",
    description:
      "Oil-resistant outsole S3 steel toe dealer & lace-up safety boots plus heavy site utility consumables packed in balanced size runs.",
    specs: [
      "200J steel toe cap & steel midsole penetration plate",
      "Balanced commercial UK 7–12 size ratios",
      "Individually boxed pairs inside reinforced outer master",
    ],
  },
]
