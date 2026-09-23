import { cachedFind } from '@/lib/payload-cache'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ProductCard } from '@/components/ProductCard'
import { FilterSidebar } from '@/components/CatalogFilters'
import { SortBar } from '@/components/SortBar'
import { PageSuggestions } from '@/components/PageSuggestions'
import { toProductCardProps } from '@/lib/productCard'
import { resolveSort } from '@/lib/sort'
import {
  PRODUCTS_PER_PAGE,
  PRODUCT_CARD_SELECT,
  buildProductWhere,
  parsePage,
  parseProductFilters,
  type ProductFilterParams,
} from '@/lib/productQuery'
import { Pagination, pageHref } from '@/components/Pagination'
import type { Metadata } from 'next'
import { openGraph } from '@/lib/metadata'
import { Suspense, cache } from 'react'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<ProductFilterParams & { sort?: string; page?: string }>
}

const getCategory = cache(async (slug: string) => {
  const { docs } = await cachedFind({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  return docs[0]
})

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = parsePage((await searchParams).page)
  const category = await getCategory(slug)
  if (!category) return {}
  return {
    title: page > 1 ? `${category.name} — сторінка ${page}` : category.name,
    description: category.description ?? undefined,
    alternates: { canonical: pageHref(`/category/${slug}`, {}, page) },
    openGraph: await openGraph({
      title: page > 1 ? `${category.name} — сторінка ${page}` : category.name,
      description: category.description ?? undefined,
      url: `/category/${slug}`,
    }),
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params
  const query = await searchParams
  const filters = parseProductFilters(query)
  const page = parsePage(query.page)

  const [category, { docs: allBrands }] = await Promise.all([
    getCategory(slug),
    cachedFind({ collection: 'brands', limit: 50, depth: 0 }),
  ])
  if (!category) notFound()

  const brandsForFilter = allBrands.flatMap((b) => (b.slug ? [{ name: b.name, slug: b.slug }] : []))

  const {
    docs: products,
    totalDocs,
    totalPages,
  } = await cachedFind({
    collection: 'products',
    where: buildProductWhere(filters, allBrands, [{ category: { equals: category.id } }]),
    select: PRODUCT_CARD_SELECT,
    limit: PRODUCTS_PER_PAGE,
    page,
    depth: 1,
    sort: resolveSort(query.sort),
  })
  if (page > 1 && page > totalPages) notFound()

  const basePath = `/category/${slug}`

  return (
    <>
      <div className="bg-surface-subtle border-b border-border py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Хлібні крихти"
            className="flex items-center gap-2 text-xs text-muted-foreground mb-5"
          >
            <Link href="/" className="hover:text-foreground transition-colors duration-200">
              Головна
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/catalog" className="hover:text-foreground transition-colors duration-200">
              Каталог
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground" aria-current="page">
              {category.name}
            </span>
          </nav>
          <p className="text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-2">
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

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="lg:flex lg:gap-10 lg:items-start">
          <Suspense>
            <FilterSidebar
              brands={brandsForFilter}
              basePath={basePath}
              currentBrand={filters.brandSlug}
              currentMinPrice={filters.minPrice}
              currentMaxPrice={filters.maxPrice}
              currentInStock={filters.inStock}
              currentCondition={filters.condition}
            />
          </Suspense>

          <div className="flex-1 min-w-0">
            <Suspense>
              <SortBar currentSort={query.sort ?? 'newest'} count={totalDocs} />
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
                  className="text-sm font-semibold text-primary-text hover:underline"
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
            <Pagination
              basePath={basePath}
              searchParams={query}
              page={page}
              totalPages={totalPages}
            />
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
