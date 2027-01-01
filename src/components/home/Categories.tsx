import Image from 'next/image'
import Link from 'next/link'
import { Garland } from '@/components/layout/Garland'
import type { CategoryLink } from '@/lib/categories'

export function Categories({ categories }: { categories: CategoryLink[] }) {
  return (
    <section className="surface-night pb-19">
      <Garland />
      <div className="page-container flex flex-col gap-7 pt-5.5">
        <h2>Що шукаєте?</h2>
        <div className="grid gap-3.5 md:grid-cols-3 md:gap-4 lg:gap-5.5">
          {categories.map(({ name, slug, image }) => (
            <Link
              key={slug}
              href={`/category/${slug}`}
              className="group relative aspect-[2/1] overflow-hidden rounded-2xl bg-night-raised hover:text-link md:aspect-[4/3]"
            >
              {image && (
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-night-deep/90 to-70% px-5 pt-12.5 pb-4 font-heading text-[1.625rem]/tight font-bold md:text-[1.375rem]/tight lg:px-6 lg:pt-15 lg:pb-5 lg:text-[1.6875rem]/tight">
                {name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
