'use client'

import { useEffect } from 'react'
import { useCart, type ProductSnapshot } from '@/store/cartStore'
import { isAvailable } from '@/lib/availability'
import type { Product } from '@/payload-types'

type ProductDoc = Pick<Product, 'id' | 'title' | 'price' | 'availability' | 'stock'>

export function useCartSync() {
  const ids = useCart((s) => s.items.map((i) => i.id).join(','))
  const syncWithProducts = useCart((s) => s.syncWithProducts)

  useEffect(() => {
    if (!ids) return
    const controller = new AbortController()
    const params = new URLSearchParams({
      'where[id][in]': ids,
      'select[title]': 'true',
      'select[price]': 'true',
      'select[availability]': 'true',
      'select[stock]': 'true',
      depth: '0',
      limit: '100',
      pagination: 'false',
    })
    fetch(`/api/products?${params}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { docs: ProductDoc[] }) => {
        const snapshot: ProductSnapshot[] = data.docs.map((p) => ({
          id: String(p.id),
          title: p.title,
          price: p.price,
          inStock: isAvailable(p),
        }))
        syncWithProducts(snapshot)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [ids, syncWithProducts])
}
