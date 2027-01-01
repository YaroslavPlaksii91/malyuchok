'use client'

import { useEffect } from 'react'
import { isAvailable } from '@/lib/availability'
import type { Product } from '@/payload-types'
import { MAX_QUANTITY } from '@/lib/order-limits'
import { useCart } from '@/store/cartStore'

type ProductDoc = Pick<
  Product,
  'id' | 'title' | 'price' | 'summary' | 'slug' | 'availability' | 'stock'
>

const FIELDS = ['title', 'price', 'summary', 'slug', 'availability', 'stock']

/* Prices and stock may have changed since the products were put into the cart */
export function useCartSync() {
  const ids = useCart(({ items }) => items.map(({ id }) => id).join(','))
  const syncWithProducts = useCart((state) => state.syncWithProducts)

  useEffect(() => {
    if (!ids) return
    const controller = new AbortController()
    const params = new URLSearchParams({
      'where[id][in]': ids,
      depth: '0',
      pagination: 'false',
      ...Object.fromEntries(FIELDS.map((field) => [`select[${field}]`, 'true'])),
    })
    fetch(`/api/products?${params}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(({ docs }: { docs: ProductDoc[] }) =>
        syncWithProducts(
          docs.map((product) => ({
            id: String(product.id),
            title: product.title,
            price: product.price,
            summary: product.summary ?? undefined,
            href: `/product/${product.slug}`,
            limit: isAvailable(product) ? Math.min(product.stock ?? MAX_QUANTITY, MAX_QUANTITY) : 0,
          })),
        ),
      )
      // The order is checked on the server anyway
      .catch(() => {})
    return () => controller.abort()
  }, [ids, syncWithProducts])
}
