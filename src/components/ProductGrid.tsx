import { ProductCard } from '@/components/ProductCard'
import { toProductCardProps } from '@/lib/productCard'
import type { Product } from '@/payload-types'

interface Props {
  products: Product[]
  compact?: boolean
}

export function ProductGrid({ products, compact }: Props) {
  return (
    <div className="grid gap-x-6 gap-y-3.5 md:grid-cols-2 md:gap-y-7 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} {...toProductCardProps(product)} compact={compact} />
      ))}
    </div>
  )
}
