import type { Metadata } from 'next'
import { fetchSettings } from '@/lib/site-settings'
import { SITE_NAME } from '@/lib/site'

type OpenGraph = NonNullable<Metadata['openGraph']>

export async function defaultOgImages() {
  const settings = await fetchSettings()
  const image = settings?.ogImage
  if (typeof image !== 'object' || !image?.url) return undefined
  return [
    {
      url: image.url,
      width: image.width ?? undefined,
      height: image.height ?? undefined,
      alt: image.alt || SITE_NAME,
    },
  ]
}

export async function openGraph(overrides: OpenGraph = {}): Promise<OpenGraph> {
  const images = overrides.images ?? (await defaultOgImages())
  return {
    siteName: SITE_NAME,
    locale: 'uk_UA',
    type: 'website',
    ...overrides,
    ...(images ? { images } : {}),
  }
}
