'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'
import { useRef } from 'react'
import { BasketIcon } from '@/components/icons/BasketIcon'
import { Button } from '@/components/ui/button'
import { useHydrated } from '@/hooks/useHydrated'
import { useCart, type CartItem } from '@/store/cartStore'

interface Props {
  product: Omit<CartItem, 'quantity'>
  className?: string
  addedText?: string
  addedVariant?: 'night' | 'default'
}

export function AddToCartButton({
  product,
  className,
  addedText = 'У кошику',
  addedVariant = 'night',
}: Props) {
  const addItem = useCart((state) => state.addItem)
  const isStored = useCart((state) => state.items.some(({ id }) => id === product.id))
  const justAdded = useRef(false)

  if (useHydrated() && isStored) {
    return (
      <Button asChild variant={addedVariant} className={className}>
        <Link
          href="/cart"
          ref={(link) => {
            // The link replaces the pressed button, without this keyboard users lose their place
            if (link && justAdded.current) link.focus()
            justAdded.current = false
          }}
        >
          <Check />
          <span>{addedText}</span>
        </Link>
      </Button>
    )
  }

  return (
    <Button
      className={className}
      onClick={() => {
        justAdded.current = true
        addItem(product)
      }}
    >
      <BasketIcon />
      <span>У кошик</span>
    </Button>
  )
}
