import type { Where } from 'payload'
import { AVAILABLE_WHERE } from '@/lib/availability'

export const PRODUCT_CARD_SELECT = {
  title: true,
  slug: true,
  summary: true,
  price: true,
  images: true,
  availability: true,
  stock: true,
  isPopular: true,
  condition: true,
  ageRange: true,
} as const

export const PRODUCTS_PER_PAGE = 24

export function parsePage(value?: string): number {
  if (!value || !/^\d+$/.test(value)) return 1
  const n = Number(value)
  return n >= 1 && n <= 10000 ? n : 1
}

export type ProductFilterParams = {
  minPrice?: string
  maxPrice?: string
  inStock?: string
  condition?: string
  q?: string
}

export interface ProductFilters {
  minPrice?: number
  maxPrice?: number
  inStock: boolean
  condition?: 'new' | 'used'
  query?: string
}

function toPrice(value?: string): number | undefined {
  if (!value) return undefined
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : undefined
}

export function parseProductFilters(params: ProductFilterParams): ProductFilters {
  return {
    minPrice: toPrice(params.minPrice),
    maxPrice: toPrice(params.maxPrice),
    inStock: params.inStock === '1',
    condition:
      params.condition === 'new' || params.condition === 'used' ? params.condition : undefined,
    query: params.q?.trim().slice(0, 100) || undefined,
  }
}

export function buildProductWhere(filters: ProductFilters, base: Where[] = []): Where | undefined {
  const and: Where[] = [...base]
  if (filters.minPrice !== undefined) and.push({ price: { greater_than_equal: filters.minPrice } })
  if (filters.maxPrice !== undefined) and.push({ price: { less_than_equal: filters.maxPrice } })
  if (filters.inStock) and.push(AVAILABLE_WHERE)
  if (filters.condition) and.push({ condition: { equals: filters.condition } })
  if (filters.query) and.push({ title: { like: filters.query } })
  return and.length > 0 ? { and } : undefined
}
