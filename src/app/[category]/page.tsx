// This is the category page that lists products in a given category, with filters and pagination.
// It uses the same mock data as the homepage, but filters it by category slug and query parameters.\
// The page is statically generated for each category, with a revalidation time of 5 minutes.
// It also generates dynamic metadata based on the category name and description.
// The code is structured as follows:
// - generateStaticParams: returns the list of category slugs for static generation.
// - generateMetadata: returns the metadata for the page based on the category.
// - default export: the main component that renders the category page, with filters and pagination.
// src/app/[category]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { mockCategories, getCategoryBySlug, getProductsBySlug } from '@/lib/mock-data'
import { ProductCard } from '@/components/product/ProductCard'
import { FilterSidebar } from '@/components/category/FilterSidebar'
import { CategoryBreadcrumb } from '@/components/category/CategoryBreadcrumb'
import { MobileFilterDrawer } from '@/components/category/MobileFilterDrawer'

export const revalidate = 300

interface Props {
  params: Promise<{ category: string }>
  searchParams:Promise<{
    page?: string
    brand?: string
    min_price?: string
    max_price?: string
    orderby?: string
    in_stock?: string
  }>
}

export function generateStaticParams() {
  return mockCategories.map(c => ({ category: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const cat = getCategoryBySlug(category)
  if (!cat) return {}
  return {
    title: cat.name,
    description: cat.description,
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params
  const filters = await searchParams

  const cat = getCategoryBySlug(category)
  if (!cat) notFound()

  let products = getProductsBySlug(category)

  if (filters.brand) {
    products = products.filter(p =>
      p.attributes.some(a =>
        a.name === 'Brand' &&
        a.options.some(o => o.toLowerCase().replace(/\s+/g, '-') === filters.brand)
      )
    )
  }
  if (filters.min_price) {
    products = products.filter(p => Number(p.price) >= Number(filters.min_price))
  }
  if (filters.max_price) {
    products = products.filter(p => Number(p.price) <= Number(filters.max_price))
  }
  if (filters.in_stock === 'true') {
    products = products.filter(p => p.stock_status === 'instock')
  }

  const orderby = filters.orderby ?? 'date'
  if (orderby === 'price') {
    products = [...products].sort((a, b) => Number(a.price) - Number(b.price))
  }

  const page      = Number(filters.page ?? 1)
  const perPage   = 24
  const paginated = products.slice((page - 1) * perPage, page * perPage)
  const hasMore   = products.length > page * perPage

  const brands = Array.from(
    new Set(
      getProductsBySlug(category)
        .flatMap(p => p.attributes
          .filter(a => a.name === 'Brand')
          .flatMap(a => a.options)
        )
    )
  ).sort()

  const sortOptions = [
    { label: 'Newest',          value: 'date' },
    { label: 'Price: low–high', value: 'price' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <CategoryBreadcrumb categoryName={cat.name} />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{cat.name}</h1>
        {cat.description && (
          <p className="text-sm text-gray-600 mt-1 max-w-3xl">{cat.description}</p>
        )}
        <p className="text-xs text-gray-400 mt-1">{products.length} products</p>
      </div>

      <div className="flex gap-6">
        <aside className="hidden lg:block w-56 shrink-0">
          <FilterSidebar
            categorySlug={category}
            currentFilters={filters}
            brands={brands}
          />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-4">
            <MobileFilterDrawer
              categorySlug={category}
              currentFilters={filters}
              brands={brands}
            />
            <p className="text-sm text-gray-500 hidden sm:block">
              {paginated.length === 0
                ? 'No products found'
                : `${paginated.length} of ${products.length} products`}
            </p>
            <div className="flex items-center gap-2 ml-auto">
              <label className="text-xs text-gray-500 whitespace-nowrap">Sort by</label>
              <select
                defaultValue={orderby}
                className="text-sm border border-gray-200 rounded-md px-2 py-1.5
                           text-gray-700 focus:outline-none">
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
              <p className="text-4xl">🔍</p>
              <p className="font-medium text-gray-600">No products found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {paginated.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {(page > 1 || hasMore) && (
            <div className="flex justify-center gap-3 mt-10">
              {page > 1 && (
                <a href={`/${category}?page=${page - 1}`}
                  className="px-5 py-2 border border-gray-200 rounded-md text-sm
                             font-medium text-gray-700 hover:border-brand-primary
                             hover:text-brand-primary transition-colors">
                  ← Previous
                </a>
              )}
              <span className="px-4 py-2 text-sm text-gray-500">Page {page}</span>
              {hasMore && (
                <a href={`/${category}?page=${page + 1}`}
                  className="px-5 py-2 border border-gray-200 rounded-md text-sm
                             font-medium text-gray-700 hover:border-brand-primary
                             hover:text-brand-primary transition-colors">
                  Next →
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}