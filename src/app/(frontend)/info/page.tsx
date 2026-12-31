import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { ChevronRight } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cachedFindGlobal } from '@/lib/payload-cache'

export const metadata: Metadata = {
  title: 'Доставка, оплата та повернення',
  description:
    'Відповіді на часті запитання: доставка Новою Поштою, самовивіз у Збаражі, оплата при отриманні, повернення протягом 14 днів, гарантія.',
  alternates: { canonical: '/info' },
}

export default async function InfoPage() {
  const faq = await cachedFindGlobal({ slug: 'faq', depth: 0 })
  const groups = (faq.groups ?? []).filter((g) => g.items && g.items.length > 0)

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups.flatMap((g) =>
      (g.items ?? []).map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    ),
  }

  return (
    <>
      {groups.length > 0 && <JsonLd data={faqJsonLd} />}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <nav className="flex items-center gap-1 text-sm mb-6 text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Головна
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-primary-text font-semibold">Питання та відповіді</span>
        </nav>

        <h1 className="text-4xl font-black text-foreground mb-3">Питання та відповіді</h1>
        <p className="text-muted-foreground mb-12">
          Доставка, оплата, повернення, гарантія та інше.
        </p>

        <div className="flex flex-col gap-12">
          {groups.map((g) => (
            <section key={g.id ?? g.title}>
              <h2 className="text-2xl font-black text-foreground mb-4">{g.title}</h2>
              <Accordion type="multiple" className="rounded-2xl border border-border bg-card px-6">
                {(g.items ?? []).map((item, i) => (
                  <AccordionItem key={item.id ?? i} value={item.id ?? String(i)}>
                    <AccordionTrigger className="py-4 text-base font-bold text-foreground hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-muted-foreground leading-relaxed whitespace-pre-line">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-2xl bg-ink text-white text-center">
          <h2 className="text-xl font-black mb-2">Не знайшли відповідь?</h2>
          <p className="text-on-ink-muted text-sm mb-6">
            Напишіть нам — відповімо протягом кількох годин
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-3.5 rounded-xl hover:bg-primary/90 transition-colors duration-200 text-sm"
          >
            Написати нам →
          </Link>
        </div>
      </div>
    </>
  )
}
