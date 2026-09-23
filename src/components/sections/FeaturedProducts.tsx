import { cachedFind } from '@/lib/payload-cache'
import { ProductCard } from '@/components/ProductCard'
import { toProductCardProps } from '@/lib/productCard'
import { PRODUCT_CARD_SELECT } from '@/lib/productQuery'
import Link from 'next/link'

export async function FeaturedProducts() {
  const { docs: products } = await cachedFind({
    collection: 'products',
    where: { isPopular: { equals: true } },
    select: PRODUCT_CARD_SELECT,
    limit: 8,
    depth: 1,
  })

  if (!products.length) return null

  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-8">
          <div>
            <p className="text-[11px] font-extrabold text-primary-text uppercase tracking-[0.18em] mb-2">
              Популярне
            </p>
            <h2 className="text-3xl font-black text-foreground">Хіти продажів</h2>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-bold text-text-tertiary hover:text-foreground transition-colors duration-200 whitespace-nowrap"
          >
            Дивитись всі →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} {...toProductCardProps(p)} />
          ))}
        </div>
      </div>
    </section>
  )
}
