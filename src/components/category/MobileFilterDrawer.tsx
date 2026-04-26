'use client'
// src/components/category/MobileFilterDrawer.tsx
// This component is a mobile-friendly drawer that contains the same filters as the desktop sidebar.
// It is triggered by a button and can be closed by clicking outside or on the close icon.
// It receives the same props as FilterSidebar, plus an onClose callback to notify the parent when it should be closed.
// The active filter count is displayed on the trigger button as a badge.
// The code is structured as follows:
// - MobileFilterDrawer: the main component that manages the open state and renders the trigger, backdrop, and drawer.
// - FilterSidebar: reused from the desktop version, with an additional onClose prop to close the drawer when a filter is applied.
// src/components/category/MobileFilterDrawer.tsx

import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { FilterSidebar } from './FilterSidebar'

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
  brands?: string[]
}

export function MobileFilterDrawer({ categorySlug, currentFilters, brands = [] }: Props) {
  const [open, setOpen] = useState(false)

  const activeCount = [
    currentFilters.brand,
    currentFilters.min_price,
    currentFilters.max_price,
    currentFilters.in_stock,
  ].filter(Boolean).length

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden flex items-center gap-2 border border-gray-200
                   rounded-md px-3 py-1.5 text-sm font-medium text-gray-700
                   hover:border-brand-primary hover:text-brand-primary transition-colors">
        <SlidersHorizontal size={14} />
        Filters
        {activeCount > 0 && (
          <span className="bg-brand-primary text-white text-xs font-bold
                           w-4 h-4 rounded-full flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl
                       transform transition-transform duration-300 lg:hidden
                       ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-4 py-4
                        border-b border-gray-100">
          <span className="font-bold text-gray-900 text-sm">Filters</span>
          <button onClick={() => setOpen(false)}
            className="text-gray-400 hover:text-gray-700 transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="p-4 overflow-y-auto h-[calc(100%-57px)]">
          <FilterSidebar
            categorySlug={categorySlug}
            currentFilters={currentFilters}
            brands={brands}
            onClose={() => setOpen(false)}
          />
        </div>
      </div>
    </>
  )
}