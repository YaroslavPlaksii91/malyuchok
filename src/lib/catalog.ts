import type { Where } from 'payload'
import { cachedFind, find } from '@/lib/payload-cache'
import { buildFacets, matchesFacets } from '@/lib/facets'
import { PRODUCTS_PER_PAGE, PRODUCT_CARD_SELECT } from '@/lib/productQuery'
import type { Category } from '@/payload-types'

interface CatalogQuery {
  where: Where | undefined
  category?: Pick<Category, 'id' | 'filters'>
  params: Record<string, string | undefined>
  sort: string
  page: number
}

export async function findCatalogProducts({ where, category, params, sort, page }: CatalogQuery) {
  const facetNames = category?.filters ?? []
  const { docs: categoryProducts } = facetNames.length
    ? await cachedFind({
        collection: 'products',
        where: { category: { equals: category?.id } },
        select: { characteristics: true },
        depth: 0,
        pagination: false,
      })
    : { docs: [] }
  // Searches and price ranges are endless, caching each of them would only fill the storage
  const findProducts = params.q || params.minPrice || params.maxPrice ? find : cachedFind
  const facets = buildFacets(facetNames, categoryProducts, params)
  const query = {
    collection: 'products',
    where,
    select: PRODUCT_CARD_SELECT,
    depth: 1,
    sort,
  } as const

  if (!facets.some((facet) => facet.selected)) {
    const { docs, totalDocs, totalPages } = await findProducts({
      ...query,
      limit: PRODUCTS_PER_PAGE,
      page,
    })
    return { products: docs, totalDocs, totalPages, facets }
  }

  // Matched here, not in SQL: two conditions on an array field may be satisfied by different rows
  const matchingIds = new Set(
    categoryProducts.filter((product) => matchesFacets(product, facets)).map(({ id }) => id),
  )
  const { docs } = await findProducts({ ...query, pagination: false })
  const matching = docs.filter(({ id }) => matchingIds.has(id))
  return {
    products: matching.slice((page - 1) * PRODUCTS_PER_PAGE, page * PRODUCTS_PER_PAGE),
    totalDocs: matching.length,
    totalPages: Math.ceil(matching.length / PRODUCTS_PER_PAGE),
    facets,
  }
}
