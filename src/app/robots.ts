import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  // Keep the test site out of search results
  if (SITE_URL.endsWith('.workers.dev')) return { rules: { userAgent: '*', disallow: '/' } }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/', '/cart', '/checkout', '/wishlist'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
