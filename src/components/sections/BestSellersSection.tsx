import { cachedFind } from '@/lib/payload-cache'
import { ProductCard } from '@/components/ProductCard'
import { toProductCardProps } from '@/lib/productCard'
import Link from 'next/link'

export async function BestSellersSection() {

  const { docs: products } = await cachedFind({
    collection: 'products',
    where: { isPopular: { equals: true } },
    limit: 8,
    depth: 2,
  })

  if (!products.length) return null

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-12">
          <div>
            <p className="text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-2">Популярне</p>
            <h2 className="text-3xl font-black text-foreground">Хіти продажів</h2>
          </div>
          <Link href="/catalog" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            Дивитись всі →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} {...toProductCardProps(product)} />
          ))}
        </div>
      </div>
    </section>
  )
}
