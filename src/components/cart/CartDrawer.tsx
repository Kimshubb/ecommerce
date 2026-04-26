'use client'
import { useCartStore } from '@/store/cart'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore()
  const total = items.reduce((n, i) => n + Number(i.price) * i.quantity, 0)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div onClick={closeCart}
        className="fixed inset-0 bg-black/40 z-40" />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50
                      flex flex-col shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4
                        bg-[#7D2D00] text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} />
            <span className="font-semibold">
              Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button onClick={closeCart}
            className="hover:text-[#FCA5A5] transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full
                            text-gray-400 gap-3">
              <ShoppingBag size={40} strokeWidth={1} />
              <p className="text-sm">Your cart is empty</p>
              <button onClick={closeCart} className="btn-primary text-xs px-4 py-2">
                Continue shopping
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.key}
                className="flex gap-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
                <div className="relative w-16 h-16 shrink-0 bg-white rounded-md
                                border border-gray-100 overflow-hidden">
                  {item.image ? (
                    <Image src={item.image} alt={item.name}
                      fill className="object-contain p-1" />
                  ) : (
                    <div className="w-full h-full bg-gray-100" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 line-clamp-2">
                    {item.name}
                  </p>
                  <p className="text-sm font-bold text-[#C0392B] mt-1">
                    KSh {(Number(item.price) * item.quantity).toLocaleString()}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      className="w-6 h-6 rounded-full border border-gray-300 flex
                                 items-center justify-center hover:border-[#C0392B]
                                 hover:text-[#C0392B] transition-colors">
                      <Minus size={10} />
                    </button>
                    <span className="text-xs font-semibold w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="w-6 h-6 rounded-full border border-gray-300 flex
                                 items-center justify-center hover:border-[#C0392B]
                                 hover:text-[#C0392B] transition-colors">
                      <Plus size={10} />
                    </button>
                    <button
                      onClick={() => removeItem(item.key)}
                      className="ml-auto text-gray-400 hover:text-red-500
                                 transition-colors text-xs">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-4 py-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Subtotal</span>
              <span className="text-base font-bold text-gray-900">
                KSh {total.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Shipping calculated at checkout
            </p>
            <Link href="/checkout" onClick={closeCart}
              className="btn-primary w-full text-center block py-3 rounded-md text-sm">
              Proceed to checkout
            </Link>
            <button onClick={closeCart}
              className="w-full text-center text-xs text-gray-500
                         hover:text-[#C0392B] transition-colors py-1">
              Continue shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
