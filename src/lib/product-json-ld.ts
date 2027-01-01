import { isAvailable } from '@/lib/availability'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import type { Product } from '@/payload-types'

const absolute = (path: string) => new URL(path, SITE_URL).href

export function productJsonLd(product: Product, images: string[]) {
  const { title, description, summary, category, condition, price, slug } = product
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description: description ?? summary ?? undefined,
    image: images.map(absolute),
    category: typeof category === 'object' ? category.name : undefined,
    itemCondition: `https://schema.org/${condition === 'used' ? 'UsedCondition' : 'NewCondition'}`,
    offers: {
      '@type': 'Offer',
      url: absolute(`/product/${slug}`),
      price,
      priceCurrency: 'UAH',
      availability: `https://schema.org/${isAvailable(product) ? 'InStock' : 'OutOfStock'}`,
    },
  }
}

export function breadcrumbJsonLd(items: { href: string; label: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ href: '/', label: SITE_NAME }, ...items].map(({ href, label }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      item: absolute(href),
    })),
  }
}
