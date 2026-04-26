import type { WCProduct, WCCategory } from '@/types/woocommerce'

export const mockCategories: WCCategory[] = [
  { id: 1, name: 'Power Tools',      slug: 'power-tools',            parent: 0, description: 'Professional and DIY power tools for every job.', image: null, count: 12 },
  { id: 2, name: 'Hand Tools',       slug: 'hand-tools-tool-sets',   parent: 0, description: 'Quality hand tools and complete tool sets.',        image: null, count: 8  },
  { id: 3, name: 'Solar & Lighting', slug: 'solar-lighting',         parent: 0, description: 'Solar lights and off-grid lighting solutions.',      image: null, count: 5  },
  { id: 4, name: 'Security & CCTV',  slug: 'security-surveillance',  parent: 0, description: 'CCTV cameras and surveillance systems.',             image: null, count: 6  },
  { id: 5, name: 'Home & Outdoor',   slug: 'home-outdoor-equipment', parent: 0, description: 'Home appliances and outdoor equipment.',             image: null, count: 9  },
]

export const mockProducts: WCProduct[] = [
  {
    id: 1,
    name: 'Bosch GSB 13 RE Impact Drill 600W',
    slug: 'bosch-gsb-13-re-impact-drill',
    status: 'publish',
    price: '8500',
    regular_price: '10200',
    sale_price: '8500',
    on_sale: true,
    stock_status: 'instock',
    stock_quantity: 14,
    short_description: 'Professional impact drill with 600W motor, 13mm chuck, variable speed and reverse.',
    description: 'The Bosch GSB 13 RE is built for demanding drilling work in wood, metal, and masonry.',
    images: [{ id: 1, src: '/vercel.svg', alt: 'Bosch Impact Drill' }],
    categories: [{ id: 1, name: 'Power Tools', slug: 'power-tools' }],
    attributes: [
      { id: 1, name: 'Brand',   options: ['Bosch'] },
      { id: 2, name: 'Power',   options: ['600W']  },
      { id: 3, name: 'Voltage', options: ['220V']  },
    ],
  },
  {
    id: 2,
    name: 'Makita GA4534 Angle Grinder 4½"',
    slug: 'makita-ga4534-angle-grinder',
    status: 'publish',
    price: '6200',
    regular_price: '6200',
    sale_price: '',
    on_sale: false,
    stock_status: 'instock',
    stock_quantity: 8,
    short_description: 'Compact and powerful 840W angle grinder for cutting and grinding.',
    description: 'The Makita GA4534 delivers 11,000 RPM for fast, efficient grinding and cutting.',
    images: [{ id: 2, src: '/vercel.svg', alt: 'Makita Angle Grinder' }],
    categories: [{ id: 1, name: 'Power Tools', slug: 'power-tools' }],
    attributes: [
      { id: 1, name: 'Brand',     options: ['Makita'] },
      { id: 2, name: 'Power',     options: ['840W']   },
      { id: 3, name: 'Disc Size', options: ['4½"']    },
    ],
  },
  {
    id: 3,
    name: 'Dewalt DCS391 Circular Saw 165mm',
    slug: 'dewalt-dcs391-circular-saw',
    status: 'publish',
    price: '18500',
    regular_price: '21000',
    sale_price: '18500',
    on_sale: true,
    stock_status: 'instock',
    stock_quantity: 3,
    short_description: 'Cordless circular saw with 165mm blade, 0–50° bevel capacity.',
    description: 'The DCS391 delivers the power and performance of a corded saw in a cordless design.',
    images: [{ id: 3, src: '/vercel.svg', alt: 'Dewalt Circular Saw' }],
    categories: [{ id: 1, name: 'Power Tools', slug: 'power-tools' }],
    attributes: [
      { id: 1, name: 'Brand',      options: ['Dewalt'] },
      { id: 2, name: 'Blade Size', options: ['165mm']  },
      { id: 3, name: 'Cord Type',  options: ['Cordless'] },
    ],
  },
  {
    id: 4,
    name: 'Ingco 108-Piece Socket Wrench Set',
    slug: 'ingco-108-piece-socket-wrench-set',
    status: 'publish',
    price: '5800',
    regular_price: '5800',
    sale_price: '',
    on_sale: false,
    stock_status: 'instock',
    stock_quantity: 20,
    short_description: '108-piece metric and imperial socket set in blow-mold case.',
    description: 'Chrome vanadium steel construction for durability. Includes 1/4", 3/8" and 1/2" drive sockets.',
    images: [{ id: 4, src: '/vercel.svg', alt: 'Ingco Socket Set' }],
    categories: [{ id: 2, name: 'Hand Tools', slug: 'hand-tools-tool-sets' }],
    attributes: [
      { id: 1, name: 'Brand',       options: ['Ingco'] },
      { id: 2, name: 'Piece Count', options: ['108']   },
      { id: 3, name: 'Material',    options: ['Chrome Vanadium'] },
    ],
  },
  {
    id: 5,
    name: 'Sayona 100W Solar Street Light',
    slug: 'sayona-100w-solar-street-light',
    status: 'publish',
    price: '14500',
    regular_price: '14500',
    sale_price: '',
    on_sale: false,
    stock_status: 'instock',
    stock_quantity: 11,
    short_description: 'All-in-one solar street light with motion sensor and IP65 rating.',
    description: 'Delivers 8000lm of cool white light. Built-in 20Ah battery provides up to 12 hours of illumination.',
    images: [{ id: 5, src: '/vercel.svg', alt: 'Sayona Solar Light' }],
    categories: [{ id: 3, name: 'Solar & Lighting', slug: 'solar-lighting' }],
    attributes: [
      { id: 1, name: 'Brand',         options: ['Sayona'] },
      { id: 2, name: 'Wattage',       options: ['100W']   },
      { id: 3, name: 'Motion Sensor', options: ['Yes']    },
    ],
  },
  {
    id: 6,
    name: 'Hikvision 4MP Dome IP Camera',
    slug: 'hikvision-4mp-dome-ip-camera',
    status: 'publish',
    price: '9800',
    regular_price: '9800',
    sale_price: '',
    on_sale: false,
    stock_status: 'outofstock',
    stock_quantity: 0,
    short_description: '4MP AcuSense dome camera with 30m night vision and IP66 rating.',
    description: 'H.265+ compression, PoE powered, compatible with Hikvision NVR systems.',
    images: [{ id: 6, src: '/vercel.svg', alt: 'Hikvision Dome Camera' }],
    categories: [{ id: 4, name: 'Security & CCTV', slug: 'security-surveillance' }],
    attributes: [
      { id: 1, name: 'Brand',       options: ['Hikvision'] },
      { id: 2, name: 'Resolution',  options: ['4MP']       },
      { id: 3, name: 'Night Vision', options: ['30m']      },
    ],
  },
  {
    id: 7,
    name: 'Ramtons 2000W Oil-Filled Radiator',
    slug: 'ramtons-2000w-oil-filled-radiator',
    status: 'publish',
    price: '7200',
    regular_price: '8500',
    sale_price: '7200',
    on_sale: true,
    stock_status: 'instock',
    stock_quantity: 6,
    short_description: '9-fin oil-filled radiator with thermostat and overheat protection.',
    description: 'Silent, efficient heating for rooms up to 25m². Castor wheels for easy movement.',
    images: [{ id: 7, src: '/vercel.svg', alt: 'Ramtons Heater' }],
    categories: [{ id: 5, name: 'Home & Outdoor', slug: 'home-outdoor-equipment' }],
    attributes: [
      { id: 1, name: 'Brand', options: ['Ramtons'] },
      { id: 2, name: 'Power', options: ['2000W']   },
      { id: 3, name: 'Fins',  options: ['9']       },
    ],
  },
  {
    id: 8,
    name: 'Milwaukee M18 Impact Wrench',
    slug: 'milwaukee-m18-impact-wrench',
    status: 'publish',
    price: '32000',
    regular_price: '32000',
    sale_price: '',
    on_sale: false,
    stock_status: 'instock',
    stock_quantity: 4,
    short_description: 'Cordless 1/2" impact wrench with 881Nm torque on 18V platform.',
    description: 'The Milwaukee M18 FUEL delivers the power and durability professionals demand.',
    images: [{ id: 8, src: '/vercel.svg', alt: 'Milwaukee Impact Wrench' }],
    categories: [{ id: 1, name: 'Power Tools', slug: 'power-tools' }],
    attributes: [
      { id: 1, name: 'Brand',     options: ['Milwaukee'] },
      { id: 2, name: 'Torque',    options: ['881Nm']     },
      { id: 3, name: 'Cord Type', options: ['Cordless']  },
    ],
  },
]

// Helper functions that mirror the woocommerce.ts API
export function getMockCategories() {
  return mockCategories
}

export function getMockProductsByCategory(slug: string) {
  return mockProducts.filter(p =>
    p.categories.some(c => c.slug === slug)
  )
}

export function getMockProductBySlug(slug: string) {
  return mockProducts.find(p => p.slug === slug) ?? null
}

export function getMockFeaturedProducts(limit = 8) {
  return mockProducts.slice(0, limit)
}