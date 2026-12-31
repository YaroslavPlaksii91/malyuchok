import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-14 lg:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-peach-deep rounded-[28px] p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex-1 max-w-xl">
            <p className="text-[11px] font-extrabold text-accent-foreground uppercase tracking-[0.18em] mb-3">
              Безкоштовна консультація
            </p>
            <h2 className="text-2xl lg:text-[26px] font-black text-ink leading-tight">
              Потрібна допомога у виборі коляски або автокрісла?
            </h2>
            <p className="mt-3 text-ink-soft text-sm leading-relaxed">
              Наші спеціалісти підберуть ідеальний варіант з урахуванням віку дитини, бюджету та
              умов використання.
            </p>
          </div>

          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-extrabold px-8 py-4 rounded-2xl transition-all duration-200 hover:shadow-md hover:scale-[1.02] text-sm whitespace-nowrap shadow-[0_10px_24px_-8px_rgba(255,107,69,0.55)]"
          >
            <MessageCircle className="w-4 h-4" />
            Отримати консультацію
          </Link>
        </div>
      </div>
    </section>
  )
}
