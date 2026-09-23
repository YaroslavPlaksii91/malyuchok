import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import type { LucideIcon } from 'lucide-react'
import {
  ChevronRight,
  CheckCircle2,
  Shield,
  Star,
  Truck,
  HeartHandshake,
  BadgeCheck,
  Award,
} from 'lucide-react'
import { cachedFindGlobal } from '@/lib/payload-cache'
import type { AboutSetting, Media } from '@/payload-types'

export const metadata: Metadata = {
  title: 'Про нас',
  description:
    'Малючок — магазин дитячих товарів у Збаражі: коляски, велосипеди, самокати, автокрісла з доставкою по Україні.',
  alternates: { canonical: '/about' },
}

type ValueItem = NonNullable<AboutSetting['values']>[number]

const ICONS: Record<ValueItem['icon'], LucideIcon> = {
  shield: Shield,
  star: Star,
  truck: Truck,
  heart: HeartHandshake,
  badge: BadgeCheck,
  award: Award,
}

const COLLAGE_SLOTS = [
  'col-span-3 row-span-2 rounded-2xl bg-muted overflow-hidden relative',
  'col-span-2 rounded-2xl bg-muted/70 overflow-hidden relative',
  'col-span-2 rounded-2xl bg-muted/50 overflow-hidden relative',
]

function toMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' ? value : null
}

async function fetchAbout(): Promise<AboutSetting | null> {
  try {
    return await cachedFindGlobal({ slug: 'about-settings', depth: 1 })
  } catch {
    return null
  }
}

function Quote({ text, highlight }: { text: string; highlight: string | null }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>
  const [before, ...rest] = text.split(highlight)
  return (
    <>
      {before}
      <span className="text-primary-text font-bold italic">{highlight}</span>
      {rest.join(highlight)}
    </>
  )
}

export default async function AboutPage() {
  const about = await fetchAbout()

  const heading = about?.heading || null
  const intro = about?.intro || null
  const image = toMedia(about?.image)
  const badgeValue = about?.badgeValue || null
  const badgeLabel = about?.badgeLabel || null
  const quote = about?.quote || null
  const quoteHighlight = about?.quoteHighlight || null
  const stats = about?.stats ?? []
  const missionHeading = about?.missionHeading || null
  const missionText = about?.missionText || null
  const missionPoints = about?.missionPoints ?? []
  const missionImages = (about?.missionImages ?? []).map((row) => toMedia(row.image))
  const valuesHeading = about?.valuesHeading || null
  const values = about?.values ?? []

  const showMission = Boolean(missionText || missionPoints.length > 0)
  const showValues = values.length > 0

  return (
    <div className="max-w-7xl mx-auto px-6">
      <section className="py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <nav className="flex items-center gap-1 text-sm mb-8 text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Головна
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary-text font-semibold">Про нас</span>
          </nav>
          {heading && (
            <h1 className="text-5xl sm:text-6xl font-black text-foreground leading-[1.05] mb-6">
              {heading}
            </h1>
          )}
          {intro && (
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">{intro}</p>
          )}
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] rounded-3xl bg-peach-deep overflow-hidden">
            {image?.url ? (
              <Image
                src={image.url}
                alt={image.alt || ''}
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
          {badgeValue && (
            <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-6 py-4 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.15)]">
              <div className="text-3xl font-black text-foreground">{badgeValue}</div>
              {badgeLabel && (
                <div className="text-xs text-muted-foreground mt-0.5">{badgeLabel}</div>
              )}
            </div>
          )}
        </div>
      </section>

      {quote && (
        <section className="py-16 border-t border-b border-border text-center">
          <p className="text-2xl sm:text-3xl font-medium text-foreground leading-relaxed max-w-4xl mx-auto">
            <Quote text={quote} highlight={quoteHighlight} />
          </p>
        </section>
      )}

      {stats.length > 0 && (
        <section className="py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.id ?? s.label} className="text-center">
              <div className="text-5xl font-black text-foreground mb-2">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </section>
      )}

      {showMission && (
        <section className="py-16 border-t border-border grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-5 grid-rows-2 gap-4 h-[420px]">
            {COLLAGE_SLOTS.map((slotClass, i) => {
              const media = missionImages[i] ?? null
              return (
                <div key={i} className={slotClass}>
                  {media?.url ? (
                    <Image
                      src={media.url}
                      alt={media.alt || ''}
                      fill
                      sizes="(max-width: 1024px) 60vw, 30vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-muted to-muted/40 flex items-center justify-center">
                      <span className="text-muted-foreground text-3xl select-none">🧸</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div>
            <p className="text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-3">
              Місія
            </p>
            {missionHeading && (
              <h2 className="text-4xl font-black text-foreground mb-6">{missionHeading}</h2>
            )}
            {missionText && (
              <p className="text-muted-foreground leading-relaxed mb-8">{missionText}</p>
            )}
            {missionPoints.length > 0 && (
              <ul className="flex flex-col gap-4">
                {missionPoints.map((point) => (
                  <li key={point.id ?? point.text} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-graphic shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm leading-relaxed">{point.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {showValues && (
        <section className="py-16 border-t border-border">
          <div className="mb-12">
            <p className="text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-3">
              Принципи
            </p>
            {valuesHeading && (
              <h2 className="text-3xl font-black text-foreground">{valuesHeading}</h2>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <div
                  key={item.id ?? item.title}
                  className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-primary-graphic" />
                  </div>
                  <h3 className="font-black text-foreground text-lg mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>
      )}

      <section className="py-16 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-black text-foreground mb-1">Готові зробити замовлення?</h3>
          <p className="text-muted-foreground text-sm">
            Перегляньте наш каталог або зверніться за консультацією
          </p>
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
