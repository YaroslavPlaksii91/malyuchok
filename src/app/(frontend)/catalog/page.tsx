import { cachedFind } from '@/lib/payload-cache'
import { ProductCard } from '@/components/ProductCard'
import { FilterSidebar } from '@/components/CatalogFilters'
import { SortBar } from '@/components/SortBar'
import { toProductCardProps } from '@/lib/productCard'
import { resolveSort } from '@/lib/sort'
import {
  PRODUCTS_PER_PAGE,
  PRODUCT_CARD_SELECT,
  buildProductWhere,
  parsePage,
  parseProductFilters,
} from '@/lib/productQuery'
import { Pagination, pageHref } from '@/components/Pagination'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { Where } from 'payload'
import Link from 'next/link'
import { Suspense } from 'react'

interface Props {
  searchParams: Promise<{
    category?: string
    condition?: string
    sort?: string
    brand?: string
    minPrice?: string
    maxPrice?: string
    inStock?: string
    q?: string
    page?: string
  }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = parsePage((await searchParams).page)
  return {
    title: page > 1 ? `Каталог — сторінка ${page}` : 'Каталог',
    description:
      'Каталог дитячих товарів: коляски, велосипеди, самокати, автокрісла. Фільтри за брендом, ціною та наявністю.',
    alternates: { canonical: pageHref('/catalog', {}, page) },
  }
}

export default async function CatalogPage({ searchParams }: Props) {
  const params = await searchParams
  const { category, sort } = params
  const filters = parseProductFilters(params)
  const page = parsePage(params.page)

  const [{ docs: allBrands }, { docs: allCategories }] = await Promise.all([
    cachedFind({ collection: 'brands', limit: 50, depth: 0 }),
    cachedFind({ collection: 'categories', limit: 50, depth: 0, sort: '_order' }),
  ])

  const brandsForFilter = allBrands.flatMap((b) => (b.slug ? [{ name: b.name, slug: b.slug }] : []))
  const categoriesForFilter = allCategories.flatMap((c) =>
    c.slug ? [{ name: c.name, slug: c.slug }] : [],
  )

  const selectedCategory = category ? allCategories.find((c) => c.slug === category) : undefined
  const base: Where[] = selectedCategory ? [{ category: { equals: selectedCategory.id } }] : []

  const {
    docs: products,
    totalDocs,
    totalPages,
  } = await cachedFind({
    collection: 'products',
    where: buildProductWhere(filters, allBrands, base),
    select: PRODUCT_CARD_SELECT,
    limit: PRODUCTS_PER_PAGE,
    page,
    depth: 1,
    sort: resolveSort(sort),
  })
  if (page > 1 && page > totalPages) notFound()

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <nav
        aria-label="Хлібні крихти"
        className="flex items-center gap-2 text-xs text-muted-foreground mb-4"
      >
        <Link href="/" className="hover:text-foreground transition-colors">
          Головна
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-foreground" aria-current="page">
          Каталог
        </span>
      </nav>
      <h1 className="text-3xl font-black text-foreground mb-8">Каталог</h1>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">
        <Suspense>
          <FilterSidebar
            brands={brandsForFilter}
            categories={categoriesForFilter}
            basePath="/catalog"
            showCategory
            currentCategory={category}
            currentBrand={filters.brandSlug}
            currentMinPrice={filters.minPrice}
            currentMaxPrice={filters.maxPrice}
            currentInStock={filters.inStock}
            currentCondition={filters.condition}
          />
        </Suspense>

        <div className="flex-1 min-w-0">
          {filters.query && (
            <div className="mb-4 text-sm text-muted-foreground" role="status">
              Результати пошуку:{' '}
              <span className="font-semibold text-foreground">«{filters.query}»</span>
              <Link
                href="/catalog"
                className="ml-3 text-xs underline underline-offset-2 hover:text-foreground transition-colors"
              >
                Скинути
              </Link>
            </div>
          )}
          <Suspense>
            <SortBar count={totalDocs} currentSort={sort ?? 'newest'} />
          </Suspense>

          {products.length === 0 ? (
            <div className="text-center py-32">
              <p className="text-lg font-bold text-foreground mb-1">Товарів не знайдено</p>
              <p className="text-sm text-muted-foreground mb-6">Спробуйте змінити фільтри</p>
              <Link href="/catalog" className="text-sm font-semibold underline underline-offset-2">
                Скинути фільтри
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} {...toProductCardProps(product)} />
              ))}
            </div>
          )}
          <Pagination
            basePath="/catalog"
            searchParams={params}
            page={page}
            totalPages={totalPages}
          />
        </div>
      </div>
    </div>
  )
}
