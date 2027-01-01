import Image from 'next/image'
import type { Product } from '@/payload-types'

type Props = Pick<Product, 'usageNotes' | 'defects'>

export function ProductCondition({ usageNotes, defects }: Props) {
  const marks = (defects ?? []).map(({ id, description, photo }, index) => ({
    id,
    description,
    number: index + 1,
    photo: (typeof photo === 'object' && photo?.url) || undefined,
  }))
  const photos = marks.filter(({ photo }) => photo)

  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-9 xl:gap-18">
      {photos.length > 0 && (
        <div className="grid grid-cols-2 gap-4 md:w-82.5 md:shrink-0 lg:w-107.5 xl:w-140">
          {photos.map(({ id, photo, number, description }) => (
            <div
              key={id}
              className="relative aspect-square overflow-hidden rounded-2xl only:col-span-2"
            >
              <Image
                src={photo!}
                alt={description}
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute top-3.5 left-3.5 flex size-11.5 items-center justify-center rounded-full bg-primary text-xl font-extrabold text-primary-foreground ring-5 ring-card"
              >
                {number}
              </span>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-6">
        <h2>Стан товару</h2>
        {usageNotes && <p className="text-xl whitespace-pre-line">{usageNotes}</p>}
        {marks.length > 0 && (
          <ol className="flex flex-col gap-5">
            {marks.map(({ id, number, description }) => (
              <li key={id} className="flex items-center gap-4.5 text-xl font-extrabold">
                <span
                  aria-hidden="true"
                  className="flex size-11.5 shrink-0 items-center justify-center rounded-full bg-night-raised text-night-foreground"
                >
                  {number}
                </span>
                {description}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
