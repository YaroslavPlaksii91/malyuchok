import type { Metadata } from 'next'
import Link from 'next/link'
import { Categories } from '@/components/home/Categories'
import { Hero } from '@/components/home/Hero'
import { HowToOrder } from '@/components/home/HowToOrder'
import { VisitShop } from '@/components/home/VisitShop'
import { JsonLd } from '@/components/JsonLd'
import { PageSection } from '@/components/layout/PageSection'
import { ProductGrid } from '@/components/ProductGrid'
import { Button } from '@/components/ui/button'
import { AVAILABLE_WHERE } from '@/lib/availability'
import { fetchCategories } from '@/lib/categories'
import { openGraph } from '@/lib/metadata'
import { cachedFind } from '@/lib/payload-cache'
import { toProductCardProps } from '@/lib/productCard'
import { PRODUCT_CARD_QUERY } from '@/lib/productQuery'
import { fetchSettings } from '@/lib/site-settings'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import type { Product, SiteSetting } from '@/payload-types'

const TITLE = 'Малючок — дитячий магазин'
const DESCRIPTION =
  'Візочки, ляльки реборн, велосипеди, автокрісла та іграшки, нові й вживані. Магазин у Збаражі, доставка Новою поштою по всій Україні, оплата при отриманні.'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    openGraph: await openGraph({ title: TITLE, description: DESCRIPTION, url: '/' }),
    alternates: { canonical: '/' },
  }
}

async function fetchNewest(condition: Product['condition'], limit: number) {
  const { docs } = await cachedFind({
    collection: 'products',
    ...PRODUCT_CARD_QUERY,
    where: { condition: { equals: condition }, ...AVAILABLE_WHERE },
    sort: '-createdAt',
    limit,
  })
  return docs.map(toProductCardProps)
}

function storeJsonLd(settings: SiteSetting | null) {
  const { phone, email, address, instagram, facebook, tiktok } = settings ?? {}
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    telephone: phone || undefined,
    email: email || undefined,
    address: address
      ? { '@type': 'PostalAddress', streetAddress: address, addressCountry: 'UA' }
      : undefined,
    sameAs: [instagram, facebook, tiktok].filter(Boolean),
  }
}

export default async function HomePage() {
  const [settings, categories, newProducts, usedProducts] = await Promise.all([
    fetchSettings(),
    fetchCategories(),
    fetchNewest('new', 6),
    fetchNewest('used', 3),
  ])
  const hasUsed = usedProducts.length > 0

  return (
    <div className="page-sheet">
      <JsonLd data={storeJsonLd(settings)} />
      <Hero />
      <Categories categories={categories} />

      {newProducts.length > 0 && (
        <PageSection tone="linen" after="night">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
            <h2>Нові надходження</h2>
            <Button asChild variant="outline" className="max-md:order-1">
              <Link href="/catalog">Весь каталог</Link>
            </Button>
            <ProductGrid
              products={newProducts}
              className="max-md:[&>:nth-child(n+4)]:hidden md:col-span-2 md:max-lg:[&>:nth-child(n+5)]:hidden"
            />
          </div>
        </PageSection>
      )}

      {hasUsed && (
        <PageSection tone="sand" after="linen">
          <div className="grid gap-x-5.5 gap-y-8 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-[15rem_minmax(0,1fr)] xl:items-center xl:gap-x-9">
            <div className="flex flex-col items-start gap-5 md:max-lg:self-center">
              <h2>Вживане в доброму стані</h2>
              <p className="text-lg">
                Кожна річ є в одному екземплярі. Сліди користування описуємо й показуємо на фото.
              </p>
              <Button asChild variant="night" className="max-md:w-full">
                <Link href="/catalog?condition=used">Усе вживане</Link>
              </Button>
            </div>
            <ProductGrid
              products={usedProducts}
              phoneLayout="strip"
              className="md:max-lg:contents"
            />
          </div>
        </PageSection>
      )}

      <PageSection tone="night" after={hasUsed ? 'sand' : 'linen'} className="overflow-clip">
        <HowToOrder />
      </PageSection>

      <PageSection tone="linen" after="night" className="pb-30 md:pb-32">
        <VisitShop photo={settings?.shopPhoto} />
      </PageSection>
    </div>
  )
}
