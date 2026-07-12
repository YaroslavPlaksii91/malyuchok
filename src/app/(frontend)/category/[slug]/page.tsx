import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ProductCard } from '@/components/ProductCard'
import { FilterSidebar } from '@/components/CatalogFilters'
import { SortBar } from '@/components/SortBar'
import { PageSuggestions } from '@/components/PageSuggestions'
import { toProductCardProps } from '@/lib/productCard'
import { resolveSort } from '@/lib/sort'
import type { Category, Brand } from '@/payload-types'
import type { Metadata } from 'next'
import type { Where } from 'payload'
import { Suspense } from 'react'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{
    brand?: string
    minPrice?: string
    maxPrice?: string
    sort?: string
    inStock?: string
    condition?: string
  }>
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const cat = docs[0]
  if (!cat) return { title: 'Каталог' }
  return { title: cat.name }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params
  const { brand: brandSlug, minPrice, maxPrice, sort, inStock, condition } = await searchParams

  const payload = await getPayload({ config })

  const { docs: catDocs } = await payload.find({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const category = catDocs[0] as Category | undefined
  if (!category) notFound()

  const { docs: allBrands } = await payload.find({
    collection: 'brands',
    limit: 50,
    depth: 0,
  })
  const brandsForFilter = (allBrands as Brand[]).map((b) => ({ name: b.name, slug: b.slug }))

  let brandId: number | undefined
  if (brandSlug) {
    const matched = (allBrands as Brand[]).find((b) => b.slug === brandSlug)
    brandId = matched?.id
  }

  const andClauses: Where[] = [{ category: { equals: category.id } }]
  if (brandId) andClauses.push({ brand: { equals: brandId } })
  if (minPrice) andClauses.push({ price: { greater_than_equal: Number(minPrice) } })
  if (maxPrice) andClauses.push({ price: { less_than_equal: Number(maxPrice) } })
  if (inStock === '1') andClauses.push({ inStock: { equals: true } })
  if (condition === 'new' || condition === 'used') andClauses.push({ condition: { equals: condition } })

  const payloadSort = resolveSort(sort)

  const { docs: products } = await payload.find({
    collection: 'products',
    where: { and: andClauses },
    limit: 48,
    depth: 2,
    sort: payloadSort,
  })

  const basePath = `/category/${slug}`

  return (
    <>
      {/* Hero — compact, light gray */}
      <div className="bg-surface-subtle border-b border-border py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
            <Link href="/" className="hover:text-foreground transition-colors duration-200">
              Головна
            </Link>
            <span>/</span>
            <span className="text-foreground">{category.name}</span>
          </nav>
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-2">
            Категорія
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-foreground leading-tight">
            {category.name}
          </h1>
          {category.description && (
            <p className="mt-3 text-muted-foreground max-w-xl text-sm leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="lg:flex lg:gap-10 lg:items-start">
          {/* Filters: sidebar on desktop, drawer on mobile */}
          <Suspense>
            <FilterSidebar
              brands={brandsForFilter}
              basePath={basePath}
              currentBrand={brandSlug}
              currentMinPrice={minPrice ? Number(minPrice) : undefined}
              currentMaxPrice={maxPrice ? Number(maxPrice) : undefined}
              currentInStock={inStock === '1'}
              currentCondition={condition === 'new' || condition === 'used' ? condition : undefined}
            />
          </Suspense>

          {/* Products */}
          <div className="flex-1 min-w-0">
            <Suspense>
              <SortBar currentSort={sort ?? 'newest'} count={products.length} />
            </Suspense>

            {products.length === 0 ? (
              <div className="text-center py-32">
                <p className="text-2xl mb-2">🔍</p>
                <p className="text-lg font-bold text-foreground mb-1">Товарів не знайдено</p>
                <p className="text-sm text-muted-foreground mb-5">
                  Спробуйте змінити або скинути фільтри.
                </p>
                <Link
                  href={basePath}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Скинути фільтри
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
                {products.map((p) => (
                  <ProductCard key={p.id} {...toProductCardProps(p)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <PageSuggestions
        heading="Дивіться також"
        suggestions={[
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
            sections: ['Список товарів', 'Форма замовлення'],
          },
        ]}
      />
    </>
  )
}

