import { Star } from 'lucide-react'
import { cachedFind } from '@/lib/payload-cache'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`Оцінка ${rating} з 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`size-4 ${i < rating ? 'fill-link text-link' : 'fill-border text-border'}`}
        />
      ))}
    </div>
  )
}

export async function ReviewsSection() {
  const { docs: reviews } = await cachedFind({
    collection: 'reviews',
    limit: 3,
    sort: '-createdAt',
  })

  if (reviews.length === 0) return null

  const list = reviews.map((r) => ({
    id: r.id,
    authorName: r.authorName,
    rating: Number(r.rating),
    text: r.text,
  }))

  return (
    <section className="py-16 lg:py-20 bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <p className="text-[11px] font-extrabold text-link uppercase tracking-[0.18em] mb-2">
            Відгуки
          </p>
          <h2 className="text-3xl font-black text-foreground">Що кажуть батьки</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {list.map((r) => (
            <div
              key={r.id}
              className="bg-card border border-border rounded-[22px] p-[26px] flex flex-col gap-3.5 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <Stars rating={r.rating} />
              <p className="text-muted-foreground text-[13px] leading-relaxed flex-1">
                &laquo;{r.text}&raquo;
              </p>
              <div className="flex items-center gap-2.5 pt-3.5 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-black text-link">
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
