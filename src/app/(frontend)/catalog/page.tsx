import type { Metadata } from 'next'
import { CatalogPage } from '@/components/catalog/CatalogPage'

export const metadata: Metadata = {
  title: 'Каталог',
  description:
    'Дитячі товари, нові й вживані: візочки, ляльки реборн, велосипеди, автокрісла, іграшки. Доставка Новою поштою по всій Україні.',
  alternates: { canonical: '/catalog' },
}

export default function Page() {
  return <CatalogPage />
}
