import { PageHead } from '@/components/layout/PageHead'
import { PageSheet } from '@/components/layout/PageSheet'
import allProducts from '@/images/all-products.webp'
import { fetchCategories } from '@/lib/categories'
import { toCatalogProduct } from '@/lib/catalog'
import { cachedFind } from '@/lib/payload-cache'
import { countProducts } from '@/lib/plural'
import { PRODUCT_CARD_QUERY } from '@/lib/productQuery'
import type { Category } from '@/payload-types'
import { Catalog } from './Catalog'
import { CategoryTiles } from './CategoryTiles'

/* All products go to the browser at once and are filtered there, so the page itself stays static */
export async function CatalogPage({ category }: { category?: Category }) {
  const [categories, { docs }] = await Promise.all([
    fetchCategories(),
    cachedFind({
      collection: 'products',
      ...PRODUCT_CARD_QUERY,
      select: { ...PRODUCT_CARD_QUERY.select, characteristics: true },
      where: category ? { category: { equals: category.id } } : {},
      sort: '-createdAt',
      pagination: false,
    }),
  ])
  const facetNames = category?.filters ?? []
  const tiles = [
    { href: '/catalog', label: 'Усе', image: allProducts, isCurrent: !category },
    ...categories.map(({ name, slug, image }) => ({
      href: `/category/${slug}`,
      label: name,
      image,
      isCurrent: slug === category?.slug,
    })),
  ]

  return (
    <>
      <PageHead
        title={category?.name ?? 'Каталог'}
        parents={category && [{ href: '/catalog', label: 'Каталог' }]}
        note={countProducts(docs.length)}
      >
        <CategoryTiles tiles={tiles} />
      </PageHead>
      <PageSheet>
        <Catalog
          products={docs.map((product) => toCatalogProduct(product, facetNames))}
          facetNames={facetNames}
        />
      </PageSheet>
    </>
  )
}
