import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Малючок — дитячий магазин' },
  description: 'Найкращі дитячі товари: коляски, велосипеди, самокати, автокрісла та ще більше. Доставка по всій Україні.',
  openGraph: {
    title: 'Малючок — дитячий магазин',
    description: 'Найкращі дитячі товари: коляски, велосипеди, самокати, автокрісла та ще більше.',
    url: 'https://malyuchok.com.ua',
  },
}

import { HeroSection } from '@/components/sections/HeroSection'
import { CategoriesSection } from '@/components/sections/CategoriesSection'
import { FeaturedProducts } from '@/components/sections/FeaturedProducts'
import { WhyUsSection } from '@/components/sections/WhyUsSection'
import { BrandsStrip } from '@/components/sections/BrandsStrip'
import { CTASection } from '@/components/sections/CTASection'
import { ReviewsSection } from '@/components/sections/ReviewsSection'
import { GallerySection } from '@/components/sections/GallerySection'

export default async function HomePage() {
  return (
    <>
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
