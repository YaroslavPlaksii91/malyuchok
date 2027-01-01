'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { useMemo } from 'react'
import { PageSheet } from '@/components/layout/PageSheet'
import { Button } from '@/components/ui/button'
import { useHydrated } from '@/hooks/useHydrated'
import bear from '@/images/bear.webp'
import { getTotal, loadPlacedOrder, type PlacedOrder } from '@/lib/checkout'
import { formatPhone, phoneHref } from '@/lib/phone'
import { formatPrice } from '@/lib/price'
import { cn } from '@/lib/utils'
import type { Shop } from './PickupInfo'

const STEPS = {
  nova_poshta: [
    ['Зателефонуємо вам', 'Підтвердимо замовлення і відповімо на запитання.'],
    ['Відправимо Новою поштою', 'Ви отримаєте номер накладної, щоб бачити, де посилка.'],
    ['Заберете на пошті', 'Огляньте товар на відділенні. Якщо все гаразд, платіть і забирайте.'],
  ],
  pickup: [
    ['Зателефонуємо вам', 'Підтвердимо замовлення і домовимося, коли вам зручно приїхати.'],
    ['Відкладемо товари', 'Вони чекатимуть на вас у магазині.'],
    ['Приїдете й заберете', 'Огляньте все на місці. Якщо подобається, платіть і забирайте.'],
  ],
}

function NextSteps({ delivery }: Pick<PlacedOrder, 'delivery'>) {
  return (
    <ol>
      {STEPS[delivery].map(([title, text], index) => (
        <li key={title} className="group flex gap-5.5">
          <div className="flex flex-col items-center">
            <span
              aria-hidden="true"
              className={cn(
                'flex size-14 shrink-0 items-center justify-center rounded-full text-[1.375rem] font-extrabold',
                index === 0
                  ? 'bg-primary text-primary-foreground shadow-glow'
                  : 'bg-night-raised text-night-foreground',
              )}
            >
              {index + 1}
            </span>
            <span className="my-2.5 w-0.75 grow rounded-full bg-border group-last:hidden" />
          </div>
          <div className="flex flex-col items-start gap-1.5 pt-1 pb-8.5 group-last:pb-0">
            {index === 0 && (
              <span className="rounded-full bg-primary/40 px-3.5 py-0.5 text-sm font-extrabold">
                Зараз
              </span>
            )}
            <h3 className={cn(index > 0 && 'pt-2')}>{title}</h3>
            <p className="text-lg">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function OrderSummary({ order, shop }: { order: PlacedOrder; shop: Shop }) {
  const byPost = order.delivery === 'nova_poshta'

  return (
    <section className="panel flex flex-col gap-6 md:w-91.5 md:shrink-0 md:max-lg:px-6.5 lg:w-115 xl:w-140">
      <h2>Замовлення №{order.id}</h2>
      <ul className="flex flex-col gap-4">
        {order.items.map(({ id, title, summary, image, price, quantity }) => (
          <li key={id} className="flex items-center gap-4">
            <span className="relative h-19.5 w-17 shrink-0 overflow-hidden rounded-md bg-muted">
              {image && <Image src={image} alt="" fill sizes="68px" className="object-cover" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-lg/snug font-extrabold">
                {title}
                {quantity > 1 && `\u00A0×\u00A0${quantity}`}
              </p>
              {summary && <p className="text-sm text-muted-foreground">{summary}</p>}
            </div>
            <p className="text-lg font-extrabold whitespace-nowrap">
              {formatPrice(price * quantity)}
            </p>
          </li>
        ))}
      </ul>
      <p className="flex items-baseline justify-between gap-4 border-y py-5 text-lg/snug font-extrabold">
        До сплати при отриманні
        <span className="text-3xl/none whitespace-nowrap">
          {formatPrice(getTotal(order.items))}
        </span>
      </p>
      <dl className="flex flex-col gap-4 text-lg/snug">
        <div>
          <dt className="text-sm text-muted-foreground">
            {byPost ? 'Нова пошта, доставка за тарифами перевізника' : 'Самовивіз, безкоштовно'}
          </dt>
          <dd className="font-extrabold">
            {byPost
              ? `${order.city?.label}, ${order.branch?.label}`
              : [shop.address, shop.workingHours].filter(Boolean).join('. ')}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Отримує</dt>
          <dd className="font-extrabold">
            {order.name}, {formatPhone(order.phone)}
          </dd>
        </div>
      </dl>
      {shop.phone && (
        <div className="rounded-xl bg-background px-5 py-4.5">
          <p className="font-bold">Помітили помилку чи хочете щось змінити?</p>
          <a
            href={phoneHref(shop.phone)}
            className="flex items-center gap-2.5 py-1.5 text-xl font-extrabold hover:text-link"
          >
            <Phone className="size-6 text-link" strokeWidth={1.8} />
            {shop.phone}
          </a>
        </div>
      )}
    </section>
  )
}

export function OrderAccepted({ shop }: { shop: Shop }) {
  const hydrated = useHydrated()
  const order = useMemo(() => (hydrated ? loadPlacedOrder() : null), [hydrated])

  return (
    <>
      <div className="surface-night">
        <div className="page-container flex flex-col gap-6.5 pt-6.5 pb-14 md:flex-row md:items-center md:gap-8 xl:gap-18">
          <div className="flex min-w-0 flex-1 flex-col gap-5.5">
            <h1 className="xl:text-[3.75rem]">Дякуємо за&nbsp;замовлення!</h1>
            <p className="max-w-150 text-xl">
              Ми вже його отримали. Зателефонуємо
              {order && (
                <>
                  {' '}
                  на <b className="font-extrabold whitespace-nowrap">{formatPhone(order.phone)}</b>
                </>
              )}
              , щоб усе підтвердити.
            </p>
            {shop.workingHours && (
              <p className="text-lg font-bold text-muted-foreground">
                Телефонуємо в робочий час: {shop.workingHours}.
              </p>
            )}
          </div>
          <Image
            src={bear}
            alt=""
            preload
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 270px, 100vw"
            className="h-67.5 w-full rounded-t-[12.5rem] rounded-b-2xl object-cover object-[50%_60%] shadow-stage md:h-75 md:w-67.5 lg:h-95 lg:w-100"
          />
        </div>
      </div>
      <PageSheet>
        <div className="flex flex-col gap-11 md:flex-row md:items-start md:gap-7 md:pt-4 lg:gap-11 xl:gap-20">
          <section className="flex min-w-0 flex-1 flex-col gap-8.5">
            <h2>Наступні кроки</h2>
            <NextSteps delivery={order?.delivery ?? 'nova_poshta'} />
            <Button asChild className="md:self-start">
              <Link href="/catalog">Повернутися до каталогу</Link>
            </Button>
          </section>
          {order && <OrderSummary order={order} shop={shop} />}
        </div>
      </PageSheet>
    </>
  )
}
