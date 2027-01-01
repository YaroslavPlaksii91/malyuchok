import type { Product } from '@/payload-types'

/* Filters built from product characteristics, for example "Розмір" with the options "55 см" and "60 см" */
export interface Facet {
  name: string
  param: string
  options: string[]
  selected?: string
}

type Characteristics = Pick<Product, 'characteristics'>

export const FACET_PREFIX = 'f_'

const normalize = (text: string) => text.trim().replace(/\s+/g, ' ').toLowerCase()

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

const collator = new Intl.Collator('uk', { numeric: true })

function valuesOf(product: Characteristics, name: string): string[] {
  return (product.characteristics ?? [])
    .filter(({ key }) => normalize(key) === normalize(name))
    .map(({ value }) => value)
}

export function buildFacets(
  names: string[],
  products: Characteristics[],
  params: Record<string, string | undefined>,
): Facet[] {
  return names.flatMap((name) => {
    const options = new Map<string, string>()
    for (const value of products.flatMap((product) => valuesOf(product, name))) {
      if (!options.has(normalize(value))) options.set(normalize(value), capitalize(value))
    }
    if (options.size < 2) return []

    const param = `${FACET_PREFIX}${name}`
    const requested = params[param]
    return {
      name,
      param,
      options: [...options.values()].sort(collator.compare),
      selected: typeof requested === 'string' ? options.get(normalize(requested)) : undefined,
    }
  })
}

export function matchesFacets(product: Characteristics, facets: Facet[]): boolean {
  return facets.every(
    ({ name, selected }) =>
      !selected ||
      valuesOf(product, name).some((value) => normalize(value) === normalize(selected)),
  )
}
