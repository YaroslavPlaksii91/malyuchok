'use client'

import { AddToCartButton } from './AddToCartButton'

interface Props {
  product: {
    id: string
    title: string
    price: number
    brand: string
    image?: string
  }
  disabled?: boolean
}

export function StickyCartBar({ product, disabled = false }: Props) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-card/95 backdrop-blur-sm border-t border-border shadow-lg safe-area-inset-bottom">
      <div className="flex items-center gap-4 px-4 py-3 max-w-lg mx-auto">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground truncate leading-tight">{product.title}</p>
          <p className="text-lg font-black text-foreground leading-tight">
            {product.price.toLocaleString('uk-UA')} ₴
          </p>
        </div>
        <AddToCartButton
          product={product}
          disabled={disabled}
          size="default"
          className="rounded-xl font-bold shrink-0 px-6"
        />
      </div>
    </div>
  )
}
