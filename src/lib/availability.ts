import type { Product } from '@/payload-types'

/* A zero quantity means "expected" too, so nobody has to change both fields */
export function isAvailable(product: Partial<Pick<Product, 'availability' | 'stock'>>): boolean {
  return product.availability !== 'expected' && product.stock !== 0
}
