'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { PhotoScroller, type Photo } from './PhotoScroller'

interface Props {
  photos: Photo[]
  children?: React.ReactNode
}

function PhotoNav({
  index,
  total,
  onChange,
}: {
  index: number
  total: number
  onChange: (index: number) => void
}) {
  if (total < 2) return null

  return (
    <div className="absolute inset-x-5.5 bottom-5.5 flex items-center justify-between">
      <span className="rounded-full bg-night-deep/80 px-4.5 py-2 font-extrabold text-night-foreground">
        {index + 1} / {total}
      </span>
      <div className="flex gap-2.5">
        <Button
          variant="cream"
          size="icon"
          aria-label="Попереднє фото"
          onClick={() => onChange((index - 1 + total) % total)}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="cream"
          size="icon"
          aria-label="Наступне фото"
          onClick={() => onChange((index + 1) % total)}
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  )
}

export function ProductGallery({ photos, children }: Props) {
  const [index, setIndex] = useState(0)
  const scroller = { photos, index, onIndexChange: setIndex }
  const nav = <PhotoNav index={index} total={photos.length} onChange={setIndex} />

  function handleArrows(event: React.KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (step) setIndex((index + step + photos.length) % photos.length)
  }

  return (
    <Dialog.Root>
      <div className="flex flex-col-reverse gap-4 md:w-91.5 md:shrink-0 md:self-start lg:w-125 lg:flex-row xl:w-175">
        {photos.length > 1 && (
          <div
            role="group"
            aria-label="Фото товару"
            className="no-scrollbar -m-1.5 hidden gap-4 overflow-auto p-1.5 md:flex lg:max-h-140 lg:shrink-0 lg:flex-col xl:max-h-181"
          >
            {photos.map(({ url }, i) => (
              <button
                key={url}
                type="button"
                aria-label={`Фото ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className="relative size-20 shrink-0 overflow-hidden rounded-xl transition-opacity hover:opacity-80 aria-pressed:ring-4 aria-pressed:ring-primary lg:h-21 lg:w-18 xl:h-27 xl:w-23"
              >
                <Image src={url} alt="" fill sizes="92px" className="object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="relative h-100 w-full overflow-hidden rounded-3xl bg-night-raised shadow-stage md:h-118 lg:h-140 lg:min-w-0 lg:flex-1 lg:rounded-4xl xl:h-181">
          {photos.length > 0 ? (
            <>
              <PhotoScroller
                {...scroller}
                preloadFirst
                sizes="(min-width: 1280px) 592px, (min-width: 1024px) 412px, (min-width: 768px) 366px, 100vw"
                className="size-full"
              />
              <Dialog.Trigger asChild>
                <Button
                  variant="cream"
                  size="icon"
                  aria-label="Збільшити фото"
                  className="absolute top-5.5 right-5.5"
                >
                  <ZoomIn />
                </Button>
              </Dialog.Trigger>
              {nav}
            </>
          ) : (
            <p className="flex size-full items-center justify-center text-muted-foreground">
              Фото незабаром
            </p>
          )}
          <div className="absolute top-5.5 left-5.5">{children}</div>
        </div>
      </div>

      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={handleArrows}
          className="surface-night fixed inset-0 z-50 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
        >
          <Dialog.Title className="sr-only">Фото товару</Dialog.Title>
          <PhotoScroller {...scroller} contain sizes="100vw" className="size-full" />
          <Dialog.Close asChild>
            <Button
              variant="cream"
              size="icon"
              aria-label="Закрити"
              className="absolute top-5.5 right-5.5"
            >
              <X />
            </Button>
          </Dialog.Close>
          {nav}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
