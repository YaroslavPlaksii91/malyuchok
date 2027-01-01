import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Check, Phone } from 'lucide-react'
import { AddToCartButton } from '@/components/AddToCartButton'
import { CopyPhoneButton } from '@/components/CopyPhoneButton'
import { JsonLd } from '@/components/JsonLd'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { PageSection } from '@/components/layout/PageSection'
import { ProductCondition } from '@/components/product/ProductCondition'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductPerks } from '@/components/product/ProductPerks'
import { fetchRelatedProducts, RelatedProducts } from '@/components/product/RelatedProducts'
import { StickyCartBar } from '@/components/product/StickyCartBar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { productImageAlt } from '@/lib/alt'
import { isAvailable } from '@/lib/availability'
import { openGraph } from '@/lib/metadata'
import { cachedFind } from '@/lib/payload-cache'
import { phoneHref } from '@/lib/phone'
import { formatPrice } from '@/lib/price'
import { breadcrumbJsonLd, productJsonLd } from '@/lib/product-json-ld'
import { fetchSettings } from '@/lib/site-settings'
import type { Product } from '@/payload-types'

interface Props {
  params: Promise<{ slug: string }>
}

// Product pages are rendered on the first visit and cached
export const generateStaticParams = () => []

async function fetchProduct({ params }: Props): Promise<Product | undefined> {
  const { slug } = await params
  const { docs } = await cachedFind({
    collection: 'products',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })
  return docs[0]
}

function getPhotos({ images, title }: Product) {
  return (images ?? [])
    .flatMap((image) => (typeof image === 'object' && image.url ? [image.url] : []))
    .map((url, index) => ({ url, alt: productImageAlt(title, index) }))
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const product = await fetchProduct(props)
  if (!product) return {}
  const url = `/product/${product.slug}`
  const description = (product.description ?? product.summary)?.slice(0, 155)
  const [photo] = getPhotos(product)
  return {
    title: product.title,
    description,
    alternates: { canonical: url },
    openGraph: await openGraph({
      title: product.title,
      description,
      url,
      ...(photo && { images: [photo] }),
    }),
  }
}

