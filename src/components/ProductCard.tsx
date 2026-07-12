'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart, Minus, Plus } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { useWishlist } from '@/store/wishlistStore'

interface ProductCardProps {
  id: string
  title: string
  price: number
  brand: string
  imageUrl?: string
  imageAlt?: string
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
            <span className="text-[10px] font-black bg-primary text-white px-2.5 py-1 rounded-full">
              Хіт
            </span>
          )}
          {!inStock && (
            <span className="text-[10px] font-black bg-muted text-muted-foreground px-2.5 py-1 rounded-full">
              Немає
            </span>
          )}
          {condition === 'used' && (
            <span className="text-[10px] font-black bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">
              Вживаний
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Прибрати з обраного' : 'Додати в обране'}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            wishlisted
              ? 'bg-rose-500 text-white shadow-md'
              : 'bg-white/70 backdrop-blur-sm text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt || title}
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
            <button
              onClick={handleAddToCart}
              className="w-full py-3 bg-ink text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary transition-colors duration-200"
            >
              <ShoppingCart className="w-4 h-4" />
              В кошик
            </button>
          </div>
        )}
      </Link>

      {/* ── Info ──────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-4 gap-1">

        {/* Brand + age */}
        <div className="flex items-center justify-between gap-2">
          {brand && (
            <span className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-text-quaternary">
              {brand}
            </span>
          )}
          {ageRecommendation && (
            <span className="text-[10px] font-bold text-text-quaternary shrink-0">
              {ageRecommendation} р.
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/product/${id}`}>
          <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-snug hover:text-primary transition-colors duration-150 mt-0.5">
            {title}
          </h3>
        </Link>

        {/* Price + qty controls */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <p className="text-lg font-black text-foreground leading-none">
            {price.toLocaleString('uk-UA')} ₴
          </p>

          {qty > 0 ? (
            <div className="flex items-center gap-0.5 bg-ink rounded-xl p-0.5 shrink-0">
              <button
                onClick={handleDecrement}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
                aria-label="Зменшити"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-5 text-center text-sm font-black text-white">{qty}</span>
              <button
                onClick={handleIncrement}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
                aria-label="Збільшити"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              aria-label="В кошик"
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                inStock
                  ? 'bg-ink text-white hover:bg-primary'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
