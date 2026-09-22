import { cachedFind } from '@/lib/payload-cache'
import { ProductCard } from '@/components/ProductCard'
import { FilterSidebar } from '@/components/CatalogFilters'
import { SortBar } from '@/components/SortBar'
import { toProductCardProps } from '@/lib/productCard'
import { resolveSort } from '@/lib/sort'
import type { Category, Brand } from '@/payload-types'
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
  }>
}

export const metadata = { title: 'Каталог' }

export default async function CatalogPage({ searchParams }: Props) {
  const { category, condition, sort, brand: brandSlug, minPrice, maxPrice, inStock, q } =
    await searchParams

  const [{ docs: allBrands }, { docs: allCategories }] = await Promise.all([
    cachedFind({ collection: 'brands', limit: 50, depth: 0 }),
    cachedFind({ collection: 'categories', limit: 50, depth: 0, sort: '_order' }),
  ])

  const brandsForFilter = (allBrands as Brand[]).flatMap((b) => (b.slug ? [{ name: b.name, slug: b.slug }] : []))
  const categoriesForFilter = (allCategories as Category[]).flatMap((c) => (c.slug ? [{ name: c.name, slug: c.slug }] : []))

  const andClauses: Where[] = []
  if (category) {
    const cat = (allCategories as Category[]).find((c) => c.slug === category)
    if (cat) andClauses.push({ category: { equals: cat.id } })
  }
  if (brandSlug) {
    const matched = (allBrands as Brand[]).find((b) => b.slug === brandSlug)
    if (matched) andClauses.push({ brand: { equals: matched.id } })
  }
  if (minPrice) andClauses.push({ price: { greater_than_equal: Number(minPrice) } })
  if (maxPrice) andClauses.push({ price: { less_than_equal: Number(maxPrice) } })
  if (inStock === '1') andClauses.push({ inStock: { equals: true } })
  if (condition === 'new' || condition === 'used') andClauses.push({ condition: { equals: condition } })
  if (q?.trim()) andClauses.push({ title: { like: q.trim() } })

  const { docs: products } = await cachedFind({
    collection: 'products',
    where: andClauses.length > 0 ? { and: andClauses } : undefined,
    limit: 48,
    depth: 2,
    sort: resolveSort(sort),
  })

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Головна
        </Link>
        <span>/</span>
        <span className="text-foreground">Каталог</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">
        <Suspense>
          <FilterSidebar
            brands={brandsForFilter}
            categories={categoriesForFilter}
            basePath="/catalog"
            showCategory
            currentCategory={category}
            currentBrand={brandSlug}
            currentMinPrice={minPrice ? Number(minPrice) : undefined}
            currentMaxPrice={maxPrice ? Number(maxPrice) : undefined}
            currentInStock={inStock === '1'}
            currentCondition={condition === 'new' || condition === 'used' ? condition : undefined}
          />
        </Suspense>

        <div className="flex-1 min-w-0">
          {q?.trim() && (
            <div className="mb-4 text-sm text-muted-foreground">
              Результати пошуку:{' '}
              <span className="font-semibold text-foreground">«{q.trim()}»</span>
              <Link href="/catalog" className="ml-3 text-xs underline underline-offset-2 hover:text-foreground transition-colors">
                Скинути
              </Link>
            </div>
          )}
          <Suspense>
            <SortBar count={products.length} currentSort={sort ?? 'newest'} />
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
        </div>
      </div>
    </div>
  )
}