export default async function ProductPage(props: Props) {
  const product = await fetchProduct(props)
  if (!product) notFound()

  const { id, title, summary, price, description, stock } = product
  const category = typeof product.category === 'object' ? product.category : undefined
  const [settings, related] = await Promise.all([
    fetchSettings(),
    fetchRelatedProducts(id, category?.id ?? 0),
  ])
  const phone = settings?.phone
  const photos = getPhotos(product)
  const available = isAvailable(product)
  const isUsed = product.condition === 'used'
  const characteristics = product.characteristics ?? []
  const features = product.features ?? []
  const hasCondition = isUsed && Boolean(product.usageNotes || product.defects?.length)
  const highlights = [
    ...characteristics.slice(0, 2),
    { key: 'Стан', value: isUsed ? 'Вживаний' : 'Новий' },
  ]
  const parents = [
    { href: '/catalog', label: 'Каталог' },
    ...(category ? [{ href: `/category/${category.slug}`, label: category.name }] : []),
  ]
  const cartProduct = {
    id: String(id),
    href: `/product/${product.slug}`,
    title,
    summary: summary ?? undefined,
    price,
    image: photos[0]?.url,
  }

  return (
    <>
      <JsonLd
        data={productJsonLd(
          product,
          photos.map(({ url }) => url),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([...parents, { href: `/product/${product.slug}`, label: title }])}
      />

      <div className="surface-night">
        <div className="page-container flex flex-col gap-3.5 pb-13 md:gap-6 md:pt-3.5 md:pb-19">
          <Breadcrumbs parents={parents} />
          <div className="flex flex-col gap-5.5 md:flex-row md:gap-8 lg:gap-10 xl:gap-15">
            <ProductGallery photos={photos}>
              {isUsed && <Badge variant="used">Вживаний</Badge>}
            </ProductGallery>

            <div className="relative flex min-w-0 flex-1 flex-col gap-5 lg:gap-6.5">
              <div className="flex flex-col gap-3.5 max-md:contents">
                <h1 className="md:max-lg:text-[2.25rem]">{title}</h1>
                {summary && (
                  <p className="text-lg text-muted-foreground max-md:order-4 lg:text-xl">
                    {summary}
                  </p>
                )}
              </div>

              <dl className="flex gap-2 max-md:order-3 xl:gap-3">
                {highlights.map(({ key, value }) => (
                  <div
                    key={key}
                    className="min-w-0 flex-1 rounded-lg bg-night-raised px-3 py-3.5 xl:rounded-xl xl:px-4.5"
                  >
                    <dt className="text-sm font-bold text-muted-foreground">{key}</dt>
                    <dd className="font-extrabold xl:text-xl/tight">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5 max-md:order-1">
                <p className="text-[2.875rem]/none font-extrabold whitespace-nowrap xl:text-[3.375rem]/none">
                  {formatPrice(price)}
                </p>
                {available ? (
                  <p className="flex items-center gap-2 text-lg font-extrabold text-night-success before:size-2.5 before:rounded-full before:bg-current">
                    {stock === 1 ? 'Один екземпляр' : 'Є в наявності'}
                  </p>
                ) : (
                  <p className="text-lg font-extrabold text-primary">Очікується</p>
                )}
              </div>

              <div className="flex flex-col gap-3.5 max-md:order-2">
                {available ? (
                  <AddToCartButton
                    product={cartProduct}
                    addedText="Додано. Оформити замовлення"
                    addedVariant="default"
                    className="min-h-17.5 px-4 text-xl xl:text-[1.375rem]"
                  />
                ) : (
                  <>
                    <p>Товар скоро буде в магазині. Зателефонуйте, підкажемо, коли саме.</p>
                    {phone && (
                      <Button asChild size="lg">
                        <a href={phoneHref(phone)}>
                          <Phone />
                          Зателефонувати
                        </a>
                      </Button>
                    )}
                  </>
                )}
                {phone && (
                  <div className="flex items-center gap-5.5 pt-1">
                    <a
                      href={phoneHref(phone)}
                      className="flex min-w-0 items-center gap-3.5 hover:text-link"
                    >
                      <Phone className="size-7 shrink-0 text-primary" strokeWidth={1.7} />
                      <span>
                        <span className="block text-sm font-bold text-muted-foreground">
                          Є питання? Телефон і Viber
                        </span>
                        <span className="text-2xl font-extrabold whitespace-nowrap">{phone}</span>
                      </span>
                    </a>
                    <CopyPhoneButton phone={phone} />
                  </div>
                )}
              </div>

              <div className="max-md:order-5">
                <ProductPerks />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-sheet relative">
        {(description || features.length > 0 || characteristics.length > 0) && (
          <PageSection tone="linen" after="night">
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-9 lg:gap-11 xl:gap-20">
              {(description || features.length > 0) && (
                <div className="flex min-w-0 flex-1 flex-col gap-6">
                  <h2>Про товар</h2>
                  {description && (
                    <p className="text-lg/relaxed whitespace-pre-line xl:text-xl/relaxed">
                      {description}
                    </p>
                  )}
                  {features.length > 0 && (
                    <ul className="grid gap-x-6 gap-y-3.5 xl:grid-cols-2">
                      {features.map(({ id, text }) => (
                        <li key={id} className="flex items-center gap-3 text-lg/snug font-bold">
                          <span className="flex size-9.5 shrink-0 items-center justify-center rounded-full bg-primary">
                            <Check className="size-5" aria-hidden="true" />
                          </span>
                          {text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              {characteristics.length > 0 && (
                <div className="panel min-w-0 flex-1 xl:max-w-140">
                  <h2 className="mb-4">Характеристики</h2>
                  <dl>
                    {characteristics.map(({ id, key, value }) => (
                      <div
                        key={id}
                        className="flex items-baseline justify-between gap-6 border-t py-3.5 text-lg/snug"
                      >
                        <dt className="text-muted-foreground">{key}</dt>
                        <dd className="text-right font-extrabold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </PageSection>
        )}

        {hasCondition && (
          <PageSection tone="sand" after="linen">
            <ProductCondition {...product} />
          </PageSection>
        )}

        {related.length > 0 && (
          <PageSection
            tone={hasCondition ? 'linen' : 'sand'}
            after={hasCondition ? 'sand' : 'linen'}
            className="pb-42 md:pb-48"
          >
            <RelatedProducts products={related} />
          </PageSection>
        )}

        {available && <StickyCartBar product={cartProduct} />}
      </div>
    </>
  )
}
