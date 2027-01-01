import type { ProductCardProps } from '@/components/ProductCard'
import { toProductCardProps } from '@/lib/productCard'
import type { Product } from '@/payload-types'

/* Values of the characteristics used as filters, for example { Розмір: ['55 см'] } */
type FacetValues = Record<string, string[]>

export interface CatalogProduct extends ProductCardProps {
  facets: FacetValues
}

export interface Facet {
  name: string
  options: string[]
  selected?: string
}

export type SortOrder = 'newest' | 'cheap' | 'expensive'

export interface CatalogFilters {
  condition?: 'new' | 'used'
  minPrice?: number
  maxPrice?: number
  facets: Record<string, string>
  sort: SortOrder
}

const FACET_PREFIX = 'f_'

const collator = new Intl.Collator('uk', { numeric: true })

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const facetParam = (name: string) => `${FACET_PREFIX}${name}`

export function toCatalogProduct(product: Product, facetNames: string[]): CatalogProduct {
  const facets = facetNames.map((name) => [
    name,
    (product.characteristics ?? [])
      .filter(({ key }) => key.toLowerCase() === name.toLowerCase())
      .map(({ value }) => capitalize(value)),
  ])
  return { ...toProductCardProps(product), facets: Object.fromEntries(facets) }
}

export function parseFilters(query: URLSearchParams, facetNames: string[]): CatalogFilters {
  const condition = query.get('condition')
  const sort = query.get('sort')
  const price = (key: string) => (query.get(key) ? Number(query.get(key)) : undefined)

  return {
    condition: condition === 'new' || condition === 'used' ? condition : undefined,
    minPrice: price('min'),
    maxPrice: price('max'),
    facets: Object.fromEntries(
      facetNames.flatMap((name) => {
        const value = query.get(facetParam(name))
        return value ? [[name, value]] : []
      }),
    ),
    sort: sort === 'cheap' || sort === 'expensive' ? sort : 'newest',
  }
}

export function countActive({ condition, minPrice, maxPrice, facets }: CatalogFilters): number {
  const hasPrice = minPrice !== undefined || maxPrice !== undefined
  return Number(Boolean(condition)) + Number(hasPrice) + Object.keys(facets).length
}

function matchesFacets(product: CatalogProduct, facets: Record<string, string>): boolean {
  return Object.entries(facets).every(([name, value]) => product.facets[name]?.includes(value))
}

export function filterProducts(
  products: CatalogProduct[],
  { condition, minPrice = 0, maxPrice = Infinity, facets, sort }: CatalogFilters,
): CatalogProduct[] {
  const matching = products.filter(
    (product) =>
      (!condition || product.isUsed === (condition === 'used')) &&
      product.price >= minPrice &&
      product.price <= maxPrice &&
      matchesFacets(product, facets),
  )
  if (sort === 'newest') return matching
  return matching.sort((a, b) => (sort === 'cheap' ? a.price - b.price : b.price - a.price))
}

/* Options depend on the other chosen facets, so no combination leads to an empty list */
export function getFacets(
  products: CatalogProduct[],
  names: string[],
  selected: Record<string, string>,
): Facet[] {
  return names.flatMap((name) => {
    const others = Object.fromEntries(Object.entries(selected).filter(([key]) => key !== name))
    const values = products
      .filter((product) => matchesFacets(product, others))
      .flatMap((product) => product.facets[name] ?? [])
    const options = [...new Set(values)].sort(collator.compare)
    if (options.length < 2 && !selected[name]) return []
    return { name, options, selected: selected[name] }
  })
}
