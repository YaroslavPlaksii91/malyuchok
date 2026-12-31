import type { Product, Media } from '@/payload-types'

export function toProductCardProps(p: Product) {
  const firstImage = p.images?.[0]
  const media = typeof firstImage === 'object' && firstImage !== null ? (firstImage as Media) : null

  return {
    id: String(p.id),
    title: p.title,
    price: p.price,
    imageUrl: media?.url ?? undefined,
    imageAlt: p.title,
    inStock: p.inStock ?? true,
    isPopular: p.isPopular ?? false,
    condition: p.condition,
    ageRecommendation: p.ageRange ?? undefined,
  }
}
