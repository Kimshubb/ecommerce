//'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CartItem {
  key: string
  id: number
  name: string
  price: string
  quantity: number
  image: string
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  isLoading: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: Omit<CartItem, 'key'> & { key?: string }) => void
  removeItem: (key: string) => void
  updateQuantity: (key: string, quantity: number) => void
  clearCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      isLoading: false,

      openCart:  () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      addItem: (item) => set((state) => {
        const key = item.key ?? String(item.id)
        const existing = state.items.find(i => i.key === key)
        if (existing) {
          return {
            items: state.items.map(i =>
              i.key === key ? { ...i, quantity: i.quantity + item.quantity } : i
            ),
            isOpen: true,
          }
        }
        return { items: [...state.items, { ...item, key }], isOpen: true }
      }),

      removeItem: (key) => set((state) => ({
        items: state.items.filter(i => i.key !== key),
      })),

      updateQuantity: (key, quantity) => set((state) => ({
        items: quantity <= 0
          ? state.items.filter(i => i.key !== key)
          : state.items.map(i => i.key === key ? { ...i, quantity } : i),
      })),

      clearCart: () => set({ items: [] }),
    }),
    { name: 'grafine-cart', partialize: (s) => ({ items: s.items }) }
  )
)
