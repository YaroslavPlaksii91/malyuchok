import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export interface PageSuggestion {
  href: string
  title: string
  description: string
  sections: string[]
}

interface Props {
  heading?: string
  suggestions: PageSuggestion[]
}

export function PageSuggestions({ heading = 'Більше на сайті', suggestions }: Props) {
  return (
    <section className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-2">
          Навігація
        </p>
        <h2 className="text-2xl font-black text-foreground mb-10">{heading}</h2>

        <div className={`grid gap-4 ${suggestions.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
          {suggestions.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex flex-col justify-between bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div>
                <h3 className="font-black text-foreground text-lg mb-2 group-hover:text-primary-text transition-colors duration-200">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {s.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.sections.map((section) => (
                    <span
                      key={section}
                      className="text-[11px] font-semibold text-muted-foreground bg-muted border border-border px-2.5 py-1 rounded-full"
                    >
                      {section}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 mt-6 text-sm font-semibold text-muted-foreground group-hover:text-primary-text transition-colors duration-200">
                Перейти
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
