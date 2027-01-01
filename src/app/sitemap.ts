import type { MetadataRoute } from 'next'
import { cachedFind } from '@/lib/payload-cache'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-dynamic'

const STATIC_PATHS = ['', '/catalog', '/about', '/contact', '/info', '/privacy']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ docs: categories }, { docs: products }] = await Promise.all([
    cachedFind({
      collection: 'categories',
      select: { slug: true, updatedAt: true },
      depth: 0,
      pagination: false,
    }),
    cachedFind({
      collection: 'products',
      select: { slug: true, updatedAt: true },
      depth: 0,
      pagination: false,
    }),
  ])

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...categories.flatMap((c) =>
      c.slug ? [{ url: `${SITE_URL}/category/${c.slug}`, lastModified: c.updatedAt }] : [],
    ),
    ...products.map((p) => ({ url: `${SITE_URL}/product/${p.slug}`, lastModified: p.updatedAt })),
  ]
}
