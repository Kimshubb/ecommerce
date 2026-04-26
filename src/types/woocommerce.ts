export interface WCProduct {
  id: number
  name: string
  slug: string
  //status?: string
  price: string
  regular_price: string
  sale_price: string
  on_sale: boolean
  stock_status: 'instock' | 'outofstock' | 'onbackorder'
  stock_quantity: number | null
  short_description: string
  description: string
  images: { id: number; src: string; alt: string }[]
  categories: { id: number; name: string; slug: string }[]
  attributes: { id: number; name: string; options: string[] }[]
}

export interface WCCategory {
  id: number
  name: string
  slug: string
  //parent?: number
  description: string
  //image: { src: string; alt: string } | null
  count: number
}