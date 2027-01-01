'use client'

import Link from 'next/link'
import { BasketIcon } from '@/components/icons/BasketIcon'
import { Button } from '@/components/ui/button'
import { useHydrated } from '@/hooks/useHydrated'
import { useCart } from '@/store/cartStore'

export function CartLink() {
  const total = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0))
  const count = useHydrated() ? total : 0

  return (
    <Button
      asChild
      variant="cream"
      className="relative min-h-12.5 min-w-12.5 px-3.5 text-base lg:px-4"
    >
      <Link href="/cart" aria-label={count ? `Кошик, товарів: ${count}` : 'Кошик'}>
        <BasketIcon />
        <span className="hidden lg:inline">Кошик</span>
        {count > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-extrabold text-primary-foreground ring-3 ring-night">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </Link>
    </Button>
  )
}
