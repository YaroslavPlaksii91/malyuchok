'use client'

import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

export interface CategoryTile {
  href: string
  label: string
  image?: string | StaticImageData
  isCurrent: boolean
}

export function CategoryTiles({ tiles }: { tiles: CategoryTile[] }) {
  const listRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const list = listRef.current
    const current = list?.querySelector<HTMLElement>('[aria-current]')
    if (!list || !current) return
    list.scrollLeft = current.offsetLeft - (list.clientWidth - current.clientWidth) / 2
  }, [])

  return (
    <nav
      ref={listRef}
      aria-label="Категорії"
      className="no-scrollbar relative -mx-4 -mt-6 -mb-5 flex gap-1 overflow-x-auto px-3 pt-11 pb-6.5 md:-mx-10 md:-mb-3 md:gap-1.5 md:px-10 lg:gap-3.5  lg:pt-12"
    >
      {tiles.map(({ href, label, image, isCurrent }) => (
        <Link
          key={href}
          href={href}
          aria-current={isCurrent ? 'page' : undefined}
          className="group flex flex-[1_0_6.125rem] flex-col items-center gap-3.5 text-center text-xs leading-tight font-extrabold hover:text-link aria-[current=page]:text-link lg:text-base lg:leading-tight"
        >
          <span className="relative size-17.5 overflow-hidden rounded-full bg-night-raised ring-3 ring-night-control-hover transition-[box-shadow,transform] duration-200 group-hover:-translate-y-0.5 group-hover:ring-primary group-aria-[current=page]:shadow-[0_0_44px_10px] group-aria-[current=page]:shadow-primary/40 group-aria-[current=page]:ring-4 group-aria-[current=page]:ring-primary group-aria-[current=page]:ring-offset-4 group-aria-[current=page]:ring-offset-night md:size-21.5 lg:size-26">
            {image && <Image src={image} alt="" fill sizes="104px" className="object-cover" />}
          </span>
          {label}
        </Link>
      ))}
    </nav>
  )
}
