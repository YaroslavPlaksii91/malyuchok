import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface WishlistItem {
  id: string
  title: string
  price: number
  brand: string
  image?: string
}

interface WishlistStore {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string) => void
  toggle: (item: WishlistItem) => void
  isWishlisted: (id: string) => boolean
}

export const useWishlist = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) =>
        set((state) => ({
          items: state.items.find((i) => i.id === item.id) ? state.items : [...state.items, item],
        })),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      toggle: (item) =>
        set((state) => ({
          items: state.items.find((i) => i.id === item.id)
            ? state.items.filter((i) => i.id !== item.id)
            : [...state.items, item],
        })),

      isWishlisted: (id) => get().items.some((i) => i.id === id),
    }),
    { name: 'malyuchok-wishlist', partialize: (state) => ({ items: state.items }) },
  ),
)
