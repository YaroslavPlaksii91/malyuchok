import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Замовлення прийнято',
  robots: { index: false, follow: false },
}

export default function CheckoutSuccessPage() {
  return (
    <div className="max-w-lg mx-auto px-6 py-32 text-center">
      <div className="text-6xl mb-6 select-none">🎉</div>

      <h1 className="text-3xl font-black text-foreground mb-3">Дякуємо за замовлення!</h1>

      <p className="text-muted-foreground mb-10 text-base leading-relaxed">
        Ми зв&apos;яжемося з вами найближчим часом та підготуємо доставку. Очікуйте дзвінок від
        нашого менеджера для підтвердження.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Button asChild size="lg" className="rounded-xl font-bold px-8 w-full sm:w-auto">
          <Link href="/catalog">До магазину</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="rounded-xl font-bold px-8 w-full sm:w-auto"
        >
          <Link href="/">На головну</Link>
        </Button>
      </div>
    </div>
  )
}
