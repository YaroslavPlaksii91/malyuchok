'use client'

import { useCart } from '@/store/cartStore'
import { useCartSync } from '@/hooks/useCartSync'
import { useHydrated } from '@/hooks/useHydrated'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react'

const DELIVERY_COST = 150

export default function CartPage() {
  const hydrated = useHydrated()
  const items = useCart((s) => s.items)
  const removeItem = useCart((s) => s.removeItem)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const totalPrice = useCart((s) =>
    s.items.filter((i) => !i.unavailable).reduce((sum, i) => sum + i.price * i.quantity, 0),
  )
  const hasUnavailable = useCart((s) => s.items.some((i) => i.unavailable))
  useCartSync()

  const total = totalPrice + DELIVERY_COST

  if (!hydrated) return <div className="min-h-[60vh]" />

  if (!items.length) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="text-6xl mb-6 select-none">🛒</div>
        <h1 className="text-2xl font-black text-foreground mb-2">Кошик порожній</h1>
        <p className="text-muted-foreground mb-8 text-sm">
          Переглянути продукти, щоб знайти щось для вашої дитини
        </p>
        <Button asChild size="lg" className="rounded-xl font-bold px-8">
          <Link href="/catalog">До магазину</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-10 pb-40 lg:pb-10">
        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag className="w-6 h-6 text-primary-graphic" />
          <h1 className="text-2xl font-black text-foreground">Кошик</h1>
          <span className="text-sm text-muted-foreground">({items.length})</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-card border border-border rounded-2xl p-4 shadow-sm"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-subtle border border-border flex-shrink-0">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={80}
                      height={80}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl select-none">
                      🧸
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  {item.brand && (
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.1em] mb-0.5">
                      {item.brand}
                    </p>
                  )}
                  <p className="font-semibold text-foreground text-sm line-clamp-2 leading-snug">
                    {item.title}
                  </p>
                  {item.unavailable ? (
                    <p className="text-destructive font-bold mt-1.5 text-sm">Немає в наявності</p>
                  ) : (
                    <p className="text-primary-text font-black mt-1.5 text-base">
                      {(item.price * item.quantity).toLocaleString('uk-UA')} ₴
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="rounded-full text-muted-foreground"
                    aria-label="Зменшити кількість"
                  >
                    <Minus className="size-3.5" />
                  </Button>
                  <span className="w-7 text-center font-bold text-sm tabular-nums">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="rounded-full text-muted-foreground"
                    aria-label="Збільшити кількість"
                  >
                    <Plus className="size-3.5" />
                  </Button>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.id)}
                  className="text-border hover:text-destructive hover:bg-destructive/10 flex-shrink-0 ml-1"
                  aria-label="Видалити товар"
                >
                  <Trash2 className="size-4.5" />
                </Button>
              </div>
            ))}

            <Link
              href="/catalog"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mt-2 w-fit"
            >
              <ChevronLeft className="w-4 h-4" />
              Продовжити покупки
            </Link>
          </div>

          <div className="lg:col-span-1 hidden lg:block">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h2 className="text-base font-black text-foreground mb-5">Ваше замовлення</h2>

              <div className="flex flex-col gap-2 mb-5">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-muted-foreground truncate">
                      {item.title}
                      {item.quantity > 1 && (
                        <span className="text-muted-foreground"> × {item.quantity}</span>
                      )}
                    </span>
                    <span
                      className={`font-semibold shrink-0 ${item.unavailable ? 'text-destructive' : 'text-foreground'}`}
                    >
                      {item.unavailable
                        ? 'Немає'
                        : `${(item.price * item.quantity).toLocaleString('uk-UA')} ₴`}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 mb-5 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Підсумок</span>
                  <span className="font-semibold text-foreground">
                    {totalPrice.toLocaleString('uk-UA')} ₴
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Доставка</span>
                  <span className="font-semibold text-foreground">~{DELIVERY_COST} ₴</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                <span className="font-black text-foreground">Разом</span>
                <span className="text-2xl font-black text-primary-text">
                  {total.toLocaleString('uk-UA')} ₴
                </span>
              </div>

              <p className="text-[11px] text-muted-foreground mb-4">
                * Вартість доставки орієнтовна. Уточнюється при оформленні.
              </p>

              {hasUnavailable && (
                <p className="text-xs text-destructive mb-3">
                  Видаліть товари, яких немає в наявності, щоб оформити замовлення.
                </p>
              )}

              <Button
                asChild={!hasUnavailable}
                disabled={hasUnavailable}
                className="w-full rounded-xl font-bold"
                size="lg"
              >
                {hasUnavailable ? (
                  <span>Оформити замовлення</span>
                ) : (
                  <Link href="/checkout">
                    Оформити замовлення
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-card/95 backdrop-blur-sm border-t border-border shadow-lg">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-muted-foreground">
              Разом <span className="text-[11px]">(+ доставка ~{DELIVERY_COST} ₴)</span>
            </div>
            <span className="text-xl font-black text-foreground">
              {total.toLocaleString('uk-UA')} ₴
            </span>
          </div>
          <Button
            asChild={!hasUnavailable}
            disabled={hasUnavailable}
            className="w-full rounded-xl font-bold"
            size="lg"
          >
            {hasUnavailable ? (
              <span>Оформити замовлення</span>
            ) : (
              <Link href="/checkout">
                Оформити замовлення
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            )}
          </Button>
        </div>
      </div>
    </>
  )
}
