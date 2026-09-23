'use client'

import { Heart } from 'lucide-react'
import { useWishlist } from '@/store/wishlistStore'
import { useHydrated } from '@/hooks/useHydrated'
import { Button } from '@/components/ui/button'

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
  const hydrated = useHydrated()
  const toggle = useWishlist((s) => s.toggle)
  const wishlisted = useWishlist((s) => s.items.some((i) => i.id === product.id)) && hydrated

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => toggle(product)}
      aria-label={wishlisted ? 'Прибрати з обраного' : 'Додати до обраного'}
      aria-pressed={wishlisted}
      className={`size-14 shrink-0 rounded-2xl border-2 ${
        wishlisted
          ? 'bg-rose-500 border-rose-500 text-white hover:bg-rose-500 hover:text-white'
          : 'text-muted-foreground hover:bg-background hover:border-rose-400 hover:text-rose-500'
      }`}
    >
      <Heart className={`size-5 ${wishlisted ? 'fill-current' : ''}`} />
    </Button>
  )
}
