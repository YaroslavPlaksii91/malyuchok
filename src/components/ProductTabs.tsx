'use client'

import { useState } from 'react'

interface Props {
  description?: string | null
  characteristics?: { key: string; value: string }[] | null
  features?: { text: string }[] | null
  reviews?: { id: number; authorName: string; rating: number; text: string }[]
}

const TABS = ['Опис', 'Характеристики', 'Відгуки', 'Доставка та повернення'] as const
type Tab = (typeof TABS)[number]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? 'text-amber-400' : 'text-border'}>
          ★
        </span>
      ))}
    </div>
  )
}

function RatingSummary({ reviews }: { reviews: { rating: number }[] }) {
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }))

  return (
    <div className="flex gap-8 items-center mb-8 bg-surface-subtle rounded-2xl p-5">
      <div className="text-center">
        <p className="text-4xl font-black text-foreground">{avg.toFixed(1)}</p>
        <StarRating rating={Math.round(avg)} />
        <p className="text-xs text-muted-foreground mt-1">{reviews.length} відгуків</p>
      </div>
      <div className="flex-1">
        {counts.map(({ star, count }) => (
          <div key={star} className="flex items-center gap-2 mb-1">
            <span className="text-xs text-muted-foreground w-3">{star}</span>
            <span className="text-amber-400 text-xs">★</span>
            <div className="flex-1 bg-border rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-amber-400 h-full rounded-full transition-all"
                style={{ width: reviews.length ? `${(count / reviews.length) * 100}%` : '0%' }}
              />
            </div>
            <span className="text-xs text-muted-foreground w-3 text-right">{count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ProductTabs({ description, characteristics, features, reviews = [] }: Props) {
  const [active, setActive] = useState<Tab>('Опис')

  return (
    <div className="mt-10 pt-8 border-t border-border">
      {/* Tab bar */}
      <div className="flex gap-0 border-b border-border mb-8 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-4 py-3 text-sm font-semibold transition-all duration-200 -mb-px whitespace-nowrap ${
              active === tab
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground border-b-2 border-transparent'
            }`}
          >
            {tab}
            {tab === 'Відгуки' && reviews.length > 0 && (
              <span className="ml-1.5 text-[10px] bg-muted text-muted-foreground rounded-full px-1.5 py-0.5">
                {reviews.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Опис */}
      {active === 'Опис' && (
        <div>
          {description && (
            <p className="text-muted-foreground leading-relaxed text-sm mb-6">{description}</p>
          )}
          {features && features.length > 0 && (
            <ul className="flex flex-col gap-2">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="text-primary mt-0.5 shrink-0">✓</span>
                  {f.text}
                </li>
              ))}
            </ul>
          )}
          {!description && (!features || features.length === 0) && (
            <p className="text-muted-foreground text-sm">Опис відсутній.</p>
          )}
        </div>
      )}

      {/* Характеристики */}
      {active === 'Характеристики' && (
        <div>
          {characteristics && characteristics.length > 0 ? (
            <div className="rounded-xl overflow-hidden border border-border">
              {characteristics.map((char, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between px-4 py-3 text-sm ${
                    i % 2 === 0 ? 'bg-surface-subtle' : 'bg-card'
                  }`}
                >
                  <span className="text-muted-foreground">{char.key}</span>
                  <span className="font-semibold text-foreground text-right ml-4">{char.value}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">Характеристики відсутні.</p>
          )}
        </div>
      )}

      {/* Відгуки */}
      {active === 'Відгуки' && (
        <div>
          {reviews.length > 0 ? (
            <>
              <RatingSummary reviews={reviews} />
              <div className="flex flex-col gap-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-surface-subtle rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm text-foreground">
                        {review.authorName}
                      </span>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{review.text}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-2xl mb-3">💬</p>
              <p className="font-semibold text-foreground mb-1">Ще немає відгуків</p>
              <p className="text-sm text-muted-foreground mb-5">
                Будьте першим, хто залишить відгук про цей товар.
              </p>
              <button className="text-sm font-semibold text-primary hover:underline">
                Написати відгук
              </button>
            </div>
          )}
        </div>
      )}

      {/* Доставка та повернення */}
      {active === 'Доставка та повернення' && (
        <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
          <div>
            <p className="font-semibold text-foreground mb-1">Доставка</p>
            <p>
              Доставляємо по всій Україні кур'єрською службою Нова Пошта та Укрпошта. Термін
              доставки — 1–3 робочих дні після підтвердження замовлення.
            </p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Самовивіз</p>
            <p>
              Можливий самовивіз з нашого магазину за адресою, вказаною в контактах. Попередньо
              зв'яжіться з нами для підтвердження наявності товару.
            </p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Повернення</p>
            <p>
              Повернення товару можливе протягом 14 днів з моменту отримання. Товар має бути у
              незміненому вигляді, з оригінальним пакуванням та всіма комплектуючими.
            </p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Гарантія</p>
            <p>
              На всі товари надається офіційна гарантія від виробника. Термін гарантії залежить від
              товару та вказаний в описі або на упаковці.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
