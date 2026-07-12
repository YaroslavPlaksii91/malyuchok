const ADVANTAGES = [
  {
    number: '01',
    title: 'Перевірені бренди',
    desc: 'Тільки сертифіковані товари від надійних виробників із всього світу',
  },
  {
    number: '02',
    title: 'Швидка доставка',
    desc: 'Доставляємо по всій Україні — від 1 до 3 робочих днів',
  },
  {
    number: '03',
    title: 'Гарантія якості',
    desc: 'Офіційна гарантія виробника та підтримка після покупки',
  },
  {
    number: '04',
    title: 'Безкоштовна консультація',
    desc: 'Наші спеціалісти допоможуть обрати ідеальний варіант',
  },
]

export function AdvantagesSection() {
  return (
    <section className="py-20 bg-ink">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-2">Чому ми</p>
            <h2 className="text-3xl font-black text-white">Наші переваги</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/8">
          {ADVANTAGES.map((item) => (
            <div key={item.number} className="bg-ink p-8">
              <div className="text-4xl font-black text-white/8 mb-6 font-mono">{item.number}</div>
              <h3 className="font-bold text-white mb-3 text-base">{item.title}</h3>
              <p className="text-white/38 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
