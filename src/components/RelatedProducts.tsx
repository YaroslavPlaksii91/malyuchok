import { cachedFind } from '@/lib/payload-cache'
import { ProductCard } from '@/components/ProductCard'
import { toProductCardProps } from '@/lib/productCard'
import { PRODUCT_CARD_SELECT } from '@/lib/productQuery'

interface Props {
  categoryId: number
  excludeProductId: number
}

const LIMIT = 4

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
        <p className="text-[11px] font-extrabold text-primary-text uppercase tracking-[0.18em] mb-2">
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
