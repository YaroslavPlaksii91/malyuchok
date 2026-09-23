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
  toggle: (item: WishlistItem) => void
}

export const useWishlist = create<WishlistStore>()(
  persist(
    (set) => ({
      items: [],

      toggle: (item) =>
        set((state) => ({
          items: state.items.some((i) => i.id === item.id)
            ? state.items.filter((i) => i.id !== item.id)
            : [...state.items, item],
        })),
    }),
    { name: 'malyuchok-wishlist', partialize: (state) => ({ items: state.items }) },
  ),
)
