import type { WCCategory } from '@/types/woocommerce'

type WCProduct = {
  slug: string
  categories: Array<{ slug: string }>
} & Record<string, unknown>

const BASE = process.env.NEXT_PUBLIC_WC_URL
const KEY   = process.env.WC_CONSUMER_KEY
const SEC   = process.env.WC_CONSUMER_SECRET

export async function wcFetch<T>(
  endpoint: string,
  params: Record<string, string | number | boolean> = {},
  revalidate: number | false = 300
): Promise<T> {
  const url = new URL(`/wp-json/wc/v3/${endpoint}`, BASE)
  url.searchParams.set('consumer_key', KEY!)
  url.searchParams.set('consumer_secret', SEC!)
  Object.entries(params).forEach(([k, v]) =>
    url.searchParams.set(k, String(v))
  )

  const res = await fetch(url.toString(), {
    next: revalidate === false ? { revalidate: 0 } : { revalidate },
  })

  if (!res.ok) throw new Error(`WC ${res.status}: ${endpoint}`)
  return res.json() as Promise<T>
}

export async function getFeaturedProducts(limit = 8) {
  return wcFetch<WCProduct[]>('products', {
    per_page: limit,
    status: 'publish',
    orderby: 'date',
    order: 'desc',
  }, 300)
}

export async function getCategories() {
  return wcFetch<WCCategory[]>('products/categories', {
    per_page: 100,
    hide_empty: false,
    parent: 0,
  }, 600)
}

export async function getProductsByCategory(
  slug: string, page = 1, perPage = 24,
  filters: Record<string, string> = {}
) {
  return wcFetch<WCProduct[]>('products', {
    category: slug,
    page,
    per_page: perPage,
    status: 'publish',
    ...filters,
  }, 300)
}

export async function getProductBySlug(slug: string) {
  const products = await wcFetch<WCProduct[]>('products', {
    slug, status: 'publish',
  }, 300)
  return products[0] ?? null
}

export async function getAllProductSlugs() {
  const products = await wcFetch<WCProduct[]>('products', {
    per_page: 100, status: 'publish',
  }, false)
  return products.map(p => ({
    category: p.categories[0]?.slug ?? 'uncategorised',
    slug: p.slug,
  }))
}
