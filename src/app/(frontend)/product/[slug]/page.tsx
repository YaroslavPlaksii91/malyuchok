import { cachedFind } from '@/lib/payload-cache'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ProductGallery } from '@/components/ProductGallery'
import { RelatedProducts } from '@/components/RelatedProducts'
import { StickyCartBar } from '@/components/StickyCartBar'
import { AddToCartButton } from '@/components/AddToCartButton'
import { JsonLd } from '@/components/JsonLd'
import type { Media, Product } from '@/payload-types'
import type { Metadata } from 'next'
import { openGraph } from '@/lib/metadata'
import { cache } from 'react'
import { SITE_URL } from '@/lib/site'
import { productImageAlt } from '@/lib/alt'
import { isAvailable } from '@/lib/availability'
import { fetchSettings } from '@/lib/site-settings'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface Props {
  params: Promise<{ slug: string }>
}

// Product pages are rendered on the first visit and cached
export const generateStaticParams = () => []

const getProduct = cache(async (slug: string) => {
  const { docs } = await cachedFind({
    collection: 'products',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })
  return docs[0]
})

function firstImageUrl(product: Product): string | undefined {
  const first = product.images?.[0]
  return typeof first === 'object' && first?.url ? first.url : undefined
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) return {}
  const description = product.description?.slice(0, 155)
  const image = firstImageUrl(product)
  return {
    title: product.title,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: await openGraph({
      title: product.title,
      description,
      url: `/product/${product.slug}`,
      ...(image ? { images: [{ url: image, alt: product.title }] } : {}),
    }),
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) notFound()

  const images = (product.images ?? [])
    .filter((img): img is Media => typeof img === 'object' && img !== null && Boolean(img.url))
    .map((img, i) => ({ url: img.url!, alt: productImageAlt(product.title, i) }))

  const cat = typeof product.category === 'object' ? product.category : null
  const catName = cat?.name ?? ''
  const catSlug = cat?.slug ?? ''
  const catId = cat?.id ?? (typeof product.category === 'number' ? product.category : 0)
  const available = isAvailable(product)
  const phone = available ? null : (await fetchSettings())?.phone
  const defects = product.condition === 'used' ? (product.defects ?? []) : []
  const usageNotes = product.condition === 'used' ? product.usageNotes : null

  const cartProduct = {
    id: String(product.id),
    title: product.title,
    price: product.price,
    image: images[0]?.url,
  }

  const productUrl = `${SITE_URL}/product/${product.slug}`
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description ?? undefined,
    image: images.map((img) => new URL(img.url, SITE_URL).href),
    category: catName || undefined,
    itemCondition:
      product.condition === 'used'
        ? 'https://schema.org/UsedCondition'
        : 'https://schema.org/NewCondition',
    offers: {
      '@type': 'Offer',
      url: productUrl,
      price: product.price,
      priceCurrency: 'UAH',
      availability: available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Головна', item: SITE_URL },
      ...(catSlug
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: catName,
              item: `${SITE_URL}/category/${catSlug}`,
            },
          ]
        : []),
      { '@type': 'ListItem', position: catSlug ? 3 : 2, name: product.title, item: productUrl },
    ],
  }

  return (
    <>
      <JsonLd data={productJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <div className="max-w-7xl mx-auto px-6 py-10 pb-28 lg:pb-16">
        <nav
          aria-label="Хлібні крихти"
          className="flex items-center gap-2 text-xs text-muted-foreground mb-8"
        >
          <Link href="/" className="hover:text-foreground transition-colors">
            Головна
          </Link>
          <span aria-hidden="true">›</span>
          {catSlug && (
            <>
              <Link
                href={`/category/${catSlug}`}
                className="hover:text-foreground transition-colors"
              >
                {catName}
              </Link>
              <span aria-hidden="true">›</span>
            </>
          )}
          <span className="text-foreground truncate max-w-[240px]" aria-current="page">
            {product.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          <div className="lg:sticky lg:top-6 lg:self-start">
            <ProductGallery images={images} />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              {catName && (
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {catName}
                </span>
              )}
              {product.condition === 'used' && (
                <>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-xs font-medium text-amber-600 uppercase tracking-wider">
                    Вживаний
                  </span>
                </>
              )}
            </div>

            <h1 className="text-2xl lg:text-3xl font-black text-foreground leading-snug mb-5">
              {product.title}
            </h1>
            {product.summary && <p className="mb-5 text-muted-foreground">{product.summary}</p>}

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-black text-foreground">
                {product.price.toLocaleString('uk-UA')} ₴
              </span>
              {available ? (
                <span className="text-sm text-success-foreground font-bold">В наявності</span>
              ) : (
                <Badge variant="expected">Очікується</Badge>
              )}
            </div>

            <div className="flex flex-col items-start gap-3 mb-8">
              {available ? (
                <AddToCartButton product={cartProduct} size="lg" className="w-full" />
              ) : (
                <>
                  <p>Товар скоро буде в магазині. Зателефонуйте, підкажемо, коли саме.</p>
                  {phone && (
                    <Button asChild size="lg">
                      <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>
                    </Button>
                  )}
                </>
              )}
            </div>

            <div className="border-t border-border mb-8" />

            {(usageNotes || defects.length > 0) && (
              <div className="mb-8 flex flex-col gap-4">
                <h2>Стан товару</h2>
                {usageNotes && <p>{usageNotes}</p>}
                {defects.length > 0 && (
                  <ul className="flex flex-col gap-4">
                    {defects.map((defect) => (
                      <li key={defect.id} className="flex items-center gap-4">
                        {typeof defect.photo === 'object' && defect.photo?.url && (
                          <Image
                            src={defect.photo.url}
                            alt={defect.description}
                            width={112}
                            height={112}
                            className="size-28 shrink-0 rounded-xl object-cover"
                          />
                        )}
                        {defect.description}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {(product.description || (product.features && product.features.length > 0)) && (
              <div className="mb-8">
                <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                  Опис
                </h2>
                {product.description && (
                  <p className="text-sm text-foreground leading-relaxed mb-4">
                    {product.description}
                  </p>
                )}
                {product.features && product.features.length > 0 && (
                  <ul className="flex flex-col gap-2">
                    {product.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {f.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {product.characteristics && product.characteristics.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                  Характеристики
                </h2>
                <div className="rounded-xl overflow-hidden border border-border">
                  {product.characteristics.map((char, i) => (
                    <div
                      key={i}
                      className={`flex justify-between items-center px-4 py-3 text-sm ${
                        i % 2 === 0 ? 'bg-muted' : 'bg-transparent'
                      }`}
                    >
                      <span className="text-muted-foreground">{char.key}</span>
                      <span className="font-medium text-foreground">{char.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {catId > 0 && <RelatedProducts categoryId={catId} excludeProductId={product.id} />}
      {available && <StickyCartBar product={cartProduct} />}
    </>
  )
}
