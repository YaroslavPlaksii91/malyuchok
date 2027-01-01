import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, MapPin, Phone, Truck, X } from 'lucide-react'
import { PageHead } from '@/components/layout/PageHead'
import { PageSheet } from '@/components/layout/PageSheet'
import { Button } from '@/components/ui/button'
import { FactList } from '@/components/ui/fact-list'
import { phoneHref } from '@/lib/phone'
import { fetchSettings } from '@/lib/site-settings'

export const metadata: Metadata = {
  title: 'Доставка й оплата',
  description:
    'Доставка Новою поштою по всій Україні, самовивіз у Збаражі, оплата при отриманні, повернення протягом 14 днів.',
  alternates: { canonical: '/info' },
}

const PAYMENT_STEPS = [
  { title: 'Спершу оглядаєте', text: 'На відділенні Нової пошти або в нашому магазині.' },
  { title: 'Потім платите', text: 'Готівкою або карткою.' },
]

const RETURNABLE = [
  'товаром не користувалися',
  'збереглися вигляд, упаковка та ярлики',
  'є чек або інше підтвердження покупки',
]

const NOT_RETURNABLE = [
  'м’які та гумові надувні іграшки',
  'пустушки, пляшечки, пелюшки та інші товари для немовлят',
]

function ReturnRules({
  title,
  rules,
  icon,
  children,
}: {
  title: string
  rules: string[]
  icon: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className="panel flex flex-col gap-3.5">
      <h3>{title}</h3>
      <ul className="flex flex-col gap-3 text-lg/normal">
        {rules.map((rule) => (
          <li key={rule} className="flex gap-3.5">
            {icon}
            {rule}
          </li>
        ))}
      </ul>
      {children}
    </section>
  )
}

export default async function InfoPage() {
  const settings = await fetchSettings()
  const phone = settings?.phone

  return (
    <>
      <PageHead
        title="Доставка й оплата"
        lead="Відправляємо по всій Україні. Платите, коли отримали й оглянули."
      />
      <PageSheet>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <section className="panel surface-night flex flex-col gap-3.5 bg-night-raised">
            <h2 className="flex items-center gap-4 pb-2">
              <Truck className="size-9 text-primary" strokeWidth={1.7} aria-hidden="true" />
              Нова пошта
            </h2>
            <FactList
              facts={[
                { label: 'Відправляємо', value: 'того ж дня, якщо замовили в робочий час' },
                { label: 'У дорозі', value: '1–3 робочі дні' },
                { label: 'Вартість', value: 'за тарифами пошти' },
                { label: 'Куди', value: 'відділення або поштомат' },
              ]}
            />
            <p className="mt-auto text-muted-foreground">
              Великі товари, як-от візочки й велосипеди, надсилаємо лише на відділення.
            </p>
          </section>

          <section className="panel flex flex-col gap-3.5">
            <h2 className="flex items-center gap-4 pb-2">
              <MapPin className="size-9 text-link" strokeWidth={1.7} aria-hidden="true" />
              Самовивіз
            </h2>
            <FactList
              facts={[
                { label: 'Коли', value: 'після нашого дзвінка' },
                { label: 'Графік', value: settings?.workingHours },
                { label: 'Вартість', value: 'безкоштовно' },
                { label: 'Де', value: settings?.address },
              ].filter(({ value }) => value)}
            />
            <Link
              href="/contact"
              className="mt-auto self-start py-2 text-lg font-extrabold underline underline-offset-4 hover:text-link"
            >
              Як нас знайти
            </Link>
          </section>
        </div>

        <section className="flex flex-col gap-7 rounded-3xl bg-sand px-5 py-8 md:px-10 lg:flex-row lg:items-center lg:gap-18 lg:px-14 lg:py-13">
          <div className="flex flex-1 flex-col gap-3.5">
            <h2>Оплата при отриманні</h2>
            <p className="text-lg xl:text-xl">
              На сайті платити не потрібно. Замовляєте, ми телефонуємо й відправляємо.
            </p>
          </div>
          <ol className="flex flex-1 flex-col gap-5.5">
            {PAYMENT_STEPS.map(({ title, text }, index) => (
              <li key={title} className="flex gap-4.5">
                <span
                  aria-hidden="true"
                  className="flex size-12.5 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-extrabold"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-xl/snug font-extrabold">{title}</p>
                  <p className="text-lg text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="returns" className="flex scroll-mt-4 flex-col gap-6 pt-5">
          <div className="flex flex-col gap-2.5">
            <h2>Повернення</h2>
            <p className="max-w-190 text-lg xl:text-xl">
              Не підійшло? Протягом 14 днів товар можна обміняти або повернути. Спершу зателефонуйте
              нам, пересилання оплачує покупець.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
            <ReturnRules
              title="Приймемо назад, якщо"
              rules={RETURNABLE}
              icon={<Check className="mt-0.5 size-6 shrink-0 text-success-foreground" />}
            />
            <ReturnRules
              title="За законом не повертаються"
              rules={NOT_RETURNABLE}
              icon={<X className="mt-0.5 size-6 shrink-0 text-destructive" />}
            >
              <p className="text-sm text-muted-foreground">
                Перелік визначає постанова Кабінету Міністрів №172.
              </p>
            </ReturnRules>
          </div>
          <p className="rounded-2xl bg-card px-5 py-6 text-lg md:px-7.5">
            <b className="font-extrabold">Товар прийшов із дефектом?</b> Зателефонуйте, і ми
            замінимо його або повернемо гроші. Це стосується всіх товарів.
          </p>
        </section>

        {phone && (
          <section className="flex flex-wrap items-center justify-between gap-5 pt-3.5">
            <h2>Лишилися питання?</h2>
            <Button asChild size="lg">
              <a href={phoneHref(phone)}>
                <Phone />
                {phone}
              </a>
            </Button>
          </section>
        )}
      </PageSheet>
    </>
  )
}
