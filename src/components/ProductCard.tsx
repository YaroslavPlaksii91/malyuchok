'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart, Minus, Plus } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { useWishlist } from '@/store/wishlistStore'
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
  const { items, addItem, updateQuantity } = useCart()
  const { toggle, isWishlisted } = useWishlist()

  const wishlisted = isWishlisted(id)
  const cartItem = items.find((i) => i.id === id)
  const qty = cartItem?.quantity ?? 0

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    addItem({ id, title, price, brand, image: imageUrl })
  }

  function handleDecrement(e: React.MouseEvent) {
    e.preventDefault()
    updateQuantity(id, qty - 1)
  }

  function handleIncrement(e: React.MouseEvent) {
    e.preventDefault()
    updateQuantity(id, qty + 1)
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    toggle({ id, title, price, brand, image: imageUrl })
  }

  return (
    <div className="group flex flex-col bg-white rounded-[22px] border border-[#F5E3D2] overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300">

      {/* ── Image ─────────────────────────────────── */}
      <Link href={`/product/${id}`} className="relative block aspect-square bg-peach overflow-hidden">

        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex gap-1.5">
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

        {/* Wishlist */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Прибрати з обраного' : 'Додати в обране'}
          className={`absolute top-3 right-3 z-10 rounded-full ${
            wishlisted
              ? 'bg-rose-500 text-white shadow-md hover:bg-rose-500 hover:text-white'
              : 'bg-white/70 backdrop-blur-sm text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`size-3.5 ${wishlisted ? 'fill-current' : ''}`} />
        </Button>

        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl select-none opacity-15">🧸</span>
          </div>
        )}

        {/* Quick-add overlay on hover */}
        {inStock && qty === 0 && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <Button
              onClick={handleAddToCart}
              className="w-full h-auto py-3 rounded-none bg-ink text-white text-sm font-bold gap-2 hover:bg-primary hover:text-primary-foreground"
            >
              <ShoppingCart className="size-4" />
              В кошик
            </Button>
          </div>
        )}
      </Link>

      {/* ── Info ──────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-4 gap-1">

        {/* Brand + age */}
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

        {/* Title */}
        <Link href={`/product/${id}`}>
          <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-snug hover:text-primary-text transition-colors duration-150 mt-0.5">
            {title}
          </h3>
        </Link>

        {/* Price + qty controls */}
        <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-black text-foreground leading-none whitespace-nowrap">
            {price.toLocaleString('uk-UA')} ₴
          </p>

          {qty > 0 ? (
            <div className="flex items-center gap-0.5 bg-ink rounded-xl p-0.5 shrink-0">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={handleDecrement}
                className="rounded-lg text-white hover:bg-white/10 hover:text-white"
                aria-label="Зменшити"
              >
                <Minus className="size-3" />
              </Button>
              <span className="w-5 text-center text-sm font-black text-white">{qty}</span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={handleIncrement}
                className="rounded-lg text-white hover:bg-white/10 hover:text-white"
                aria-label="Збільшити"
              >
                <Plus className="size-3" />
              </Button>
            </div>
          ) : (
            <Button
              size="icon"
              onClick={handleAddToCart}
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
