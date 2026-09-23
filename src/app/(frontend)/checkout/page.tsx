'use client'

import { useState, useEffect, useRef } from 'react'
import { useHydrated } from '@/hooks/useHydrated'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCart } from '@/store/cartStore'
import { useCartSync } from '@/hooks/useCartSync'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ChevronLeft } from 'lucide-react'
import { NovaPoshtaSelect } from '@/components/NovaPoshtaSelect'
import { normalizeUaPhone, PHONE_ERROR } from '@/lib/phone'
import { PhoneInput } from '@/components/PhoneInput'

type DeliveryMethod = 'nova-poshta' | 'pickup'
type PaymentMethod = 'cash' | 'card'

const DELIVERY_COSTS: Record<DeliveryMethod, number> = {
  'nova-poshta': 150,
  pickup: 0,
}

const DELIVERY_OPTIONS: { value: DeliveryMethod; label: string; desc: string }[] = [
  { value: 'nova-poshta', label: 'Нова Пошта', desc: 'Доставка 1–3 робочих дні, ~150 ₴' },
  { value: 'pickup', label: 'Самовивіз', desc: 'Безкоштовно, Збараж' },
]

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; desc: string }[] = [
  { value: 'cash', label: 'Готівка при отриманні', desc: '' },
  { value: 'card', label: 'Картка при отриманні', desc: '' },
]

const STORAGE_KEY = 'malyuchok-checkout'

type FormErrors = Partial<Record<keyof FormData | 'city', string>>

interface FormData {
  name: string
  phone: string
  email: string
  delivery: DeliveryMethod
  payment: PaymentMethod
  notes: string
}

const defaultForm: FormData = {
  name: '',
  phone: '',
  email: '',
  delivery: 'nova-poshta',
  payment: 'cash',
  notes: '',
}

const labelClass = 'text-sm font-semibold text-foreground mb-1.5'
const sectionClass = 'bg-card border border-border rounded-2xl p-6'
const sectionTitleClass = 'text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-5'
const radioClass =
  'flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors duration-200'

function loadSavedForm(): FormData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return defaultForm
    const data = JSON.parse(saved) as Partial<FormData>
    if (data.delivery && !(data.delivery in DELIVERY_COSTS)) delete data.delivery
    if (data.payment && !PAYMENT_OPTIONS.some((o) => o.value === data.payment)) delete data.payment
    return { ...defaultForm, ...data }
  } catch {
    return defaultForm
  }
}

export default function CheckoutPage() {
  const hydrated = useHydrated()
  return hydrated ? <CheckoutForm /> : <div className="min-h-[60vh]" />
}

