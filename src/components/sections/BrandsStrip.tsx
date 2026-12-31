import { cachedFind } from '@/lib/payload-cache'

export async function BrandsStrip() {
  const { docs: dbBrands } = await cachedFind({
    collection: 'brands',
    where: { featured: { equals: true } },
    limit: 12,
    depth: 0,
  })

  if (!dbBrands.length) return null

  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-[0.18em] mb-[26px] text-center">
          Бренди в нашому асортименті
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {dbBrands.map((brand) => (
            <div
              key={brand.id}
              className="flex items-center justify-center h-[84px] px-6 rounded-[18px] bg-card hover:bg-muted/70 transition-all duration-200"
            >
              <span className="font-heading text-[19px] font-black tracking-[0.02em] text-muted-foreground text-center">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
