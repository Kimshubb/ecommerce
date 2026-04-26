// src/app/[category]/[slug]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  mockCategories,
  getCategoryBySlug,
  getProductsBySlug,
} from '@/lib/mock-data'
import { ProductGallery } from '@/components/product/ProductGallery'
import { AddToCartButton } from './AddToCart'
import { ProductCard } from '@/components/product/ProductCard'
import { ShieldCheck, Truck, RotateCcw, Phone } from 'lucide-react'

interface Props {
  params: Promise<{ category: string; slug: string }>
}

export function generateStaticParams() {
  // mockCategories is an array, not a function — matches working category page
  return mockCategories.flatMap(cat =>
    getProductsBySlug(cat.slug).map(p => ({
      category: cat.slug,
      slug: p.slug,
    }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params

  // getProductsBySlug returns all products in a category —
  // find the specific one by its own slug
  const product = getProductsBySlug(category).find(p => p.slug === slug)
  if (!product) return {}

  const brand = product.attributes.find(a => a.name === 'Brand')?.options[0] ?? ''
  return {
    title: product.name,
    description:
      product.short_description ||
      `Buy ${product.name} in Kenya. ${
        brand ? `Genuine ${brand} product.` : ''
      } Fast delivery, warranty included.`,
  }
}

export default async function ProductPage({ params }: Props) {
  const { category, slug } = await params

  // Mirror the category page pattern: get all products for category, then find by slug
  const allProducts = getProductsBySlug(category)
  const product = allProducts.find(p => p.slug === slug)
  if (!product) notFound()

  const cat      = getCategoryBySlug(category)
  const inStock  = product.stock_status === 'instock'
  const price    = Number(product.price)
  const regular  = Number(product.regular_price)
  const discount =
    product.on_sale && regular > price
      ? Math.round(((regular - price) / regular) * 100)
      : 0

  // Related: same category products, exclude current
  const related = allProducts
    .filter(p => p.slug !== slug)
    .slice(0, 4)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
        <a href="/" className="hover:text-[#E8440A] transition-colors">Home</a>
        <span>›</span>
        {cat && (
          <>
            <a href={`/${category}`} className="hover:text-[#E8440A] transition-colors">
              {cat.name}
            </a>
            <span>›</span>
          </>
        )}
        <span className="text-gray-900 font-medium line-clamp-1">{product.name}</span>
      </nav>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">

        {/* Gallery */}
        <ProductGallery images={product.images} productName={product.name} />

        {/* Info */}
        <div className="flex flex-col">

          {/* Brand */}
          {product.attributes.find(a => a.name === 'Brand') && (
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
              {product.attributes.find(a => a.name === 'Brand')?.options[0]}
            </p>
          )}

          {/* Name */}
          <h1 className="text-2xl font-bold text-gray-900 leading-snug mb-4">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-3xl font-bold text-[#E8440A]">
              KSh {price.toLocaleString()}
            </span>
            {product.on_sale && regular > price && (
              <>
                <span className="text-base text-gray-400 line-through">
                  KSh {regular.toLocaleString()}
                </span>
                <span className="bg-[#E8440A] text-white text-xs font-bold px-2 py-0.5 rounded">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          {/* Stock status */}
          <div className="flex items-center gap-2 mb-5">
            <div className={`w-2 h-2 rounded-full ${inStock ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className={`text-sm font-medium ${inStock ? 'text-green-600' : 'text-red-500'}`}>
              {inStock
                ? product.stock_quantity && product.stock_quantity < 5
                  ? `Only ${product.stock_quantity} left in stock`
                  : 'In stock'
                : 'Out of stock'}
            </span>
          </div>

          {/* Short description */}
          {product.short_description && (
            <p className="text-sm text-gray-600 leading-relaxed mb-6 pb-6 border-b border-gray-100">
              {product.short_description}
            </p>
          )}

          {/* Attributes table */}
          <div className="border border-gray-100 rounded-lg overflow-hidden mb-6">
            {product.attributes.map((attr, i) => (
              <div
                key={attr.id}
                className={`flex text-sm px-4 py-2.5 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
              >
                <span className="w-36 font-medium text-gray-500 shrink-0">{attr.name}</span>
                <span className="text-gray-900">{attr.options.join(', ')}</span>
              </div>
            ))}
          </div>

          {/* Add to cart */}
          <AddToCartButton product={product} />

          {/* Trust badges */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            {[
              { icon: Truck,       text: 'Fast delivery',   sub: 'Nairobi same day'    },
              { icon: ShieldCheck, text: 'Genuine product', sub: 'Authorised dealer'   },
              { icon: RotateCcw,   text: 'Easy returns',    sub: '7-day return policy' },
              { icon: Phone,       text: 'Expert support',  sub: '0700 000 000'        },
            ].map(({ icon: Icon, text, sub }) => (
              <div key={text} className="flex items-start gap-2.5 bg-gray-50 rounded-lg p-3">
                <Icon size={16} className="text-[#E8440A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-gray-900">{text}</p>
                  <p className="text-xs text-gray-500">{sub}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Long description */}
      {product.description && (
        <div className="mb-16">
          <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
            Product description
          </h2>
          <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
            {product.description}
          </div>
        </div>
      )}

      {/* Related products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
            Related products
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  )
}