import { Garland } from '@/components/layout/Garland'

const STEPS = [
  {
    title: 'Залишаєте замовлення',
    text: 'Додаєте товар у кошик, вказуєте телефон і відділення Нової пошти. Платити ще не треба.',
  },
  {
    title: 'Ми вам телефонуємо',
    text: 'Підтверджуємо наявність, відповідаємо на запитання й домовляємося про доставку.',
  },
  {
    title: 'Оглядаєте й оплачуєте',
    text: 'На відділенні Нової пошти або в нашому магазині, якщо забираєте самі.',
  },
]

/* Steps are lamps: in a row under the garland, or one under another on a cord on phones */
export function HowToOrder() {
  return (
    <div className="surface-night">
      <h2 className="mb-5.5 text-center">Як замовити</h2>
      <div className="mx-[calc(50%-50vw)]">
        <Garland />
      </div>
      <ol className="mt-5 flex flex-col md:-mt-10.5 md:grid md:grid-cols-3 md:gap-5.5 lg:gap-10">
        {STEPS.map(({ title, text }, index) => (
          <li
            key={title}
            className="group relative flex gap-5.5 pb-9 last:pb-0 md:flex-col md:items-center md:gap-9.5 md:pb-0 md:text-center"
          >
            <span
              aria-hidden="true"
              className="absolute top-18 bottom-0 left-9 w-0.5 bg-garland group-last:hidden md:hidden"
            />
            <div aria-hidden="true" className="flex shrink-0 flex-col items-center">
              <span className="hidden h-14.5 w-0.5 bg-garland group-nth-2:-mt-5.5 group-nth-2:h-20 md:block" />
              <span className="hidden h-4 w-6.5 rounded-t-md bg-garland md:block" />
              <span className="flex size-18 items-center justify-center rounded-full bg-radial-[circle_at_50%_42%] from-lamp to-primary to-78% font-heading text-[2.375rem]/none font-bold text-primary-foreground shadow-lamp md:size-26 md:text-[3.375rem]/none">
                {index + 1}
              </span>
            </div>
            <div className="flex flex-col gap-1 pt-1 md:max-w-82.5 md:gap-2.5 md:pt-0">
              <h3>{title}</h3>
              <p className="text-muted-foreground lg:text-lg">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
