import { ShieldCheck, BadgeCheck, Truck, Award, Heart, Star, Gift, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cachedFindGlobal } from '@/lib/payload-cache'
import type { WhyUsSection as WhyUsSectionData } from '@/payload-types'

type Item = NonNullable<WhyUsSectionData['items']>[number]

const ICONS: Record<Item['icon'], LucideIcon> = {
  shield: ShieldCheck,
  badge: BadgeCheck,
  truck: Truck,
  award: Award,
  heart: Heart,
  star: Star,
  gift: Gift,
  phone: Phone,
}

const COLORS: Record<Item['color'], { icon: string; bg: string }> = {
  green: { icon: 'text-tint-green', bg: 'bg-tint-green-soft' },
  blue: { icon: 'text-tint-blue', bg: 'bg-tint-blue-soft' },
  peach: { icon: 'text-primary-graphic', bg: 'bg-peach-deep' },
  pink: { icon: 'text-tint-pink', bg: 'bg-tint-pink-soft' },
}

async function fetchWhyUs(): Promise<WhyUsSectionData> {
  return await cachedFindGlobal({ slug: 'why-us-section', depth: 0 })
}

export async function WhyUsSection() {
  const data = await fetchWhyUs()
  const items = data.items ?? []

  if (items.length === 0) return null

  return (
    <section className="py-16 lg:py-20 bg-cream-accent">
      <div className="max-w-7xl mx-auto px-6">
        {(data.label || data.heading) && (
          <div className="text-center mb-12">
            {data.label && (
              <p className="text-[11px] font-extrabold text-primary-text uppercase tracking-[0.18em] mb-2">
                {data.label}
              </p>
            )}
            {data.heading && (
              <h2 className="text-3xl font-black text-foreground">{data.heading}</h2>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-[18px]">
          {items.map((item) => {
            const Icon = ICONS[item.icon]
            const color = COLORS[item.color]
            return (
              <div
                key={item.id ?? item.title}
                className="bg-card border border-[#F5E3D2] rounded-[22px] p-7 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${color.bg} flex items-center justify-center mb-[18px]`}
                >
                  <Icon className={`w-[22px] h-[22px] ${color.icon}`} />
                </div>
                <h3 className="font-extrabold text-foreground mb-2 text-[15px] leading-snug">
                  {item.title}
                </h3>
                <p className="text-text-tertiary text-[13px] leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
