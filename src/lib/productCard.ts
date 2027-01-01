import type { Product, Media } from '@/payload-types'
import { isAvailable } from '@/lib/availability'

export function toProductCardProps(p: Product) {
  const firstImage = p.images?.[0]
  const media = typeof firstImage === 'object' && firstImage !== null ? (firstImage as Media) : null

  return {
    id: String(p.id),
    href: `/product/${p.slug}`,
    title: p.title,
    summary: p.summary ?? undefined,
    price: p.price,
    imageUrl: media?.url ?? undefined,
    imageAlt: p.title,
    inStock: isAvailable(p),
    isPopular: p.isPopular ?? false,
    condition: p.condition,
    ageRecommendation: p.ageRange ?? undefined,
  }
}
