import { cachedFind } from '@/lib/payload-cache'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ProductGallery } from '@/components/ProductGallery'
import { RelatedProducts } from '@/components/RelatedProducts'
import { StickyCartBar } from '@/components/StickyCartBar'
import { AddToCartButton } from '@/components/AddToCartButton'
import { WishlistButton } from '@/components/WishlistButton'
import { JsonLd } from '@/components/JsonLd'
import type { Media, Product } from '@/payload-types'
import type { Metadata } from 'next'
import { openGraph } from '@/lib/metadata'
import { cache } from 'react'
import { SITE_URL } from '@/lib/site'
import { productImageAlt } from '@/lib/alt'
import { Package, Clock, RotateCcw } from 'lucide-react'

interface Props {
  params: Promise<{ id: string }>
}

function parseId(id: string): number | null {
  return /^\d+$/.test(id) ? Number(id) : null
}

const getProduct = cache(async (id: number) => {
  const { docs } = await cachedFind({
    collection: 'products',
    where: { id: { equals: id } },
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
  const { id } = await params
  const numericId = parseId(id)
  if (numericId === null) return {}
  const product = await getProduct(numericId)
  if (!product) return {}
  const description = product.description?.slice(0, 155)
  const image = firstImageUrl(product)
  return {
    title: product.title,
    description,
    alternates: { canonical: `/product/${product.id}` },
    openGraph: await openGraph({
      title: product.title,
      description,
      url: `/product/${product.id}`,
      ...(image ? { images: [{ url: image, alt: product.title }] } : {}),
    }),
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const numericId = parseId(id)
  if (numericId === null) notFound()

  const product = await getProduct(numericId)
  if (!product) notFound()

  const images = (product.images ?? [])
    .filter((img): img is Media => typeof img === 'object' && img !== null && Boolean(img.url))
    .map((img, i) => ({ url: img.url!, alt: productImageAlt(product.title, i) }))

  const brandName = typeof product.brand === 'object' && product.brand ? product.brand.name : ''
  const cat = typeof product.category === 'object' ? product.category : null
  const catName = cat?.name ?? ''
  const catSlug = cat?.slug ?? ''
  const catId = cat?.id ?? (typeof product.category === 'number' ? product.category : 0)
  const inStock = product.inStock ?? true

  const cartProduct = {
    id: String(product.id),
    title: product.title,
    price: product.price,
    brand: brandName,
    image: images[0]?.url,
  }

  const productUrl = `${SITE_URL}/product/${product.id}`
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description ?? undefined,
    image: images.map((img) => new URL(img.url, SITE_URL).href),
    brand: brandName ? { '@type': 'Brand', name: brandName } : undefined,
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
      availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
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
      <div className="max-w-6xl mx-auto px-6 py-10 pb-28 lg:pb-16">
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

            <h1 className="text-2xl lg:text-3xl font-black text-foreground leading-snug mb-1">
              {product.title}
            </h1>

            {brandName && <p className="text-sm text-muted-foreground mb-5">{brandName}</p>}

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-black text-foreground">
                {product.price.toLocaleString('uk-UA')} ₴
              </span>
              {inStock ? (
                <span className="text-sm text-success font-bold">В наявності</span>
              ) : (
                <span className="text-sm text-muted-foreground">Немає в наявності</span>
              )}
            </div>

            <div className="flex gap-3 mb-8">
              <AddToCartButton
                product={cartProduct}
                disabled={!inStock}
                size="lg"
                className="flex-1 h-14 rounded-xl text-base font-bold"
              />
              <WishlistButton product={cartProduct} />
            </div>

            <div className="border-t border-border mb-8" />

            {(product.description || (product.features && product.features.length > 0)) && (
              <div className="mb-8">
                <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                  Опис
                </h2>
                {product.description && (
                  <p className="text-sm text-ink-soft leading-relaxed mb-4">
                    {product.description}
                  </p>
                )}
                {product.features && product.features.length > 0 && (
                  <ul className="flex flex-col gap-2">
                    {product.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-ink-soft">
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
                        i % 2 === 0 ? 'bg-cream-accent' : 'bg-transparent'
                      }`}
                    >
                      <span className="text-muted-foreground">{char.key}</span>
                      <span className="font-medium text-foreground">{char.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-border mb-8" />

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-peach flex items-center justify-center">
                  <Package className="w-4 h-4 text-foreground" />
                </div>
                <span className="text-xs text-muted-foreground leading-tight">
                  Нова Пошта
                  <br />
                  або Укрпошта
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-peach flex items-center justify-center">
                  <Clock className="w-4 h-4 text-foreground" />
                </div>
                <span className="text-xs text-muted-foreground leading-tight">
                  Доставка
                  <br />
                  1–3 дні
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-peach flex items-center justify-center">
                  <RotateCcw className="w-4 h-4 text-foreground" />
                </div>
                <span className="text-xs text-muted-foreground leading-tight">
                  Повернення
                  <br />
                  14 днів
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {catId > 0 && <RelatedProducts categoryId={catId} excludeProductId={product.id} />}
      <StickyCartBar product={cartProduct} disabled={!inStock} />
    </>
  )
}
