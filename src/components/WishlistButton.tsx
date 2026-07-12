'use client'

import { Heart } from 'lucide-react'
import { useWishlist } from '@/store/wishlistStore'

interface Props {
  product: {
    id: string
    title: string
    price: number
    brand: string
    image?: string
  }
}

export function WishlistButton({ product }: Props) {
  const { toggle, isWishlisted } = useWishlist()
  const wishlisted = isWishlisted(product.id)

  return (
    <button
      onClick={() => toggle(product)}
      aria-label={wishlisted ? 'Прибрати з обраного' : 'Додати до обраного'}
      className={`h-14 w-14 shrink-0 rounded-2xl border-2 flex items-center justify-center transition-all duration-200 ${
        wishlisted
          ? 'bg-rose-500 border-rose-500 text-white'
          : 'border-border text-muted-foreground hover:border-rose-400 hover:text-rose-500'
      }`}
    >
      <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
    </button>
  )
}
