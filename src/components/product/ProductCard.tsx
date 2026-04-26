'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cart'

type ProductLike = {
  id: number
  name: string
  slug: string
  price: string
  regular_price?: string
  on_sale?: boolean
  stock_status?: 'instock' | 'outofstock' | 'onbackorder'
  stock_quantity?: number | null
  image?: string
  images?: { id: number; src: string; alt: string }[]
  categories?: { id: number; name: string; slug: string }[]
}

export function ProductCard({ product }: { product: ProductLike }) {
  const { addItem } = useCartStore()

  const imageSrc =
    product.images?.[0]?.src ??
    product.image ??
    ''

  const imageAlt =
    product.images?.[0]?.alt ??
    product.name

  const inStock = (product.stock_status ?? 'instock') === 'instock'
  const price = Number(String(product.price).replace(/[^0-9.-]+/g, '')) || 0
  const regular = Number(String(product.regular_price ?? '').replace(/[^0-9.-]+/g, '')) || 0
  const catSlug = product.categories?.[0]?.slug ?? 'products'

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!inStock) return

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: imageSrc,
    })
  }

  return (
    <Link
      href={`/${catSlug}/${product.slug}`}
      className="card group flex flex-col hover:shadow-md transition-shadow duration-200"
    >
      <div className="relative bg-gray-50 aspect-square overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingCart size={32} className="text-gray-300" />
          </div>
        )}

        {product.on_sale && (
          <span className="absolute top-2 left-2 bg-brand-primary text-white text-xs font-bold px-2 py-0.5 rounded">
            SALE
          </span>
        )}

        {!inStock && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="bg-gray-700 text-white text-xs px-3 py-1 rounded-full">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mt-1 group-hover:text-brand-primary transition-colors flex-1">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-base font-bold text-brand-primary">
            {product.price}
          </span>
          {product.on_sale && regular > price && (
            <span className="text-xs text-gray-400 line-through">
              KSh {regular.toLocaleString()}
            </span>
          )}
        </div>

        <p
          className={`text-xs mt-1 ${
            inStock
              ? product.stock_quantity && product.stock_quantity < 5
                ? 'text-brand-secondary'
                : 'text-green-600'
              : 'text-red-500'
          }`}
        >
          {inStock
            ? product.stock_quantity && product.stock_quantity < 5
              ? `Only ${product.stock_quantity} left`
              : 'In stock'
            : 'Out of stock'}
        </p>

        <button
          onClick={handleAdd}
          disabled={!inStock}
          className="mt-3 w-full btn-dark text-xs py-2 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ShoppingCart size={13} />
          Add to cart
        </button>
      </div>
    </Link>
  )
}