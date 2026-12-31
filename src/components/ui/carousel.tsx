'use client'

import * as React from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type CarouselApi = UseEmblaCarouselType[1]

/* Children are the slides; arrows appear once there is somewhere to scroll */
function Carousel({
  setApi,
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & { setApi?: (api: CarouselApi) => void }) {
  const [viewportRef, api] = useEmblaCarousel()
  const [canScroll, setCanScroll] = React.useState({ prev: false, next: false })

  React.useEffect(() => {
    if (!api) return
    setApi?.(api)
    const update = () => setCanScroll({ prev: api.canScrollPrev(), next: api.canScrollNext() })
    const frame = requestAnimationFrame(update)
    api.on('reInit', update).on('select', update)
    return () => {
      cancelAnimationFrame(frame)
      api.off('reInit', update).off('select', update)
    }
  }, [api, setApi])

  return (
    <div
      role="region"
      aria-roledescription="карусель"
      className={cn('relative', className)}
      {...props}
    >
      <div ref={viewportRef} className="overflow-hidden rounded-3xl">
        <div className="flex">
          {React.Children.map(children, (slide) => (
            <div className="min-w-0 shrink-0 grow-0 basis-full">{slide}</div>
          ))}
        </div>
      </div>
      {(canScroll.prev || canScroll.next) && (
        <>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Попереднє фото"
            disabled={!canScroll.prev}
            onClick={() => api?.scrollPrev()}
            className="absolute top-1/2 left-3 -translate-y-1/2"
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Наступне фото"
            disabled={!canScroll.next}
            onClick={() => api?.scrollNext()}
            className="absolute top-1/2 right-3 -translate-y-1/2"
          >
            <ChevronRightIcon />
          </Button>
        </>
      )}
    </div>
  )
}

export { Carousel, type CarouselApi }
