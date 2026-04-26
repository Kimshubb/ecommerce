export const mockCategories = [
  { id: 1, name: "Power Tools",     slug: "power-tools",            count: 12, description: "Professional and DIY power tools for every job. Drills, grinders, saws and more." },
  { id: 2, name: "Hand Tools",      slug: "hand-tools-tool-sets",   count: 8,  description: "Quality hand tools and complete tool sets for mechanics and home use." },
  { id: 3, name: "Solar Lighting",  slug: "solar-lighting",         count: 5,  description: "Solar garden lights, street lights, flood lights and complete solar kits." },
  { id: 4, name: "Security",        slug: "security-surveillance",  count: 6,  description: "CCTV cameras and surveillance systems for homes and businesses." },
  { id: 5, name: "Home Equipment",  slug: "home-outdoor-equipment", count: 9,  description: "Room heaters, hedge trimmers, cable reels and outdoor equipment." },
]

export const mockProducts = [
  {
    id: 1,
    name: "Bosch GSB 13 RE Impact Drill 600W",
    slug: "bosch-gsb-13-re-impact-drill",
    price: "8500",
    regular_price: "10200",
    sale_price: "8500",
    on_sale: true,
    stock_status: "instock" as const,
    stock_quantity: 12,
    short_description: "Variable speed impact drill with 13mm chuck. Ideal for wood, metal and masonry.",
    description: "The Bosch GSB 13 RE is a reliable impact drill for professional and home use.",
    images: [
      { id: 1, src: "/products/handtools/drill-1.jpg", alt: "Bosch GSB 13 RE Impact Drill" },
      { id: 2, src: "/products/handtools/drill2.jpg", alt: "Bosch Drill Side View" },
    ],
    categories: [{ id: 1, name: "Power Tools", slug: "power-tools" }],
    attributes: [{ id: 1, name: "Brand", options: ["Bosch"] }],
  },
  {
    id: 2,
    name: "Makita GA4534 Angle Grinder 4½\"",
    slug: "makita-ga4534-angle-grinder",
    price: "6200",
    regular_price: "6200",
    sale_price: "",
    on_sale: false,
    stock_status: "instock" as const,
    stock_quantity: 7,
    short_description: "840W angle grinder with 115mm disc. Compact and powerful.",
    description: "The Makita GA4534 is built for heavy-duty grinding and cutting tasks.",
    images: [{ id: 3, src: "/products/power-tools/grinder1.jpg", alt: "Makita Angle Grinder" },
            { id: 4, src: "/products/power-tools/grinder2.jpg", alt: "Makita Grinder Side View" }],
    categories: [{ id: 1, name: "Power Tools", slug: "power-tools" }],
    attributes: [{ id: 1, name: "Brand", options: ["Makita"] }],
  },
  {
    id: 3,
    name: "Sayona 100W Solar Street Light",
    slug: "sayona-100w-solar-street-light",
    price: "14500",
    regular_price: "14500",
    sale_price: "",
    on_sale: false,
    stock_status: "instock" as const,
    stock_quantity: 4,
    short_description: "All-in-one solar street light with motion sensor and IP65 rating.",
    description: "Complete solar street lighting solution for roads, estates and compounds.",
    images: [{ id: 5, src: "/products/solar/street-light2.jpg", alt: "Sayona Solar Street Light"
              }, { id: 6, src: "/products/solar/street-light.jpg", alt: "Sayona Street Light Side View" }],
    categories: [{ id: 3, name: "Solar Lighting", slug: "solar-lighting" }],
    attributes: [{ id: 1, name: "Brand", options: ["Sayona"] }],
  },
  {
    id: 4,
    name: "Hikvision 4MP Dome IP Camera",
    slug: "hikvision-4mp-dome-camera",
    price: "9800",
    regular_price: "9800",
    sale_price: "",
    on_sale: false,
    stock_status: "instock" as const,
    stock_quantity: 2,
    short_description: "4MP AcuSense dome camera with 30m night vision and IP66 rating.",
    description: "Professional IP dome camera for indoor and outdoor surveillance.",
    images: [{ id: 7, src: "/products/solar/cctv.jpg", alt: "Hikvision Dome Camera" },

    ],
    categories: [{ id: 4, name: "Security", slug: "security-surveillance" }],
    attributes: [{ id: 1, name: "Brand", options: ["Hikvision"] }],
  },
  {
    id: 5,
    name: "Ingco 108-Piece Socket Wrench Set",
    slug: "ingco-108-piece-socket-set",
    price: "7200",
    regular_price: "8500",
    sale_price: "7200",
    on_sale: true,
    stock_status: "instock" as const,
    stock_quantity: 6,
    short_description: "Chrome vanadium socket set, metric and imperial, with blow mold case.",
    description: "Complete professional socket wrench set for automotive and mechanical work.",
    images: [{ id: 8, src: "/products/power-tools/wrench-set-1.jpg", alt: "Ingco Socket Set" },
              { id: 9, src: "/products/power-tools/wrench-set2.jpg", alt: "Ingco Socket Set Open" }
    ],
    categories: [{ id: 2, name: "Hand Tools", slug: "hand-tools-tool-sets" }],
    attributes: [{ id: 1, name: "Brand", options: ["Ingco"] }],
  },
  {
    id: 6,
    name: "Dewalt DCS391 Circular Saw 165mm",
    slug: "dewalt-dcs391-circular-saw",
    price: "18500",
    regular_price: "18500",
    sale_price: "",
    on_sale: false,
    stock_status: "outofstock" as const,
    stock_quantity: 0,
    short_description: "20V cordless circular saw with 165mm blade and laser guide.",
    description: "Professional cordless circular saw for wood and metal cutting.",
    images: [{ id: 10, src: "/products/power-tools/circular-saw-1.jpg", alt: "Dewalt Circular Saw" },
              { id: 11, src: "/products/power-tools/circular-saw2.jpg", alt: "Dewalt Circular Saw Side View" }
    ],
    categories: [{ id: 1, name: "Power Tools", slug: "power-tools" }],
    attributes: [{ id: 1, name: "Brand", options: ["Dewalt"] }],
  },
  {
    id: 7,
    name: "Ramtons 2000W Oil-Filled Radiator",
    slug: "ramtons-2000w-oil-radiator",
    price: "8900",
    regular_price: "8900",
    sale_price: "",
    on_sale: false,
    stock_status: "instock" as const,
    stock_quantity: 9,
    short_description: "9-fin oil-filled radiator with thermostat and castor wheels.",
    description: "Efficient room heater for home and office use in Kenya.",
    images: [{ id: 12, src: "/products/home-equipment/heater.jpg", alt: "Ramtons Oil Radiator" }],
    categories: [{ id: 5, name: "Home Equipment", slug: "home-outdoor-equipment" }],
    attributes: [{ id: 1, name: "Brand", options: ["Ramtons"] }],
  },
  {
    id: 8,
    name: "Oraimo Solar Garden Light 6-Pack",
    slug: "oraimo-solar-garden-light-6pack",
    price: "3200",
    regular_price: "3200",
    sale_price: "",
    on_sale: false,
    stock_status: "instock" as const,
    stock_quantity: 15,
    short_description: "Waterproof solar pathway lights, auto on/off, IP67 rated.",
    description: "Decorative solar garden lights for pathways and compounds.",
    images: [{ id: 13, src: "/products/solar/garden-light1.jpg", alt: "Oraimo Solar Garden Lights" },
              { id: 14, src: "/products/solar/garden-light2.jpg", alt: "Oraimo Solar Garden Lights Side View" }
    ],
    categories: [{ id: 3, name: "Solar Lighting", slug: "solar-lighting" }],
    attributes: [{ id: 1, name: "Brand", options: ["Oraimo"] }],
  },
  {
  id: 9,
  name: "Electric Planer",
  slug: "electric-planer",
  price: "11200",
  regular_price: "11200",
  sale_price: "",
  on_sale: false,
  stock_status: "instock" as const,
  stock_quantity: 6,
  short_description: "High-speed electric planer for smooth wood finishing.",
  description: "Ideal for carpentry and furniture work. Provides precise and clean finishes.",
  images: [
    { id: 15, src: "/products/power-tools/planer-1.jpg", alt: "Electric Planer" },
    { id: 16, src: "/products/power-tools/planer-2.jpg", alt: "Electric Planer 2" },
  ],
  categories: [{ id: 3, name: "Power Tools", slug: "power-tools" }],
  attributes: [{ id: 1, name: "Type", options: ["Planer"] }],
},

{
  id: 10,
  name: "Jigsaw Machine",
  slug: "jigsaw-machine",
  price: "7800",
  regular_price: "7800",
  sale_price: "",
  on_sale: false,
  stock_status: "instock" as const,
  stock_quantity: 5,
  short_description: "Compact jigsaw for curved and straight cuts.",
  description: "Perfect for detailed woodwork and DIY cutting tasks.",
  images: [
    { id: 17, src: "/products/power-tools/jig-saw1.jpg", alt: "Jigsaw" },
    { id: 18, src: "/products/power-tools/jig-saw2.jpg", alt: "Jigsaw 2" },
  ],
  categories: [{ id: 3, name: "Power Tools", slug: "power-tools" }],
  attributes: [{ id: 1, name: "Type", options: ["Jigsaw"] }],
},

{
  id: 11,
  name: "Router Machine",
  slug: "router-machine",
  price: "13400",
  regular_price: "13400",
  sale_price: "",
  on_sale: false,
  stock_status: "instock" as const,
  stock_quantity: 4,
  short_description: "Precision wood router for edges and grooves.",
  description: "Used for shaping edges, cutting grooves, and decorative finishes.",
  images: [
    { id: 19, src: "/products/power-tools/router.jpg", alt: "Router" },
    { id: 20, src: "/products/power-tools/router-2.webp", alt: "Router 2" },
  ],
  categories: [{ id: 3, name: "Power Tools", slug: "power-tools" }],
  attributes: [{ id: 1, name: "Type", options: ["Router"] }],
},

{
  id: 12,
  name: "Nail Gun",
  slug: "nail-gun",
  price: "9600",
  regular_price: "9600",
  sale_price: "",
  on_sale: false,
  stock_status: "instock" as const,
  stock_quantity: 3,
  short_description: "Heavy-duty nail gun for construction work.",
  description: "Efficient tool for fastening wood and framing projects.",
  images: [
    { id: 21, src: "/products/handtools/nail-gun1.jpg", alt: "Nail Gun" },
    { id: 22, src: "/products/handtools/nail-gun2.jpg", alt: "Nail Gun 2" },
  ],
  categories: [{ id: 2, name: "Hand Tools", slug: "hand-tools" }],
  attributes: [{ id: 1, name: "Type", options: ["Nail Gun"] }],
},

{
  id: 13,
  name: "Screwdriver Set",
  slug: "screwdriver-set",
  price: "2500",
  regular_price: "3200",
  sale_price: "2500",
  on_sale: true,
  stock_status: "instock" as const,
  stock_quantity: 10,
  short_description: "Multi-piece screwdriver set for everyday use.",
  description: "Includes flathead and Phillips screwdrivers for home and professional use.",
  images: [
    { id: 23, src: "/products/handtools/screw-drivers-set-1.jpg", alt: "Screwdriver Set" },
    { id: 24, src: "/products/handtools/screw-bit-set2.jpg", alt: "Screw Bits" },
  ],
  categories: [{ id: 2, name: "Hand Tools", slug: "hand-tools" }],
  attributes: [{ id: 1, name: "Type", options: ["Screwdrivers"] }],
},
]

// Helper — filter products by category slug
export function getProductsBySlug(categorySlug: string) {
  return mockProducts.filter(p =>
    p.categories.some(c => c.slug === categorySlug)
  )
}

// Helper — get category by slug
export function getCategoryBySlug(slug: string) {
  return mockCategories.find(c => c.slug === slug) ?? null
}

// Used by [category]/[slug]/page.tsx
export function getMockCategories() {
  return mockCategories
}
export function getMockProductBySlug(slug: string) {
  return mockProducts.find(p => p.slug === slug) ?? null
}
export function getMockProductsByCategory(slug: string) {
  return mockProducts.filter(p =>
    p.categories.some(c => c.slug === slug)
  )
}
export function getMockFeaturedProducts(limit = 8) {
  return mockProducts.slice(0, limit)
}