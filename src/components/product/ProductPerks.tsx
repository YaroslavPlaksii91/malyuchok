import Link from 'next/link'
import { CreditCard, Truck, Undo2 } from 'lucide-react'

const PERKS = [
  {
    icon: Truck,
    title: 'Відправка в день замовлення',
    text: 'Якщо замовити в робочий час. Новою поштою по всій Україні, за тарифами перевізника',
  },
  {
    icon: CreditCard,
    title: 'Оплата при отриманні',
    text: 'Оглядаєте на відділенні й лише тоді платите',
  },
  {
    icon: Undo2,
    title: '14 днів на повернення',
    text: (
      <>
        Якщо товаром не користувалися.{' '}
        <Link href="/info#returns" className="underline underline-offset-4 hover:text-link">
          Умови
        </Link>
      </>
    ),
  },
]

export function ProductPerks() {
  return (
    <ul className="flex flex-col gap-4 border-t border-night-control-hover pt-5.5">
      {PERKS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3.5">
          <Icon className="size-7 shrink-0 text-primary" strokeWidth={1.7} aria-hidden="true" />
          <div>
            <p className="text-lg/snug font-extrabold">{title}</p>
            <p className="text-sm text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
