import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import {
  ChevronRight,
  Truck,
  RotateCcw,
  HelpCircle,
  CreditCard,
  MapPin,
  Package,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Доставка та оплата',
  description:
    'Доставка Новою Поштою по Україні, самовивіз у Збаражі, оплата при отриманні, обмін і повернення протягом 14 днів.',
  alternates: { canonical: '/info' },
}

const faq = [
  {
    q: 'Як перевірити наявність товару?',
    a: 'Зателефонуйте нам або напишіть у месенджер — ми підтвердимо наявність та зарезервуємо товар для вас.',
  },
  {
    q: 'Чи можна приміряти коляску перед покупкою?',
    a: 'Так, якщо ви знаходитесь у Збаражі — приходьте до нашого магазину. Ми покажемо товар у дії та допоможемо з вибором.',
  },
  {
    q: 'Чи всі товари нові?',
    a: 'Ні. У каталозі є і нові, і вживані товари — стан позначений на картці товару та у фільтрах. Для вживаних ми описуємо фактичний стан і всі відомі недоліки, а на фото — саме той примірник, який ви отримаєте.',
  },
  {
    q: 'Яка гарантія на товари?',
    a: 'На нові товари ми за законом відповідаємо за недоліки протягом 2 років з дня отримання, на вживані — протягом 1 року. Додатково на нові товари діє гарантія виробника: її термін залежить від бренду та вказаний у гарантійному талоні.',
  },
  {
    q: 'Чи можна замовити товар під час акції та отримати пізніше?',
    a: 'Так. При оплаті замовлення ціна фіксується на момент покупки, навіть якщо доставка буде пізніше.',
  },
  {
    q: 'Як дізнатись про нові надходження та акції?',
    a: 'Підписуйтесь на наш Instagram або Telegram — там ми першими публікуємо нові товари та спеціальні пропозиції.',
  },
  {
    q: 'Що робити якщо товар прийшов пошкоджений?',
    a: 'Сфотографуйте пошкодження та напишіть нам — бажано одразу після отримання, це найшвидший шлях. Звернутися можна протягом усього гарантійного строку.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function InfoPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-14">
          <nav className="flex items-center gap-1 text-sm mb-6 text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Головна
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary-text font-semibold">Інформація</span>
          </nav>
          <h1 className="text-4xl font-black text-foreground mb-3">
            Доставка, оплата та повернення
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Вся необхідна інформація про замовлення, доставку та умови повернення товарів.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-16">
          {[
            { href: '#delivery', label: 'Доставка та оплата' },
            { href: '#returns', label: 'Обмін та повернення' },
            { href: '#faq', label: 'FAQ' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-5 py-2.5 rounded-xl border border-border text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        <section id="delivery" className="scroll-mt-24 mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-primary-graphic" />
            </div>
            <h2 className="text-2xl font-black text-foreground">Доставка та оплата</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {[
              {
                icon: Package,
                title: 'Нова Пошта',
                desc: 'Доставка до відділення або поштомату. Термін — 1–3 робочих дні.',
                note: 'Вартість за тарифами перевізника',
              },
              {
                icon: MapPin,
                title: 'Самовивіз',
                desc: 'Забрати товар можна у нашому магазині у Збаражі, вул. Січових Стрільців 1а.',
                note: 'Безкоштовно',
              },
            ].map(({ icon: Icon, title, desc, note }) => (
              <div key={title} className="p-6 rounded-2xl border border-border bg-card">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-4 h-4 text-primary-graphic" />
                </div>
                <h3 className="font-black text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{desc}</p>
                <span className="text-xs font-bold text-primary-text bg-primary/8 px-3 py-1 rounded-full">
                  {note}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <CreditCard className="w-5 h-5 text-primary-graphic" />
              <h3 className="font-black text-foreground">Способи оплати</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {[
                'Готівка при отриманні',
                'Картка при отриманні',
                'Накладений платіж через Нову Пошту',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary-graphic shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="returns" className="scroll-mt-24 mb-20 pt-8 border-t border-border">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5 text-primary-graphic" />
            </div>
            <h2 className="text-2xl font-black text-foreground">Обмін та повернення</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-black text-foreground mb-4">Умови повернення</h3>
              <ul className="flex flex-col gap-3">
                {[
                  'Відмова від замовлення протягом 14 днів з дня отримання, без пояснення причин',
                  'Збережено товарний вигляд, комплектація та оригінальне пакування',
                  'Підтвердження покупки — чек, накладна або номер замовлення',
                  'Витрати на зворотну пересилку несе покупець (крім товару неналежної якості)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary-graphic shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-black text-foreground mb-4">Як оформити повернення</h3>
              <ol className="flex flex-col gap-3">
                {[
                  'Зателефонуйте або напишіть нам — погодимо деталі',
                  'Відправте товар Новою Поштою на нашу адресу',
                  'Повертаємо кошти протягом 14 днів з дня отримання товару',
                ].map((item, i) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary-text text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              <span className="font-bold">Зверніть увагу:</span> з гігієнічних міркувань не
              повертаються товари в розпечатаній упаковці — соски, пустушки, пляшечки для годування,
              молоковідсмоктувачі, горщики, натільна та постільна білизна. Те саме стосується
              товарів, виготовлених на індивідуальне замовлення. Якщо товар має недолік, ці
              обмеження не діють —{' '}
              <Link href="/offer" className="font-bold underline">
                див. оферту
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 pt-8 border-t border-border">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5 text-primary-graphic" />
            </div>
            <h2 className="text-2xl font-black text-foreground">Часті запитання</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {faq.map(({ q, a }) => (
              <div key={q} className="p-6 rounded-2xl border border-border bg-card">
                <h3 className="font-bold text-foreground mb-2 text-sm">{q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-8 rounded-2xl bg-ink text-white text-center">
            <h3 className="text-xl font-black mb-2">Не знайшли відповідь?</h3>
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
        </section>
      </div>
    </>
  )
}
