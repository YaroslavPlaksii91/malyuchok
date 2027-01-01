import Link from 'next/link'
import { ProductGrid } from '@/components/ProductGrid'
import { Button } from '@/components/ui/button'
import { cachedFind } from '@/lib/payload-cache'
import { toProductCardProps } from '@/lib/productCard'
import { PRODUCT_CARD_QUERY } from '@/lib/productQuery'
import type { Product } from '@/payload-types'

const LIMIT = 3

/* Products of the same category first, then the newest of the others */
export async function fetchRelatedProducts(productId: number, categoryId: number) {
  const query = {
    collection: 'products',
    ...PRODUCT_CARD_QUERY,
    limit: LIMIT,
    sort: '-createdAt',
  } as const
  const [{ docs: sameCategory }, { docs: others }] = await Promise.all([
    cachedFind({
      ...query,
      where: { category: { equals: categoryId }, id: { not_equals: productId } },
    }),
    cachedFind({ ...query, where: { category: { not_equals: categoryId } } }),
  ])
  return [...sameCategory, ...others].slice(0, LIMIT)
}

export function RelatedProducts({ products }: { products: Product[] }) {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
        <h2>Також може зацікавити</h2>
        <Button asChild variant="outline">
          <Link href="/catalog">Весь каталог</Link>
        </Button>
      </div>
      <ProductGrid
        products={products.map(toProductCardProps)}
        phoneLayout="strip"
        className="md:max-lg:[&>:nth-child(3)]:hidden"
      />
    </>
  )
}
