import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { CategoriesSection } from '@/components/sections/CategoriesSection'
import { FeaturedProducts } from '@/components/sections/FeaturedProducts'
import { WhyUsSection } from '@/components/sections/WhyUsSection'
import { BrandsStrip } from '@/components/sections/BrandsStrip'
import { CTASection } from '@/components/sections/CTASection'
import { ReviewsSection } from '@/components/sections/ReviewsSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { JsonLd } from '@/components/JsonLd'
import { fetchSettings } from '@/lib/site-settings'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { openGraph } from '@/lib/metadata'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: 'Малючок — дитячий магазин' },
    description:
      'Найкращі дитячі товари: коляски, велосипеди, самокати, автокрісла та ще більше. Доставка по всій Україні.',
    openGraph: await openGraph({
      title: 'Малючок — дитячий магазин',
      description:
        'Найкращі дитячі товари: коляски, велосипеди, самокати, автокрісла та ще більше.',
      url: '/',
    }),
    alternates: { canonical: '/' },
  }
}

export default async function HomePage() {
  const settings = await fetchSettings()
  const sameAs = [settings?.instagram, settings?.facebook, settings?.tiktok].filter(
    (url): url is string => Boolean(url),
  )
  const storeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    telephone: settings?.phone || undefined,
    email: settings?.email || undefined,
    address: settings?.address
      ? { '@type': 'PostalAddress', streetAddress: settings.address, addressCountry: 'UA' }
      : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  }

  return (
    <>
      <JsonLd data={storeJsonLd} />
      <HeroSection />
      <CategoriesSection />
      <WhyUsSection />
      <FeaturedProducts />
      <BrandsStrip />
      <CTASection />
      <ReviewsSection />
      <GallerySection />
    </>
  )
}
