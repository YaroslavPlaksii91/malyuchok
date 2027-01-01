import { cachedFind } from '@/lib/payload-cache'
import { ProductGrid } from '@/components/ProductGrid'
import { PRODUCT_CARD_SELECT } from '@/lib/productQuery'

interface Props {
  categoryId: number
  excludeProductId: number
}

const LIMIT = 3

export async function RelatedProducts({ categoryId, excludeProductId }: Props) {
  const { docs: sameCategory } = await cachedFind({
    collection: 'products',
    where: {
      and: [{ category: { equals: categoryId } }, { id: { not_equals: excludeProductId } }],
    },
    limit: LIMIT,
    select: PRODUCT_CARD_SELECT,
    depth: 1,
    sort: '-createdAt',
  })

  let products = sameCategory

  if (products.length < LIMIT) {
    const excludeIds = [excludeProductId, ...products.map((p) => p.id)]
    const { docs: extra } = await cachedFind({
      collection: 'products',
      where: { id: { not_in: excludeIds } },
      limit: LIMIT - products.length,
      select: PRODUCT_CARD_SELECT,
      depth: 1,
      sort: '-createdAt',
    })
    products = [...products, ...extra]
  }

  if (!products.length) return null

  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="mb-6">Також може зацікавити</h2>

        <ProductGrid products={products} />
      </div>
    </section>
  )
}
