export const siteConfig = {
  name: "B TECH B,HAM LTD",
  shortName: "B TECH B'HAM",
  tagline: "UK Wholesale Hardware, Paints, Glazing & Non-Specialised Trade",
  description:
    "B TECH B,HAM LTD supplies commercial builders, contractors, decorators, and trade resellers across the UK with bulk hardware, paints, glazing materials, and general non-specialised wholesale stock from Cannock, Staffordshire.",
  companyNumber: "14398678",
  sicCode: "46900 · 47520 · 96090",
  sicDescription:
    "Non-specialised wholesale trade; Hardware, paints & glass retail/trade; Commercial support activities",
  sicEntries: [
    {
      code: "46900",
      label: "Non-specialised wholesale trade",
    },
    {
      code: "47520",
      label: "Sale of hardware, paints and glass in specialised stores",
    },
    {
      code: "96090",
      label: "Other service activities not elsewhere classified",
    },
  ],
  address: {
    street: "47/51 Walsall Road",
    city: "Cannock",
    region: "Staffordshire",
    country: "England",
    postcode: "WS11 0HP",
    full: "47/51 Walsall Road, Cannock, England, WS11 0HP",
  },
  contact: {
    phone: "",
    email: "",
    hours: "Monday – Friday · 07:30 – 17:30 GMT | Saturday Trade Counter · 08:00 – 13:00",
  },
} as const

export const navLinks = [
  { label: "Overview", href: "/" },
  { label: "Trade Catalogue", href: "/products" },
  { label: "Wholesale Divisions", href: "/trade-departments" },
  { label: "Company & Yard", href: "/company" },
  { label: "Trade Account", href: "/trade-account" },
] as const
