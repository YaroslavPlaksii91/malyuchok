'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Menu, Phone, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { phoneHref } from '@/lib/phone'
import { CartLink } from './CartLink'
import { Garland } from './Garland'
import { Logo } from './Logo'
import { BUYER_LINKS } from './links'

export interface MenuCategory {
  name: string
  slug: string
  image?: string
}

interface Props {
  categories: MenuCategory[]
  phone?: string | null
}

export function MobileMenu({ categories, phone }: Props) {
  const [open, setOpen] = useState(false)

  function closeOnLink(event: React.MouseEvent) {
    if (event.target instanceof Element && event.target.closest('a')) setOpen(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="night" size="icon" aria-label="Відкрити меню" className="lg:hidden">
          <Menu />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onClick={closeOnLink}
          className="surface-night fixed inset-0 z-50 flex flex-col overflow-y-auto pb-6 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 lg:hidden"
        >
          <Dialog.Title className="sr-only">Меню</Dialog.Title>
          <div className="page-container flex items-center justify-between gap-3 pt-6 pb-3.5">
            <Logo />
            <div className="flex gap-3">
              <CartLink />
              <Dialog.Close asChild>
                <Button variant="night" size="icon" aria-label="Закрити меню">
                  <X />
                </Button>
              </Dialog.Close>
            </div>
          </div>
          <div className="shrink-0">
            <Garland />
          </div>

          <div className="page-container flex grow flex-col">
            <nav aria-label="Категорії" className="grid gap-x-11 md:grid-cols-2">
              {categories.map(({ name, slug, image }) => (
                <Link
                  key={slug}
                  href={`/category/${slug}`}
                  className="flex min-h-16.5 items-center gap-4 border-b py-2 hover:text-link md:min-h-21"
                >
                  <span className="relative size-12.5 shrink-0 overflow-hidden rounded-full bg-night-raised md:size-15.5">
                    {image && (
                      <Image src={image} alt="" fill sizes="62px" className="object-cover" />
                    )}
                  </span>
                  <span className="grow font-heading text-[1.5625rem] leading-[1.1] font-bold md:text-[1.75rem]">
                    {name}
                  </span>
                  <ChevronRight className="size-5.5 shrink-0 text-primary" aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <Button asChild variant="night" size="sm" className="mt-4.5 text-lg md:self-start">
              <Link href="/catalog">Весь каталог</Link>
            </Button>

            <nav
              aria-label="Покупцям"
              className="flex flex-wrap justify-between gap-x-4 pt-3 pb-6 text-sm font-bold md:justify-start md:gap-x-7 md:text-lg"
            >
              {BUYER_LINKS.map(({ href, label }) => (
                <Link key={href} href={href} className="py-2.5 hover:text-link">
                  {label}
                </Link>
              ))}
            </nav>

            {phone && (
              <Button asChild size="lg" className="mt-auto md:mt-0 md:self-start">
                <a href={phoneHref(phone)}>
                  <Phone />
                  {phone}
                </a>
              </Button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
