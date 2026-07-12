import { getPayload } from 'payload'
import config from '@payload-config'
import { ProductCard } from '@/components/ProductCard'
import { toProductCardProps } from '@/lib/productCard'

interface Props {
  categoryId: number
  excludeProductId: number
}

const LIMIT = 4

export async function RelatedProducts({ categoryId, excludeProductId }: Props) {
  const payload = await getPayload({ config })

  // Primary: products from the same category (excluding the current one)
  const { docs: sameCategory } = await payload.find({
    collection: 'products',
    where: {
      and: [
        { category: { equals: categoryId } },
        { id: { not_equals: excludeProductId } },
      ],
    },
    limit: LIMIT,
    depth: 2,
    sort: '-createdAt',
  })

  let products = sameCategory

  // Fallback: if the category has fewer than LIMIT items, top up with other
  // products so the block stays useful (same category still comes first).
  if (products.length < LIMIT) {
    const excludeIds = [excludeProductId, ...products.map((p) => p.id)]
    const { docs: extra } = await payload.find({
      collection: 'products',
      where: { id: { not_in: excludeIds } },
      limit: LIMIT - products.length,
      depth: 2,
      sort: '-createdAt',
    })
    products = [...products, ...extra]
  }

  if (!products.length) return null

  return (
    <section className="py-16 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-[11px] font-extrabold text-primary uppercase tracking-[0.18em] mb-2">
          Схожі товари
        </p>
        <h2 className="text-2xl font-black text-foreground mb-6">Вам також може сподобатись</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} {...toProductCardProps(p)} />
          ))}
        </div>
      </div>
    </section>
  )
}
