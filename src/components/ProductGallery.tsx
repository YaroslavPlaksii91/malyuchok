'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'

interface GalleryImage {
  url: string
  alt: string
}

export function ProductGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
  }, [])

  const handleSetApi = useCallback(
    (newApi: CarouselApi) => {
      setApi(newApi)
      if (newApi) {
        newApi.on('select', () => onSelect(newApi))
        onSelect(newApi)
      }
    },
    [onSelect],
  )

  if (!images.length) {
    return (
      <div className="aspect-square rounded-2xl bg-peach flex items-center justify-center text-7xl opacity-20">
        🧸
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main carousel */}
      <Carousel setApi={handleSetApi} opts={{ loop: false }} className="w-full">
        <CarouselContent>
          {images.map((img, i) => (
            <CarouselItem key={i}>
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-peach">
                <Image
                  src={img.url}
                  alt={img.alt || title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-3" />
            <CarouselNext className="right-3" />
          </>
        )}
      </Carousel>

      {/* Dot indicators */}
      {images.length > 1 && (
        <div className="flex justify-center gap-1.5">
          {images.map((_, i) => (
            <Button
              key={i}
              variant="ghost"
              size="icon-xs"
              onClick={() => api?.scrollTo(i)}
              className={`h-1.5 min-w-0 rounded-full p-0 ${
                i === current
                  ? 'w-5 bg-foreground hover:bg-foreground'
                  : 'w-1.5 bg-border hover:bg-muted-foreground'
              }`}
              aria-label={`Фото ${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {images.map((img, i) => (
            <Button
              key={i}
              variant="ghost"
              size="icon"
              onClick={() => api?.scrollTo(i)}
              aria-label={`Фото ${i + 1}`}
              className={`relative shrink-0 size-16 rounded-xl overflow-hidden bg-peach p-0 hover:bg-peach ${
                i === current
                  ? 'ring-2 ring-foreground ring-offset-1'
                  : 'opacity-50 hover:opacity-80'
              }`}
            >
              <Image
                src={img.url}
                alt={img.alt || title}
                fill
                sizes="64px"
                className="object-cover"
              />
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
