import Image from 'next/image'
import { AddToCartButton } from '@/components/AddToCartButton'
import { formatPrice } from '@/lib/price'
import type { CartItem } from '@/store/cartStore'

/*
 * Follows the bottom of the screen. It lives in a layer that starts lower than its parent,
 * so it appears only when the main button has scrolled away.
 */
export function StickyCartBar({ product }: { product: Omit<CartItem, 'quantity'> }) {
  const { title, price, image } = product

  return (
    <div className="pointer-events-none absolute inset-x-0 top-[min(35rem,50%)] bottom-12 z-10 max-md:top-[min(40rem,50%)]">
      <div className="sticky top-[calc(100dvh-6rem)] px-3 pb-3.5 md:top-[calc(100dvh-7.25rem)] md:px-10 md:pb-9">
        <div className="surface-night pointer-events-auto mx-auto flex max-w-245 items-center gap-3 rounded-full bg-night-raised p-2 shadow-bar md:gap-4.5 md:px-3 md:py-2.5">
          {image && (
            <Image
              src={image}
              alt=""
              width={60}
              height={60}
              className="size-13 rounded-full object-cover md:size-15"
            />
          )}
          <p className="hidden min-w-0 flex-1 truncate font-heading text-[1.4375rem] font-bold md:block">
            {title}
          </p>
          <p className="grow text-xl font-extrabold whitespace-nowrap md:grow-0 md:text-2xl">
            {formatPrice(price)}
          </p>
          <AddToCartButton
            product={product}
            className="px-4 shadow-none hover:shadow-none md:px-6"
          />
        </div>
      </div>
    </div>
  )
}
