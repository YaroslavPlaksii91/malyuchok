import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartProduct {
  id: string
  title: string
  price: number
  summary?: string
  href?: string
  image?: string
}

export interface CartItem extends CartProduct {
  quantity: number
  /* How many can be ordered, filled in when the cart is checked against the store */
  limit?: number
  unavailable?: boolean
}

export type ProductSnapshot = Omit<CartProduct, 'image'> & { limit: number }

interface CartStore {
  items: CartItem[]
  addItem: (product: CartProduct) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  syncWithProducts: (products: ProductSnapshot[]) => void
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product) =>
        set(({ items }) => ({
          items: items.some(({ id }) => id === product.id)
            ? items
            : [...items, { ...product, quantity: 1 }],
        })),

      removeItem: (id) => set(({ items }) => ({ items: items.filter((item) => item.id !== id) })),

      updateQuantity: (id, quantity) =>
        set(({ items }) => ({
          items: items.map((item) => (item.id === id ? { ...item, quantity } : item)),
        })),

      clearCart: () => set({ items: [] }),

      syncWithProducts: (products) =>
        set(({ items }) => ({
          items: items.map((item) => {
            const fresh = products.find(({ id }) => id === item.id)
            if (!fresh || fresh.limit === 0) return { ...item, unavailable: true }
            const quantity = Math.min(item.quantity, fresh.limit)
            return { ...item, ...fresh, quantity, unavailable: false }
          }),
        })),
    }),
    { name: 'malyuchok-cart', partialize: ({ items }) => ({ items }) },
  ),
)
