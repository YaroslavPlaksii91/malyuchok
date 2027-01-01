'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Minus, Plus } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { useHydrated } from '@/hooks/useHydrated'
import { Button } from '@/components/ui/button'

interface ProductCardProps {
  id: string
  href: string
  title: string
  summary?: string
  price: number
  imageUrl?: string
  imageAlt: string
  inStock?: boolean
  isPopular?: boolean
  condition?: 'new' | 'used'
  ageRecommendation?: string
}

export function ProductCard({
  id,
  href,
  title,
  summary,
  price,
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

  const qty = hydrated ? storedQty : 0
  const snapshot = { id, title, price, image: imageUrl }

  return (
    <div className="group flex flex-col bg-card rounded-[22px] border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square bg-muted overflow-hidden">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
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
              Очікується
            </span>
          )}
          {condition === 'used' && (
            <span className="text-[11px] font-black bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">
              Вживаний
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4 gap-1">
        {ageRecommendation && (
          <span className="text-[11px] font-bold text-muted-foreground shrink-0">
            {ageRecommendation} р.
          </span>
        )}

        <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-snug mt-0.5">
          <Link href={href} className="hover:text-link transition-colors duration-150">
            {title}
          </Link>
        </h3>
        {summary && <p className="text-sm text-muted-foreground">{summary}</p>}

        <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-black text-foreground leading-none whitespace-nowrap">
            {price.toLocaleString('uk-UA')} ₴
          </p>

          {qty > 0 ? (
            <div className="flex items-center gap-0.5 bg-night rounded-xl p-0.5 shrink-0">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => updateQuantity(id, qty - 1)}
                className="rounded-lg text-white hover:bg-card/10 hover:text-white"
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
                className="rounded-lg text-white hover:bg-card/10 hover:text-white"
                aria-label="Збільшити кількість"
              >
                <Plus className="size-3" />
              </Button>
            </div>
          ) : inStock ? (
            <Button
              size="icon"
              onClick={() => addItem(snapshot)}
              aria-label="В кошик"
              className="rounded-xl bg-night text-white hover:bg-primary hover:text-primary-foreground"
            >
              <ShoppingCart className="size-4" />
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