function CheckoutForm() {
  const router = useRouter()
  const items = useCart((s) => s.items)
  const hasUnavailable = items.some((i) => i.unavailable)
  const totalPrice = useCart((s) =>
    s.items.filter((i) => !i.unavailable).reduce((sum, i) => sum + i.price * i.quantity, 0),
  )
  useCartSync()
  const clearCart = useCart((s) => s.clearCart)

  const [form, setForm] = useState<FormData>(loadSavedForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')
  const [npCity, setNpCity] = useState('')
  const [npWarehouse, setNpWarehouse] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const deliveryCost = DELIVERY_COSTS[form.delivery]
  const total = totalPrice + deliveryCost

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
    } catch {}
  }, [form])

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = (): boolean => {
    const errs: FormErrors = {}
    if (!form.name.trim()) errs.name = "Вкажіть ваше ім'я"
    if (!form.phone.trim()) errs.phone = 'Вкажіть номер телефону'
    else if (!normalizeUaPhone(form.phone)) errs.phone = PHONE_ERROR
    if (form.delivery === 'nova-poshta' && (!npCity || !npWarehouse))
      errs.city = 'Оберіть місто та відділення'
    setErrors(errs)
    const valid = Object.keys(errs).length === 0
    if (!valid) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      })
    }
    return valid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!items.length || hasUnavailable || !validate()) return
    setServerError('')
    setSubmitting(true)

    try {
      const commentParts = [
        `Доставка: ${DELIVERY_OPTIONS.find((o) => o.value === form.delivery)?.label}`,
        npCity && `Місто: ${npCity}`,
        npWarehouse && `Відділення НП: ${npWarehouse}`,
        `Оплата: ${PAYMENT_OPTIONS.find((o) => o.value === form.payment)?.label}`,
        form.email && `Email: ${form.email}`,
        form.notes && `Примітка: ${form.notes}`,
      ]
        .filter(Boolean)
        .join('\n')

      const res = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: form.name,
          phone: normalizeUaPhone(form.phone),
          comment: commentParts,
          items: items.map((item) => ({ product: item.id, quantity: item.quantity })),
        }),
      })

      if (!res.ok) {
        setServerError('Помилка при відправці. Спробуйте ще раз.')
        setSubmitting(false)
        return
      }

      setSubmitted(true)
      clearCart()
      localStorage.removeItem(STORAGE_KEY)
      router.push('/checkout/success')
    } catch {
      setServerError('Немає зʼєднання. Перевірте інтернет.')
      setSubmitting(false)
    }
  }

  if (!items.length && !submitted) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="text-6xl mb-6 select-none">🛒</div>
        <h1 className="text-2xl font-black text-foreground mb-2">Кошик порожній</h1>
        <p className="text-muted-foreground mb-8 text-sm">
          Додайте товари, щоб оформити замовлення
        </p>
        <Button asChild size="lg" className="rounded-xl font-bold px-8">
          <Link href="/catalog">До магазину</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link
        href="/cart"
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-8 w-fit"
      >
        <ChevronLeft className="w-4 h-4" />
        Назад до кошика
      </Link>

      <p className="text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-2">
        Замовлення
      </p>
      <h1 className="text-3xl font-black text-foreground mb-10">Оформлення замовлення</h1>

      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className={sectionClass}>
              <p className={sectionTitleClass}>01 — Контактні дані</p>
              <div className="flex flex-col gap-4">
                <div>
                  <Label className={labelClass} htmlFor="name">
                    Ваше ім&apos;я *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="Олена Коваленко"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="text-xs text-destructive mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <Label className={labelClass} htmlFor="phone">
                    Телефон *
                  </Label>
                  <PhoneInput
                    id="phone"
                    value={form.phone}
                    onChange={(v) => set('phone', v)}
                    invalid={Boolean(errors.phone)}
                    describedBy={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" role="alert" className="text-xs text-destructive mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div>
                  <Label className={labelClass} htmlFor="email">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    maxLength={200}
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    placeholder="email@example.com"
                  />
                </div>
              </div>
            </div>

            <div className={sectionClass}>
              <p className={sectionTitleClass}>02 — Доставка</p>

              {form.delivery === 'nova-poshta' && (
                <div className="mb-5">
                  <NovaPoshtaSelect
                    error={errors.city}
                    onSelect={(city, warehouse) => {
                      setNpCity(city)
                      setNpWarehouse(warehouse)
                      if (errors.city) setErrors((e) => ({ ...e, city: undefined }))
                    }}
                  />
                </div>
              )}

              <p className={labelClass}>Спосіб доставки</p>
              <RadioGroup
                value={form.delivery}
                onValueChange={(v) => set('delivery', v as FormData['delivery'])}
                className="gap-2"
              >
                {DELIVERY_OPTIONS.map((opt) => (
                  <Label
                    key={opt.value}
                    htmlFor={`delivery-${opt.value}`}
                    className={`${radioClass} ${
                      form.delivery === opt.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <RadioGroupItem
                      id={`delivery-${opt.value}`}
                      value={opt.value}
                      className="mt-0.5"
                    />
                    <span className="flex-1">
                      <span className="text-sm font-semibold text-foreground block">
                        {opt.label}
                      </span>
                      {opt.desc && (
                        <span className="text-xs text-muted-foreground">{opt.desc}</span>
                      )}
                    </span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            <div className={sectionClass}>
              <p className={sectionTitleClass}>03 — Оплата</p>
              <RadioGroup
                value={form.payment}
                onValueChange={(v) => set('payment', v as FormData['payment'])}
                className="gap-2"
              >
                {PAYMENT_OPTIONS.map((opt) => (
                  <Label
                    key={opt.value}
                    htmlFor={`payment-${opt.value}`}
                    className={`${radioClass} ${
                      form.payment === opt.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <RadioGroupItem
                      id={`payment-${opt.value}`}
                      value={opt.value}
                      className="mt-0.5"
                    />
                    <span className="flex-1">
                      <span className="text-sm font-semibold text-foreground block">
                        {opt.label}
                      </span>
                      {opt.desc && (
                        <span className="text-xs text-muted-foreground">{opt.desc}</span>
                      )}
                    </span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            <div className={sectionClass}>
              <p className={sectionTitleClass}>04 — Примітки</p>
              <Label className={labelClass} htmlFor="notes">
                Коментар до замовлення
              </Label>
              <Textarea
                id="notes"
                value={form.notes}
                onChange={(e) => set('notes', e.target.value)}
                placeholder="Будь-які уточнення чи побажання..."
                rows={3}
                className="min-h-28 resize-none"
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <p className={sectionTitleClass}>Ваше замовлення</p>

              <div className="flex flex-col gap-3 mb-5">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl overflow-hidden bg-surface-subtle border border-border flex-shrink-0">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={44}
                          height={44}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-lg select-none">
                          🧸
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">{item.title}</p>
                      <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                    </div>
                    {item.unavailable ? (
                      <p className="text-xs font-bold text-destructive shrink-0">
                        Немає в наявності
                      </p>
                    ) : (
                      <p className="text-sm font-bold text-foreground shrink-0">
                        {(item.price * item.quantity).toLocaleString('uk-UA')} ₴
                      </p>
                    )}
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
                  <span className="font-semibold text-foreground">
                    {deliveryCost === 0
                      ? 'Безкоштовно'
                      : `~${deliveryCost.toLocaleString('uk-UA')} ₴`}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                <span className="font-black text-foreground">Разом</span>
                <span className="text-2xl font-black text-primary-text">
                  {total.toLocaleString('uk-UA')} ₴
                </span>
              </div>

              {serverError && (
                <p
                  role="alert"
                  className="text-sm text-destructive bg-destructive/8 rounded-xl px-4 py-2 mb-4"
                >
                  {serverError}
                </p>
              )}

              {hasUnavailable && (
                <p role="alert" className="text-xs text-destructive mb-3">
                  Деяких товарів немає в наявності — видаліть їх у кошику, щоб продовжити.
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting || hasUnavailable}
                className="w-full rounded-xl font-bold"
                size="lg"
              >
                {submitting ? 'Відправляємо...' : 'Підтвердити замовлення'}
              </Button>

              <p className="text-[11px] text-muted-foreground mt-3 text-center leading-relaxed">
                Натискаючи «Підтвердити замовлення», ви приймаєте умови{' '}
                <Link href="/offer" className="underline hover:text-foreground">
                  Публічної оферти
                </Link>{' '}
                та підтверджуєте, що ознайомилися з{' '}
                <Link href="/privacy" className="underline hover:text-foreground">
                  Політикою конфіденційності
                </Link>
                . Менеджер зателефонує для підтвердження замовлення.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
