import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { HeroSection as HeroSectionData } from '@/payload-types'

async function fetchHero(): Promise<HeroSectionData> {
  const payload = await getPayload({ config })
  return await payload.findGlobal({ slug: 'hero-section', depth: 1 })
}

export async function HeroSection() {
  const hero = await fetchHero()

  const bgImage =
    hero.backgroundImage && typeof hero.backgroundImage !== 'number'
      ? hero.backgroundImage
      : null

  const heading = hero.heading || ''
  const subheading = hero.subheading || ''
  const imageUrl = bgImage?.url || null
  const imageAlt = bgImage?.alt || 'Дитячі товари Малючок'
  const stats = hero.stats ?? []

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          'radial-gradient(120% 100% at 85% 10%, #FFE3CF 0%, #FFF8F1 55%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-14">
        {/* Left: copy */}
        <div className="flex-1 lg:max-w-[520px] lg:pt-2">
          {hero.badge && (
            <div className="inline-flex items-center gap-2 bg-peach-deep text-accent-foreground font-extrabold text-xs px-3.5 py-[7px] rounded-full mb-5">
              {hero.badge}
            </div>
          )}

          {heading && (
            <h1 className="font-heading font-black text-[clamp(2rem,5vw,54px)] leading-[1.08] text-foreground">
              {heading}
            </h1>
          )}

          {subheading && (
            <p className="mt-5 text-[15px] lg:text-base leading-relaxed text-muted-foreground max-w-[440px]">
              {subheading}
            </p>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-extrabold text-[15px] px-7 py-4 rounded-2xl transition-all duration-200 hover:scale-[1.02] shadow-[0_10px_24px_-8px_rgba(255,107,69,0.55)]"
            >
              Дивитись каталог
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-foreground font-bold text-[15px] px-6 py-4 rounded-2xl border border-border hover:bg-peach/40 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              Допомогти з вибором
            </Link>
          </div>

          {stats.length > 0 && (
            <div className="mt-10 flex gap-10 border-t border-border pt-6">
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-black text-foreground">{s.value}</div>
                  <div className="text-xs text-text-tertiary mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: image */}
        <div className="flex-1 relative w-full">
          <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[520px] rounded-[28px] lg:rounded-[32px] overflow-hidden border-[6px] lg:border-[7px] border-white shadow-[0_30px_54px_-18px_rgba(180,100,60,0.4)] bg-peach-deep">
            {imageUrl ? (
              <>
                <Image
                  src={imageUrl}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  style={{ objectPosition: '38% 55%' }}
                  priority
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(200deg, rgba(255,150,90,.08), rgba(58,42,29,.18) 100%)',
                  }}
                />
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-6xl select-none opacity-40">
                🧸
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
