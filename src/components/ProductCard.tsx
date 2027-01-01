import Image from 'next/image'
import Link from 'next/link'
import { AddToCartButton } from '@/components/AddToCartButton'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/price'
import { cn } from '@/lib/utils'

export interface ProductCardProps {
  id: string
  href: string
  title: string
  summary?: string
  price: number
  image?: string
  isAvailable: boolean
  isUsed: boolean
  /* On phones puts the photo on the left, so more products fit on the screen */
  compact?: boolean
  /* For photos visible right after the page opens */
  eager?: boolean
}

export function ProductCard({
  id,
  href,
  title,
  summary,
  price,
  image,
  isAvailable,
  isUsed,
  compact = false,
  eager = false,
}: ProductCardProps) {
  return (
    <article
      className={cn(
        'group @container relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-card',
        compact &&
          'max-md:grid max-md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-md:grid-rows-[1fr_auto] max-md:rounded-2xl',
      )}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          'relative block aspect-[1/1.08] overflow-hidden bg-muted',
          compact && 'max-md:row-span-2 max-md:aspect-auto max-md:min-h-46.5',
        )}
      >
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            loading={eager ? 'eager' : 'lazy'}
            sizes={`(min-width: 1024px) 412px, (min-width: 768px) 50vw, ${compact ? '142px' : '100vw'}`}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
            Фото незабаром
          </span>
        )}
      </Link>

      <div
        className={cn(
          'absolute top-4 left-4 flex flex-col gap-1.5',
          compact && 'max-md:top-2 max-md:left-2',
        )}
      >
        {!isAvailable && <Badge variant="expected">Очікується</Badge>}
        {isAvailable && isUsed && <Badge variant="used">Вживаний</Badge>}
      </div>

      <div
        className={cn(
          'order-last flex flex-col gap-1.5 px-6 pt-2 pb-6.5',
          compact && 'max-md:order-none max-md:gap-1 max-md:px-4 max-md:pt-4 max-md:pb-1',
        )}
      >
        <h3 className={cn(compact && 'max-md:text-xl/tight')}>
          <Link href={href} className="hover:text-link">
            {title}
          </Link>
        </h3>
        <p className={cn('text-muted-foreground', compact && 'max-md:text-xs')}>
          {isAvailable ? summary : 'Скоро буде в магазині'}
        </p>
      </div>

      <div
        className={cn(
          'relative -mt-8.5 flex min-h-17 items-center justify-between gap-1 px-2.5',
          compact && 'max-md:mt-0 max-md:min-h-14.5 max-md:pr-2 max-md:pb-2 max-md:pl-4',
        )}
      >
        <span
          className={cn(
            'flex min-h-14.5 items-center rounded-xl rounded-bl-[0.375rem] border-5 border-card bg-night-raised px-4 text-2xl font-extrabold whitespace-nowrap text-night-foreground',
            compact
              ? 'md:@max-xs:px-3 md:@max-xs:text-xl max-md:min-h-0 max-md:border-0 max-md:bg-transparent max-md:px-0 max-md:text-[1.4375rem] max-md:text-foreground'
              : '@max-xs:px-3 @max-xs:text-xl',
          )}
        >
          {formatPrice(price)}
        </span>
        {isAvailable && (
          <AddToCartButton
            product={{ id, href, title, summary, price, image }}
            className={cn(
              'min-h-14.5 border-5 border-card pr-4 pl-3.5 shadow-none hover:shadow-none',
              compact
                ? 'md:@max-xs:px-4 md:@max-xs:[&_svg]:hidden max-md:size-13 max-md:min-h-0 max-md:border-0 max-md:p-0 max-md:[&_span]:sr-only'
                : '@max-xs:px-4 @max-xs:[&_svg]:hidden',
            )}
          />
        )}
      </div>
    </article>
  )
}
