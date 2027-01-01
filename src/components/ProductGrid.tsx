import { ProductCard, type ProductCardProps } from '@/components/ProductCard'
import { cn } from '@/lib/utils'

interface Props {
  products: ProductCardProps[]
  /* stack: one under another, compact: the same with small cards, strip: in a row to swipe */
  phoneLayout?: 'stack' | 'compact' | 'strip'
  eagerCount?: number
  className?: string
}

export function ProductGrid({ products, phoneLayout = 'stack', eagerCount = 0, className }: Props) {
  return (
    <div
      className={cn(
        'grid gap-x-6 gap-y-3.5 md:grid-cols-2 md:gap-y-7 lg:grid-cols-3',
        phoneLayout === 'strip' &&
          'no-scrollbar max-md:-mx-4 max-md:-mb-10 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:px-4 max-md:pb-10 max-md:*:w-76.5 max-md:*:shrink-0 max-md:*:snap-center',
        className,
      )}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          {...product}
          compact={phoneLayout === 'compact'}
          eager={index < eagerCount}
        />
      ))}
    </div>
  )
}
