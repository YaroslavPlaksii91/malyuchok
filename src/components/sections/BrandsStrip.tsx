import { getPayload } from 'payload'
import config from '@payload-config'

export async function BrandsStrip() {
  const payload = await getPayload({ config })

  const { docs: dbBrands } = await payload.find({
    collection: 'brands',
    where: { featured: { equals: true } },
    limit: 12,
    depth: 0,
  })

  if (!dbBrands.length) return null

  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-[11px] font-extrabold text-text-tertiary uppercase tracking-[0.18em] mb-[26px] text-center">
          Бренди в нашому асортименті
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {dbBrands.map((brand) => (
            <div
              key={brand.id}
              className="flex items-center justify-center h-[84px] px-6 rounded-[18px] bg-[#FDF8F2] hover:bg-peach/70 transition-all duration-200"
            >
              <span className="font-heading text-[19px] font-black tracking-[0.02em] text-[#B99C7F] text-center">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
