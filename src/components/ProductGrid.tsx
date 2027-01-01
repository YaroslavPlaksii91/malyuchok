import { ProductCard, type ProductCardProps } from '@/components/ProductCard'

interface Props {
  products: ProductCardProps[]
  compact?: boolean
  eagerCount?: number
}

export function ProductGrid({ products, compact, eagerCount = 0 }: Props) {
  return (
    <div className="grid gap-x-6 gap-y-3.5 md:grid-cols-2 md:gap-y-7 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.id} {...product} compact={compact} eager={index < eagerCount} />
      ))}
    </div>
  )
}
