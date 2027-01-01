'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

export interface Photo {
  url: string
  alt: string
}

interface Props {
  photos: Photo[]
  index: number
  onIndexChange: (index: number) => void
  sizes: string
  /* Show the whole photo instead of filling the frame */
  contain?: boolean
  preloadFirst?: boolean
  className?: string
}

const SCROLL_END_DELAY = 100

/* Photos in a row, moved by a swipe or by changing the index */
export function PhotoScroller({
  photos,
  index,
  onIndexChange,
  sizes,
  contain = false,
  preloadFirst = false,
  className,
}: Props) {
  const rowRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    const row = rowRef.current
    row?.scrollTo({ left: index * row.clientWidth })
  }, [index])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  // Safari has no scrollend event in older versions, and reading the position during
  // the scroll would report the photos that are only passing by
  function handleScroll() {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      const row = rowRef.current
      if (row) onIndexChange(Math.round(row.scrollLeft / row.clientWidth))
    }, SCROLL_END_DELAY)
  }

  return (
    <div
      ref={rowRef}
      onScroll={handleScroll}
      className={cn(
        'no-scrollbar flex snap-x snap-mandatory overflow-x-auto motion-safe:scroll-smooth',
        className,
      )}
    >
      {photos.map(({ url, alt }, i) => (
        <div key={url} className="relative w-full shrink-0 snap-center" aria-hidden={i !== index}>
          <Image
            src={url}
            alt={alt}
            fill
            sizes={sizes}
            preload={preloadFirst && i === 0}
            className={contain ? 'object-contain' : 'object-cover'}
          />
        </div>
      ))}
    </div>
  )
}
