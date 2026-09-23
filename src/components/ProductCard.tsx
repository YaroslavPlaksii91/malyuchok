'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart, Minus, Plus } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { useWishlist } from '@/store/wishlistStore'
import { useHydrated } from '@/hooks/useHydrated'
import { Button } from '@/components/ui/button'

interface ProductCardProps {
  id: string
  title: string
  price: number
  brand: string
  imageUrl?: string
  imageAlt: string
  inStock?: boolean
  isPopular?: boolean
  condition?: 'new' | 'used'
  ageRecommendation?: string
}

export function ProductCard({
  id,
  title,
  price,
  brand,
  imageUrl,
  imageAlt,
  inStock = true,
  isPopular = false,
  condition,
  ageRecommendation,
}: ProductCardProps) {
  const hydrated = useHydrated()
  const storedQty = useCart((s) => s.items.find((i) => i.id === id)?.quantity ?? 0)
  const addItem = useCart((s) => s.addItem)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const storedWishlisted = useWishlist((s) => s.items.some((i) => i.id === id))
  const toggle = useWishlist((s) => s.toggle)

  const qty = hydrated ? storedQty : 0
  const wishlisted = hydrated && storedWishlisted
  const snapshot = { id, title, price, brand, image: imageUrl }

  return (
    <div className="group flex flex-col bg-white rounded-[22px] border border-[#F5E3D2] overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square bg-peach overflow-hidden">
        <Link href={`/product/${id}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center text-5xl select-none opacity-15">
              🧸
            </span>
          )}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 z-10 flex gap-1.5">
          {isPopular && (
            <span className="text-[11px] font-black bg-primary text-primary-foreground px-2.5 py-1 rounded-full">
              Хіт
            </span>
          )}
          {!inStock && (
            <span className="text-[11px] font-black bg-muted text-muted-foreground px-2.5 py-1 rounded-full">
              Немає
            </span>
          )}
          {condition === 'used' && (
            <span className="text-[11px] font-black bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">
              Вживаний
            </span>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => toggle(snapshot)}
          aria-label={wishlisted ? 'Прибрати з обраного' : 'Додати в обране'}
          aria-pressed={wishlisted}
          className={`absolute top-3 right-3 z-10 rounded-full ${
            wishlisted
              ? 'bg-rose-500 text-white shadow-md hover:bg-rose-500 hover:text-white'
              : 'bg-white/70 backdrop-blur-sm text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`size-3.5 ${wishlisted ? 'fill-current' : ''}`} />
        </Button>

        {inStock && qty === 0 && (
          <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300">
            <Button
              onClick={() => addItem(snapshot)}
              tabIndex={-1}
              className="w-full h-auto py-3 rounded-none bg-ink text-white text-sm font-bold gap-2 hover:bg-primary hover:text-primary-foreground"
            >
              <ShoppingCart className="size-4" />В кошик
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 gap-1">
        <div className="flex items-center justify-between gap-2">
          {brand && (
            <span className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-text-tertiary">
              {brand}
            </span>
          )}
          {ageRecommendation && (
            <span className="text-[11px] font-bold text-text-tertiary shrink-0">
              {ageRecommendation} р.
            </span>
          )}
        </div>

        <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-snug mt-0.5">
          <Link
            href={`/product/${id}`}
            className="hover:text-primary-text transition-colors duration-150"
          >
            {title}
          </Link>
        </h3>

        <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-black text-foreground leading-none whitespace-nowrap">
            {price.toLocaleString('uk-UA')} ₴
          </p>

          {qty > 0 ? (
            <div className="flex items-center gap-0.5 bg-ink rounded-xl p-0.5 shrink-0">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => updateQuantity(id, qty - 1)}
                className="rounded-lg text-white hover:bg-white/10 hover:text-white"
                aria-label="Зменшити кількість"
              >
                <Minus className="size-3" />
              </Button>
              <span className="w-5 text-center text-sm font-black text-white" aria-live="polite">
                {qty}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => updateQuantity(id, qty + 1)}
                className="rounded-lg text-white hover:bg-white/10 hover:text-white"
                aria-label="Збільшити кількість"
              >
                <Plus className="size-3" />
              </Button>
            </div>
          ) : (
            <Button
              size="icon"
              onClick={() => addItem(snapshot)}
              disabled={!inStock}
              aria-label="В кошик"
              className="rounded-xl bg-ink text-white hover:bg-primary hover:text-primary-foreground disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
            >
              <ShoppingCart className="size-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
