'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Search, ShoppingCart, User, Menu, X, Phone } from 'lucide-react'
import { useCartStore } from '@/store/cart'

const CATEGORIES = [
  { name: 'All Categories',    slug: '' },
  { name: 'Power Tools',       slug: 'power-tools' },
  { name: 'Hand Tools',        slug: 'hand-tools-tool-sets' },
  { name: 'Solar & Lighting',  slug: 'solar-lighting' },
  { name: 'Security & CCTV',   slug: 'security-surveillance' },
  { name: 'Home & Outdoor',    slug: 'home-outdoor-equipment' },
]

export function Navbar() {
  const [query, setQuery]     = useState('')
  const [menuOpen, setMenu]   = useState(false)
  const { items, openCart }   = useCartStore()
  const itemCount             = items.reduce((n, i) => n + i.quantity, 0)
  const cartTotal             = items.reduce((n, i) => n + Number(i.price) * i.quantity, 0)

  return (
    <header className="sticky top-0 z-50 shadow-md">

      {/* Top bar */}
      <div className="bg-brand-deeper hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex justify-between items-center">
          <span className="text-brand-muted text-xs">
            For Help With Delivery or Placing Orders Call 
          </span>
          <div className="flex items-center gap-1 text-[#FCA5A5] text-xs">
            <Phone size={11} />
            <span>0700 000 000</span>
          </div>
           <span className="text-brand-dark/40">|</span>
      <Link href="/track-order" className="hover:text-white transition-colors">Track order</Link>
      <Link href="/account" className="hover:text-white transition-colors">My account</Link>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <span className="text-white font-bold text-xl tracking-tight">
              Grafine <span className="text-[#FCA5A5]">Stores</span>
            </span>
          </Link>

          {/* Search */}
          <div className="flex-1 hidden md:flex bg-white rounded-md overflow-hidden">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search tools, solar lights, CCTV..."
              className="flex-1 px-4 py-2.5 text-sm text-gray-900 outline-none"
            />
            <button className="btn-primary rounded-none px-5">
              <Search size={16} />
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/account"
              className="hidden md:flex flex-col items-center text-white hover:text-[#FCA5A5] transition-colors">
              <User size={18} />
              <span className="text-xs mt-0.5">Account</span>
            </Link>

            <button onClick={openCart}
              className="flex flex-col items-center text-white hover:text-[#FCA5A5] transition-colors relative">
              <ShoppingCart size={18} />
              <span className="text-xs mt-0.5">
                KSh {cartTotal.toLocaleString()}
              </span>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-brand-secondary text-white
                                 text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button onClick={() => setMenu(!menuOpen)}
              className="md:hidden text-white">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden px-4 pb-3">
          <div className="flex bg-white rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 px-3 py-2 text-sm outline-none"
            />
            <button className="btn-primary rounded-none px-4">
              <Search size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <nav className="bg-brand-primary hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto">
          {CATEGORIES.map(cat => (
            <Link key={cat.slug}
              href={cat.slug ? `/${cat.slug}` : '/'}
              className="text-white text-xs font-medium px-4 py-2.5 whitespace-nowrap
                         hover:bg-brand-deeper transition-colors shrink-0">
              {cat.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-brand-dark border-t border-[#C0392B]">
          {CATEGORIES.filter(c => c.slug).map(cat => (
            <Link key={cat.slug}
              href={`/${cat.slug}`}
              onClick={() => setMenu(false)}
              className="block text-white text-sm px-4 py-3
                         border-b border-brand-deeper hover:bg-brand-deeper">
              {cat.name}
            </Link>
          ))}
        </div>
      )}

    </header>
  )
}
