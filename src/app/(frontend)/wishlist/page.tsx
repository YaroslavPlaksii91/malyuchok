'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { useWishlist } from '@/store/wishlistStore'
import { useHydrated } from '@/hooks/useHydrated'
import { ProductCard } from '@/components/ProductCard'

export default function WishlistPage() {
  const hydrated = useHydrated()
  const items = useWishlist((s) => s.items)

  if (!hydrated) return <div className="min-h-[60vh]" />

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-foreground">Обране</h1>
        <p className="text-muted-foreground mt-1">
          {items.length
            ? `${items.length} ${items.length === 1 ? 'товар' : items.length < 5 ? 'товари' : 'товарів'}`
            : 'Поки порожньо'}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-[#FFE1EC] flex items-center justify-center mb-6">
            <Heart className="w-9 h-9 text-[#FF3D7A]" />
          </div>
          <h2 className="text-xl font-black text-foreground mb-2">Список обраного порожній</h2>
          <p className="text-muted-foreground text-sm mb-8 max-w-xs">
            Натисніть на серце на картці товару, щоб додати його сюди
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-3 rounded-xl transition-colors duration-200 text-sm"
          >
            Перейти до каталогу
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              title={item.title}
              price={item.price}
              brand={item.brand}
              imageUrl={item.image}
              imageAlt={item.title}
            />
          ))}
        </div>
      )}
    </div>
  )
}
