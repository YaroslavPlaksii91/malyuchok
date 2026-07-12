import { getPayload } from 'payload'
import config from '@payload-config'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { AddToCartButton } from '@/components/AddToCartButton'
import Link from 'next/link'
import type { Media, Category, Brand } from '@/payload-types'
import { PageSuggestions } from '@/components/PageSuggestions'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  const p = docs[0]
  if (!p) return {}
  return { title: `${p.title} — Малючок` }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
  })

  const product = docs[0]
  if (!product) notFound()

  const images = (product.images ?? [])
    .map((item) => typeof item === 'object' ? (item as Media) : null)
    .filter((img): img is Media => img !== null)

  const brandName = typeof product.brand === 'object' && product.brand
    ? (product.brand as Brand).name
    : ''
  const cat = typeof product.category === 'object' ? (product.category as Category) : null
  const catName = cat?.name ?? ''
  const catSlug = cat?.slug ?? ''

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-10">
          <Link href="/catalog" className="hover:text-foreground transition-colors duration-200">Каталог</Link>
          <span className="text-border">/</span>
          {catSlug ? (
            <Link href={`/category/${catSlug}`} className="hover:text-foreground transition-colors duration-200">
              {catName}
            </Link>
          ) : (
            <span>{catName}</span>
          )}
          <span className="text-border">/</span>
          <span className="text-foreground">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-surface-subtle border border-border shadow-sm">
              {images[0] ? (
                <Image
                  src={images[0].url!}
                  alt={images[0].alt || product.title}
                  width={700}
                  height={700}
                  className="w-full h-full object-contain"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-8xl select-none opacity-20">🧸</span>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2 mt-3">
                {images.slice(1, 6).map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-surface-subtle">
                    <Image src={img.url!} alt={img.alt || product.title} width={120} height={120} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {catName && (
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {catName}
                </span>
              )}
              {product.isPopular && (
                <span className="text-xs font-bold text-accent-foreground bg-peach-deep px-3 py-1 rounded-full">
                  Хіт продажів
                </span>
              )}
            </div>

            {brandName && (
              <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-[0.14em] mb-2">{brandName}</p>
            )}
            <h1 className="text-3xl font-black text-foreground leading-tight">{product.title}</h1>

            {product.ageRange && (
              <p className="text-sm text-muted-foreground mt-3">Вік: {product.ageRange}</p>
            )}

            <div className="mt-6 text-4xl font-black text-foreground">
              {product.price.toLocaleString('uk-UA')} ₴
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-success' : 'bg-border'}`} />
              <span className={`text-sm font-medium ${product.inStock ? 'text-success' : 'text-muted-foreground'}`}>
                {product.inStock ? 'В наявності' : 'Немає в наявності'}
              </span>
            </div>

            <div className="mt-8">
              <AddToCartButton
                product={{ id: String(product.id), title: product.title, price: product.price, brand: brandName, image: images[0]?.url ?? undefined }}
                size="lg"
                className="w-full sm:w-auto px-12 rounded-full font-bold"
              />
            </div>

            {product.description && (
              <div className="mt-10 pt-8 border-t border-border">
                <h3 className="text-[11px] font-bold text-foreground uppercase tracking-[0.14em] mb-3">Опис</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{product.description}</p>
              </div>
            )}

            {product.characteristics && product.characteristics.length > 0 && (
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="text-[11px] font-bold text-foreground uppercase tracking-[0.14em] mb-4">Характеристики</h3>
                <div className="flex flex-col gap-0">
                  {product.characteristics.map((char, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-border/50 text-sm">
                      <span className="text-muted-foreground">{char.key}</span>
                      <span className="font-semibold text-foreground">{char.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <PageSuggestions
        heading="Продовжуйте шопінг"
        suggestions={[
          {
            href: catSlug ? `/category/${catSlug}` : '/catalog',
            title: catName || 'Категорія',
            description: 'Більше товарів у цій категорії — порівняйте моделі та ціни.',
            sections: ['Фільтр за категорією', 'Ціни', 'Наявність'],
          },
          {
            href: '/catalog',
            title: 'Весь каталог',
            description: 'Переглянути всі категорії дитячих товарів в одному місці.',
            sections: ['Коляски', 'Велосипеди', 'Самокати', 'Автокрісла'],
          },
          {
            href: '/cart',
            title: 'Кошик',
            description: 'Перевірте обрані товари та оформіть заявку на замовлення.',
            sections: ['Список товарів', 'Форма замовлення', 'Підтвердження'],
          },
        ]}
      />
    </>
  )
}
