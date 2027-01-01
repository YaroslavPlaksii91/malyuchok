import type { ProductCardProps } from '@/components/ProductCard'
import { isAvailable } from '@/lib/availability'
import type { Product } from '@/payload-types'

export function toProductCardProps(product: Product): ProductCardProps {
  const image = product.images?.[0]

  return {
    id: String(product.id),
    href: `/product/${product.slug}`,
    title: product.title,
    summary: product.summary ?? undefined,
    price: product.price,
    image: (typeof image === 'object' && image.url) || undefined,
    isAvailable: isAvailable(product),
    isUsed: product.condition === 'used',
  }
}
