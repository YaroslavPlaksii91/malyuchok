'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type GalleryImage = { id: string; url: string; alt: string }

export function GallerySlider({ images }: { images: GalleryImage[] }) {
  const trackRef = useRef<HTMLDivElement>(null)

  function scroll(dir: 'prev' | 'next') {
    const track = trackRef.current
    if (!track) return
    const itemWidth = track.firstElementChild?.clientWidth ?? 0
    track.scrollBy({ left: dir === 'next' ? itemWidth + 12 : -(itemWidth + 12), behavior: 'smooth' })
  }

  return (
    <div className="relative group/slider">
      {/* Track */}
      <div
        ref={trackRef}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none"
        style={{ scrollbarWidth: 'none' }}
      >
        {images.map((img) => (
          <div
            key={img.id}
            className="snap-start shrink-0 relative overflow-hidden rounded-2xl bg-surface-subtle"
            style={{ width: 'calc(33.333% - 8px)', aspectRatio: '4 / 3' }}
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 90vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => scroll('prev')}
        aria-label="Попереднє фото"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-border shadow-md flex items-center justify-center text-foreground opacity-0 group-hover/slider:opacity-100 hover:bg-white transition-all duration-200"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => scroll('next')}
        aria-label="Наступне фото"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-border shadow-md flex items-center justify-center text-foreground opacity-0 group-hover/slider:opacity-100 hover:bg-white transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  )
}
