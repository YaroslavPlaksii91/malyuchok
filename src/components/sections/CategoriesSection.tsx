import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

const BG_COLORS = [
  'bg-peach-deep',
  'bg-[#DCEAFB]',
  'bg-[#FDE8C8]',
  'bg-[#D7EFE3]',
  'bg-[#F5DCEC]',
  'bg-[#DCEAFB]',
  'bg-[#D7EFE3]',
]

export async function CategoriesSection() {
  const payload = await getPayload({ config })
  const { docs: dbCategories } = await payload.find({
    collection: 'categories',
    sort: 'order',
    limit: 100,
    depth: 1,
  })

  const categories = dbCategories.map((cat) => {
    const media = typeof cat.image === 'object' && cat.image ? (cat.image as Media) : null
    return {
      name: cat.name,
      slug: cat.slug,
      desc: cat.description ?? '',
      imageUrl: media?.url ?? null,
      imageAlt: media?.alt ?? cat.name,
    }
  })

  if (!categories.length) return null

  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-extrabold text-primary uppercase tracking-[0.18em] mb-2">Каталог</p>
            <h2 className="text-3xl font-black text-foreground">Оберіть категорію</h2>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-bold text-text-tertiary hover:text-foreground transition-colors duration-200"
          >
            Всі товари →
          </Link>
        </div>

        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-3.5"
          style={{ gridAutoRows: '230px' }}
        >
          {categories.map((cat, i) => {
            const isBig = i === 0
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className={`relative group overflow-hidden rounded-[26px] ${
                  isBig ? 'col-span-2 row-span-2' : ''
                } ${!cat.imageUrl ? BG_COLORS[i % BG_COLORS.length] : ''}`}
              >
                {cat.imageUrl ? (
                  <Image
                    src={cat.imageUrl}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0" />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className={`text-white font-black leading-tight ${isBig ? 'text-2xl' : 'text-base'}`}>
                    {cat.name}
                  </div>
                  {isBig && cat.desc && (
                    <div className="text-white/70 text-sm mt-1 leading-snug line-clamp-2">{cat.desc}</div>
                  )}
                  <div className="mt-2 inline-flex items-center gap-1.5 text-white/60 group-hover:text-white text-xs font-semibold transition-colors duration-200">
                    Дивитись <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
