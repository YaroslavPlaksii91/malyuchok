import { ShieldCheck, BadgeCheck, Truck, Award } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const ITEMS: {
  Icon: LucideIcon
  title: string
  desc: string
  iconColor: string
  iconBg: string
}[] = [
  {
    Icon: ShieldCheck,
    title: 'Безпека та сертифікація',
    desc: 'Усі товари відповідають стандартам безпеки ЄС та мають необхідні сертифікати',
    iconColor: 'text-[#3F9F6E]',
    iconBg: 'bg-[#D7F3E3]',
  },
  {
    Icon: BadgeCheck,
    title: 'Надійні бренди',
    desc: 'Maxi-Cosi, Cybex, Kinderkraft, Bugaboo та Joie у нашому асортименті',
    iconColor: 'text-[#3B82C4]',
    iconBg: 'bg-[#DCEAFB]',
  },
  {
    Icon: Truck,
    title: 'Доставка 1–2 дні',
    desc: 'Швидка доставка Новою Поштою по всій Україні з відстеженням',
    iconColor: 'text-primary',
    iconBg: 'bg-peach-deep',
  },
  {
    Icon: Award,
    title: 'Гарантія виробника',
    desc: 'Офіційна гарантія та повна підтримка після покупки',
    iconColor: 'text-[#D9539B]',
    iconBg: 'bg-[#F5DCEC]',
  },
]

export function WhyUsSection() {
  return (
    <section className="py-16 lg:py-20 bg-cream-accent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[11px] font-extrabold text-primary uppercase tracking-[0.18em] mb-2">Чому ми</p>
          <h2 className="text-3xl font-black text-foreground">Ваша довіра — наш пріоритет</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-[18px]">
          {ITEMS.map(({ Icon, title, desc, iconColor, iconBg }) => (
            <div
              key={title}
              className="bg-card border border-[#F5E3D2] rounded-[22px] p-7 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center mb-[18px]`}>
                <Icon className={`w-[22px] h-[22px] ${iconColor}`} />
              </div>
              <h3 className="font-extrabold text-foreground mb-2 text-[15px] leading-snug">{title}</h3>
              <p className="text-text-tertiary text-[13px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
