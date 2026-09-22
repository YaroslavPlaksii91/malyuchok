import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: string
  title: string
  price: number
  brand: string
  image?: string
  quantity: number
  unavailable?: boolean
}

export type ProductSnapshot = { id: string; title: string; price: number; inStock: boolean }

interface CartStore {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  syncWithProducts: (products: ProductSnapshot[]) => void
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === item.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
              ),
            }
          }
          return { items: [...state.items, { ...item, quantity: 1 }] }
        }),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) return { items: state.items.filter((i) => i.id !== id) }
          return { items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)) }
        }),

      clearCart: () => set({ items: [] }),

      syncWithProducts: (products) =>
        set((state) => ({
          items: state.items.map((item) => {
            const fresh = products.find((p) => p.id === item.id)
            if (!fresh) return { ...item, unavailable: true }
            return { ...item, title: fresh.title, price: fresh.price, unavailable: !fresh.inStock }
          }),
        })),
    }),
    { name: 'malyuchok-cart', partialize: (state) => ({ items: state.items }) },
  ),
)
