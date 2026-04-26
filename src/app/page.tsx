// src/app/page.tsx
import Link from 'next/link'
import { ProductCard } from '@/components/product/ProductCard'
import { ArrowRight, Zap, ShieldCheck, Truck, Headphones } from 'lucide-react'
import { mockCategories, mockProducts } from '@/lib/mock-data'

export const revalidate = 600

const CATEGORY_ICONS: Record<string, string> = {
  'power-tools':            '⚡',
  'hand-tools-tool-sets':   '🔧',
  'solar-lighting':         '☀️',
  'security-surveillance':  '🔒',
  'home-outdoor-equipment': '🏠',
}

const TRUST = [
  { icon: Truck,       title: 'Fast delivery',     sub: 'Nairobi same day' },
  { icon: ShieldCheck, title: 'Genuine products',  sub: 'Authorised dealers' },
  { icon: Zap,         title: 'Warranty included', sub: 'On all products' },
  { icon: Headphones,  title: 'Expert support',    sub: '7 days a week' },
]

export default function HomePage() {
  const categories = mockCategories
  const products = mockProducts

  return (
    <div>

      {/* Hero Section */}
      <section className="bg-brand-primary">
        <div className="max-w-7xl mx-auto px-4 py-10 md:py-16 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <p className="text-brand-muted text-xs font-bold uppercase tracking-widest mb-3">
              Kenya's tool specialist
            </p>
            <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight mb-4">
              Professional tools<br />
              <span className="text-brand-light">for every job</span>
            </h1>
            <p className="text-brand-muted text-sm md:text-base mb-6 max-w-md">
              Drills, grinders, solar lights, CCTV cameras and more.
              Fast delivery across Kenya.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/power-tools" className="btn-dark px-6 py-3 text-sm">
                Shop now
              </Link>
              <Link href="/solar-lighting"
                className="border border-brand-light text-brand-light
                           hover:bg-brand-dark px-6 py-3 rounded-md text-sm
                           font-semibold transition-colors">
                Solar products
              </Link>
            </div>
          </div>
          <div className="flex-shrink-0 bg-brand-dark/30 rounded-xl w-full md:w-80 h-48 md:h-64 flex items-center justify-center text-6xl">
            <img
                src="homepage.png"
                alt="Product"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Shop by category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {categories.map(cat => (
            <Link key={cat.id} href={`/${cat.slug}`}
              className="card flex flex-col items-center p-4 hover:shadow-md hover:border-brand-primary transition-all duration-200 group">
              <span className="text-3xl mb-2">
                {CATEGORY_ICONS[cat.slug] ?? '🛒'}
              </span>
              <span className="text-xs font-semibold text-gray-900 text-center group-hover:text-brand-primary transition-colors">
                {cat.name}
              </span>
              {cat.count > 0 && (
                <span className="text-xs text-gray-400 mt-0.5">
                  {cat.count} products
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Featured products</h2>
          <Link href="/power-tools"
            className="text-sm text-brand-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {products.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-sm">No products yet — add some in WooCommerce.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promo Banners */}
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-brand-dark rounded-xl p-6 text-white">
            <p className="text-brand-muted text-xs font-bold uppercase tracking-wider mb-2">
              Trade professionals
            </p>
            <h3 className="text-xl font-bold mb-2">Bulk orders & trade pricing</h3>
            <p className="text-brand-muted text-sm mb-4">
              Special rates for contractors, electricians & hardware shops
            </p>
            <Link href="/contact"
              className="inline-block bg-white text-brand-dark font-bold text-sm px-5 py-2 rounded-md hover:bg-brand-light transition-colors">
              Get a quote
            </Link>
          </div>
          <div className="bg-brand-primary rounded-xl p-6 text-white">
            <p className="text-brand-light text-xs font-bold uppercase tracking-wider mb-2">
              Solar solutions
            </p>
            <h3 className="text-xl font-bold mb-2">Off-grid & home solar kits</h3>
            <p className="text-brand-light text-sm mb-4">
              Complete kits for rural homes, estates & commercial properties
            </p>
            <Link href="/solar-lighting"
              className="inline-block bg-white text-brand-primary font-bold text-sm px-5 py-2 rounded-md hover:bg-brand-light transition-colors">
              Shop solar
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="card">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-100">
            {TRUST.map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex flex-col items-center text-center p-5 gap-2">
                <Icon size={22} className="text-brand-primary" />
                <p className="text-sm font-semibold text-gray-900">{title}</p>
                <p className="text-xs text-gray-500">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}