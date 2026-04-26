'use client'
import { useState } from 'react'
import { ShoppingCart, Minus, Plus } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import type { WCProduct } from '@/types/woocommerce'

export function AddToCartButton({ product }: { product: WCProduct }) {
  const [qty, setQty]       = useState(1)
  const [added, setAdded]   = useState(false)
  const { addItem }         = useCartStore()
  const inStock             = product.stock_status === 'instock'

  const handleAdd = () => {
    if (!inStock) return
    addItem({
      id:       product.id,
      name:     product.name,
      price:    product.price,
      quantity: qty,
      image:    product.images[0]?.src ?? '',
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (!inStock) {
    return (
      <div className="space-y-3">
        <button disabled
          className="w-full py-3.5 bg-gray-200 text-gray-400 rounded-lg
                     font-semibold text-sm cursor-not-allowed">
          Out of stock
        </button>
        <p className="text-xs text-gray-400 text-center">
          Contact us to check availability
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">

      {/* Quantity */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600 font-medium">Qty:</span>
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setQty(q => Math.max(1, q - 1))}
            className="w-10 h-10 flex items-center justify-center
                       hover:bg-gray-50 transition-colors text-gray-600">
            <Minus size={14} />
          </button>
          <span className="w-12 text-center text-sm font-semibold text-gray-900">
            {qty}
          </span>
          <button
            onClick={() => setQty(q => q + 1)}
            className="w-10 h-10 flex items-center justify-center
                       hover:bg-gray-50 transition-colors text-gray-600">
            <Plus size={14} />
          </button>
        </div>
        <span className="text-xs text-gray-400">
          {product.stock_quantity
            ? `${product.stock_quantity} available`
            : 'In stock'}
        </span>
      </div>

      {/* Add to cart */}
      <button
        onClick={handleAdd}
        className={`w-full py-3.5 rounded-lg font-semibold text-sm
                   flex items-center justify-center gap-2
                   transition-all duration-200 ${
          added
            ? 'bg-green-600 text-white'
            : 'bg-[#E8440A] hover:bg-[#d03d09] text-white'
        }`}
      >
        <ShoppingCart size={16} />
        {added ? 'Added to cart ✓' : 'Add to cart'}
      </button>

      {/* Buy now */}
      <button
        onClick={handleAdd}
        className="w-full py-3.5 rounded-lg font-semibold text-sm
                   border-2 border-[#1C2B3A] text-[#1C2B3A]
                   hover:bg-[#1C2B3A] hover:text-white
                   transition-colors duration-200">
        Buy now
      </button>

    </div>
  )
}