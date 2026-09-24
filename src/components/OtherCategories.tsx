import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { cachedFind } from '@/lib/payload-cache'
import { CATEGORY_BG_COLORS } from '@/components/sections/CategoriesSection'
import type { Media } from '@/payload-types'

export async function OtherCategories({ currentId }: { currentId: number }) {
  const { docs } = await cachedFind({
    collection: 'categories',
    where: { id: { not_equals: currentId } },
    sort: '_order',
    limit: 4,
    depth: 1,
  })

  const categories = docs.flatMap((cat) => {
    if (!cat.slug) return []
    const media = typeof cat.image === 'object' && cat.image ? (cat.image as Media) : null
    return [
      {
        name: cat.name,
        slug: cat.slug,
        imageUrl: media?.url ?? null,
        imageAlt: media?.alt ?? cat.name,
      },
    ]
  })

  if (!categories.length) return null

  return (
    <section className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-8">
          <div>
            <p className="text-[11px] font-extrabold text-primary-text uppercase tracking-[0.18em] mb-2">
              Каталог
            </p>
            <h2 className="text-3xl font-black text-foreground">Вас також може зацікавити</h2>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-bold text-text-tertiary hover:text-foreground transition-colors duration-200 whitespace-nowrap"
          >
            Весь каталог →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {categories.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={`relative group overflow-hidden rounded-[26px] aspect-[4/3] ${
                !cat.imageUrl ? CATEGORY_BG_COLORS[i % CATEGORY_BG_COLORS.length] : ''
              }`}
            >
              {cat.imageUrl && (
                <Image
                  src={cat.imageUrl}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <div className="text-white font-black leading-tight text-base">{cat.name}</div>
                <div className="mt-2 inline-flex items-center gap-1.5 text-white text-xs font-semibold">
                  Дивитись <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
