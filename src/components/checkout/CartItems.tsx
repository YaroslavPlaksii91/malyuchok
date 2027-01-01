'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MAX_QUANTITY } from '@/lib/order-limits'
import { countProducts } from '@/lib/plural'
import { formatPrice } from '@/lib/price'
import { useCart, type CartItem } from '@/store/cartStore'

function Row({ item }: { item: CartItem }) {
  const { id, title, summary, href, image, price, quantity, unavailable } = item
  const limit = item.limit ?? MAX_QUANTITY
  const removeItem = useCart((state) => state.removeItem)
  const updateQuantity = useCart((state) => state.updateQuantity)

  return (
    <li className="flex gap-4 border-t border-night-control-hover py-4.5">
      <span className="relative h-28 w-23 shrink-0 overflow-hidden rounded-lg bg-night-control">
        {image && <Image src={image} alt="" fill sizes="92px" className="object-cover" />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex gap-2">
          <p className="min-w-0 flex-1 text-lg/snug font-extrabold">
            {href ? (
              <Link href={href} className="hover:text-link">
                {title}
              </Link>
            ) : (
              title
            )}
          </p>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Прибрати: ${title}`}
            onClick={() => removeItem(id)}
            className="-mt-2.5 -mr-3"
          >
            <X />
          </Button>
        </div>
        {summary && <p className="text-sm text-muted-foreground">{summary}</p>}
        <div className="mt-auto flex min-h-11 flex-wrap items-center justify-between gap-x-2.5 gap-y-1.5">
          {unavailable ? (
            <p className="font-extrabold text-night-destructive">Немає в наявності</p>
          ) : (
            <p className="text-xl font-extrabold whitespace-nowrap">
              {formatPrice(price * quantity)}
            </p>
          )}
          {!unavailable && limit > 1 && (
            <div className="flex items-center gap-1">
              <Button
                variant="night"
                size="icon-sm"
                aria-label="Менше"
                disabled={quantity <= 1}
                onClick={() => updateQuantity(id, quantity - 1)}
              >
                <Minus />
              </Button>
              <span aria-live="polite" className="min-w-7.5 text-center text-lg font-extrabold">
                {quantity}
              </span>
              <Button
                variant="night"
                size="icon-sm"
                aria-label="Більше"
                disabled={quantity >= limit}
                onClick={() => updateQuantity(id, quantity + 1)}
              >
                <Plus />
              </Button>
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

export function CartItems({ items }: { items: CartItem[] }) {
  const count = items.reduce((sum, { quantity }) => sum + quantity, 0)

  return (
    <>
      <div className="flex items-baseline justify-between gap-3 pb-4.5">
        <h2>У кошику</h2>
        <p className="font-bold text-muted-foreground">{countProducts(count)}</p>
      </div>
      <ul>
        {items.map((item) => (
          <Row key={item.id} item={item} />
        ))}
      </ul>
    </>
  )
}
