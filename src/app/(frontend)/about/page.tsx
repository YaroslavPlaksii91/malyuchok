import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, CheckCircle2, Shield, Star, Truck, HeartHandshake } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

export const metadata: Metadata = { title: 'Про нас' }

async function fetchAboutImage(): Promise<Media | null> {
  try {
    const payload = await getPayload({ config })
    const data = await payload.findGlobal({ slug: 'about-settings', depth: 1 })
    return data.image && typeof data.image === 'object' ? (data.image as Media) : null
  } catch {
    return null
  }
}

const stats = [
  { value: '500+', label: 'Задоволених сімей' },
  { value: '5+', label: 'Років досвіду' },
  { value: '100+', label: 'Товарів в асортименті' },
  { value: '100%', label: 'Офіційна гарантія' },
]

const missionPoints = [
  'Тільки сертифіковані товари зі стандартами безпеки ЄС',
  'Ретельний відбір кожного бренду та продукту',
  'Індивідуальний підхід до кожного покупця',
  'Доставка по всій Україні від 1 до 3 робочих днів',
]

const values = [
  {
    icon: Shield,
    title: 'Безпека',
    desc: 'Усі товари в нашому магазині мають сертифікати відповідності стандартам безпеки ЄС. Ваша дитина заслуговує лише перевіреного.',
  },
  {
    icon: Star,
    title: 'Якість',
    desc: 'Тільки перевірені виробники та надійні бренди зі всього світу. Ми ретельно тестуємо кожен продукт перед тим як додати до асортименту.',
  },
  {
    icon: Truck,
    title: 'Доставка',
    desc: 'Доставляємо по всій Україні через Нову Пошту та кур\'єром. Термін доставки — від 1 до 3 робочих днів залежно від міста.',
  },
  {
    icon: HeartHandshake,
    title: 'Турбота',
    desc: 'Підходимо до кожного замовлення з увагою та відповідальністю. Завжди готові допомогти підібрати ідеальний товар.',
  },
]

export default async function AboutPage() {
  const aboutImage = await fetchAboutImage()

  return (
    <div className="max-w-7xl mx-auto px-6">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <nav className="flex items-center gap-1 text-sm mb-8 text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Головна</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-semibold">Про нас</span>
          </nav>
          <h1 className="text-5xl sm:text-6xl font-black text-foreground leading-[1.05] mb-6">
            Магазин, якому довіряють батьки
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
            У Малючок ми віримо, що кожна дитина заслуговує на найкраще. Ретельно відбираємо безпечні та якісні товари, щоб ваша сім&apos;я могла насолоджуватися активним дитинством без турбот.
          </p>
        </div>

        {/* Store photo */}
        <div className="relative">
          <div className="relative aspect-[4/3] rounded-3xl bg-peach-deep overflow-hidden">
            {aboutImage?.url ? (
              <Image
                src={aboutImage.url}
                alt={aboutImage.alt || 'Малючок — дитячі товари'}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl select-none opacity-40">
                🧸
              </div>
            )}
          </div>
          {/* Floating stat badge */}
          <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-6 py-4 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.15)]">
            <div className="text-3xl font-black text-foreground">500+</div>
            <div className="text-xs text-muted-foreground mt-0.5">задоволених сімей</div>
          </div>
        </div>
      </section>

      {/* ── Quote ────────────────────────────────────────────── */}
      <section className="py-16 border-t border-b border-border text-center">
        <p className="text-2xl sm:text-3xl font-medium text-foreground leading-relaxed max-w-4xl mx-auto">
          Ми прагнемо змінити підхід до вибору дитячих товарів — пропонуючи{' '}
          <span className="text-primary font-bold italic">перевірені, безпечні та надійні</span>{' '}
          рішення для щасливого дитинства вашої родини.
        </p>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-5xl font-black text-foreground mb-2">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── Mission ──────────────────────────────────────────── */}
      <section className="py-16 border-t border-border grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — image collage */}
        <div className="grid grid-cols-5 grid-rows-2 gap-4 h-[420px]">
          <div className="col-span-3 row-span-2 rounded-2xl bg-muted overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
              <span className="text-muted-foreground/40 text-sm">Фото 1</span>
            </div>
          </div>
          <div className="col-span-2 rounded-2xl bg-muted/70 overflow-hidden mt-8">
            <div className="w-full h-full bg-gradient-to-br from-muted/80 to-muted/30 flex items-center justify-center">
              <span className="text-muted-foreground/40 text-sm">Фото 2</span>
            </div>
          </div>
          <div className="col-span-2 rounded-2xl bg-muted/50 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-muted/60 to-muted/20 flex items-center justify-center">
              <span className="text-muted-foreground/40 text-sm">Фото 3</span>
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div>
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-3">Місія</p>
          <h2 className="text-4xl font-black text-foreground mb-6">Наша місія</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Надавати батькам доступ до найкращих дитячих товарів від перевірених виробників. Ми дбаємо про безпеку, комфорт і радість кожної дитини, пропонуючи широкий асортимент колясок, велосипедів, автокрісел, самокатів та іншого спорядження.
          </p>
          <ul className="flex flex-col gap-4">
            {missionPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground text-sm leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────── */}
      <section className="py-16 border-t border-border">
        <div className="mb-12">
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-3">Принципи</p>
          <h2 className="text-3xl font-black text-foreground">Чому нам довіряють</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all duration-200">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-black text-foreground text-lg mb-3">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-16 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-black text-foreground mb-1">Готові зробити замовлення?</h3>
          <p className="text-muted-foreground text-sm">Перегляньте наш каталог або зверніться за консультацією</p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 bg-ink text-white font-bold px-8 py-4 rounded-xl hover:bg-ink-soft transition-colors duration-200 text-sm"
          >
            До каталогу →
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-border text-foreground font-semibold px-8 py-4 rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 text-sm"
          >
            Контакти
          </Link>
        </div>
      </section>

    </div>
  )
}
