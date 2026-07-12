import type { Product, Media, Brand } from '@/payload-types'

export function toProductCardProps(p: Product) {
  const firstImage = p.images?.[0]
  const media = typeof firstImage === 'object' && firstImage !== null ? (firstImage as Media) : null
  const brandName = typeof p.brand === 'object' && p.brand !== null ? (p.brand as Brand).name : ''

  return {
    id: String(p.id),
    title: p.title,
    price: p.price,
    brand: brandName,
    imageUrl: media?.url ?? undefined,
    imageAlt: media?.alt ?? p.title,
    inStock: p.inStock ?? true,
    isPopular: p.isPopular ?? false,
    condition: p.condition,
    ageRecommendation: p.ageRange ?? undefined,
  }
}
