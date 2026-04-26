'use client'
// src/components/category/FilterSidebar.tsx
import { useRouter, usePathname } from 'next/navigation'
import { SlidersHorizontal } from 'lucide-react'

interface Filters {
  brand?: string
  min_price?: string
  max_price?: string
  in_stock?: string
  orderby?: string
  page?: string
}

interface Props {
  categorySlug: string
  currentFilters: Filters
  brands?: string[]        // pass unique brand list from parent if available
  onClose?: () => void     // used by MobileFilterDrawer
}

const SORT_OPTIONS = [
  { label: 'Newest',          value: 'date' },
  { label: 'Price: low–high', value: 'price' },
]

export function FilterSidebar({ categorySlug, currentFilters, brands = [], onClose }: Props) {
  const router   = useRouter()
  const pathname = usePathname()

  function apply(updated: Partial<Filters>) {
    const merged = { ...currentFilters, ...updated, page: '1' }
    // strip empty values
    const params = new URLSearchParams()
    Object.entries(merged).forEach(([k, v]) => {
      if (v && v !== '') params.set(k, v)
    })
    router.push(`${pathname}?${params.toString()}`)
    onClose?.()
  }

  function clear() {
    router.push(pathname)
    onClose?.()
  }

  const hasFilters = !!(
    currentFilters.brand ||
    currentFilters.min_price ||
    currentFilters.max_price ||
    currentFilters.in_stock
  )

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-brand-primary" />
          <span className="text-sm font-bold text-gray-900">Filters</span>
        </div>
        {hasFilters && (
          <button onClick={clear}
            className="text-xs text-brand-primary font-medium hover:underline">
            Clear all
          </button>
        )}
      </div>

      {/* In stock */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={currentFilters.in_stock === 'true'}
            onChange={e => apply({ in_stock: e.target.checked ? 'true' : '' })}
            className="accent-brand-primary w-4 h-4 rounded"
          />
          <span className="text-sm text-gray-700 group-hover:text-gray-900">
            In stock only
          </span>
        </label>
      </div>

      {/* Sort */}
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
          Sort by
        </p>
        <div className="space-y-1">
          {SORT_OPTIONS.map(o => (
            <label key={o.value} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="orderby"
                value={o.value}
                checked={(currentFilters.orderby ?? 'date') === o.value}
                onChange={() => apply({ orderby: o.value })}
                className="accent-brand-primary w-4 h-4"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">
                {o.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
          Price (KSh)
        </p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            defaultValue={currentFilters.min_price ?? ''}
            onBlur={e => apply({ min_price: e.target.value })}
            className="w-full border border-gray-200 rounded-md px-2 py-1.5 text-sm
                       text-gray-700 focus:outline-none focus:border-brand-primary"
          />
          <span className="text-gray-400 text-xs">–</span>
          <input
            type="number"
            placeholder="Max"
            defaultValue={currentFilters.max_price ?? ''}
            onBlur={e => apply({ max_price: e.target.value })}
            className="w-full border border-gray-200 rounded-md px-2 py-1.5 text-sm
                       text-gray-700 focus:outline-none focus:border-brand-primary"
          />
        </div>
      </div>

      {/* Brand */}
      {brands.length > 0 && (
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
            Brand
          </p>
          <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
            {brands.map(brand => {
              const value = brand.toLowerCase().replace(/\s+/g, '-')
              return (
                <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="brand"
                    value={value}
                    checked={currentFilters.brand === value}
                    onChange={() => apply({ brand: value })}
                    className="accent-brand-primary w-4 h-4"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-gray-900">
                    {brand}
                  </span>
                </label>
              )
            })}
            {currentFilters.brand && (
              <button onClick={() => apply({ brand: '' })}
                className="text-xs text-brand-primary hover:underline mt-1">
                Clear brand
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  )
}