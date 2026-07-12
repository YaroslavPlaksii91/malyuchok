import { getPayload } from 'payload'
import config from '@payload-config'

const PLACEHOLDER_REVIEWS = [
  {
    id: 1,
    authorName: 'Оксана М.',
    rating: 5,
    text: 'Чудовий магазин! Придбала коляску для малюка — якість відмінна, доставили швидко. Рекомендую всім батькам!',
  },
  {
    id: 2,
    authorName: 'Іван П.',
    rating: 5,
    text: 'Взяв велосипед синові на день народження. Дуже задоволені, все відповідає опису. Менеджер допоміг обрати розмір.',
  },
  {
    id: 3,
    authorName: 'Марія К.',
    rating: 5,
    text: "Замовила самокат і біговел. Обидва товари супер якості! Дитина в захваті. Обов'язково повернусь за покупками.",
  },
]

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`text-sm ${i < rating ? 'text-star' : 'text-border'}`}>★</span>
      ))}
    </div>
  )
}

export async function ReviewsSection() {
  const payload = await getPayload({ config })
  const { docs: reviews } = await payload.find({
    collection: 'reviews',
    limit: 3,
    sort: '-createdAt',
  })

  const list = reviews.length > 0
    ? reviews.map((r) => ({ id: r.id, authorName: r.authorName, rating: Number(r.rating), text: r.text }))
    : PLACEHOLDER_REVIEWS

  return (
    <section className="py-16 lg:py-20 bg-cream-accent border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <p className="text-[11px] font-extrabold text-primary uppercase tracking-[0.18em] mb-2">Відгуки</p>
          <h2 className="text-3xl font-black text-foreground">Що кажуть батьки</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {list.map((r) => (
            <div
              key={r.id}
              className="bg-card border border-[#F5E3D2] rounded-[22px] p-[26px] flex flex-col gap-3.5 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <Stars rating={r.rating} />
              <p className="text-[#7A6252] text-[13px] leading-relaxed flex-1">&laquo;{r.text}&raquo;</p>
              <div className="flex items-center gap-2.5 pt-3.5 border-t border-[#F5E3D2]">
                <div className="w-8 h-8 rounded-full bg-peach-deep flex items-center justify-center text-xs font-black text-accent-foreground">
                  {r.authorName[0]}
                </div>
                <span className="text-[13px] font-bold text-foreground">{r.authorName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
