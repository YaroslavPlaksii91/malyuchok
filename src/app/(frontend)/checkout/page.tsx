'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCart } from '@/store/cartStore'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import { NovaPoshtaSelect } from '@/components/NovaPoshtaSelect'

type DeliveryMethod = 'nova-poshta' | 'courier' | 'pickup'
type PaymentMethod = 'cash' | 'card' | 'online'

const DELIVERY_COSTS: Record<DeliveryMethod, number> = {
  'nova-poshta': 150,
  courier: 200,
  pickup: 0,
}

const DELIVERY_OPTIONS: { value: DeliveryMethod; label: string; desc: string }[] = [
  { value: 'nova-poshta', label: 'Нова Пошта', desc: 'Доставка 1–3 робочих дні, ~150 ₴' },
  { value: 'courier', label: "Кур'єр", desc: 'По місту, день в день, ~200 ₴' },
  { value: 'pickup', label: 'Самовивіз', desc: 'Безкоштовно, Збараж' },
]

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; desc: string }[] = [
  { value: 'cash', label: 'Готівка при отриманні', desc: '' },
  { value: 'card', label: 'Картка при отриманні', desc: '' },
  { value: 'online', label: 'Онлайн оплата', desc: 'Visa, Mastercard' },
]

const STORAGE_KEY = 'malyuchok-checkout'

interface FormData {
  name: string
  phone: string
  email: string
  city: string
  address: string
  delivery: DeliveryMethod
  payment: PaymentMethod
  notes: string
}

const defaultForm: FormData = {
  name: '',
  phone: '',
  email: '',
  city: '',
  address: '',
  delivery: 'nova-poshta',
  payment: 'cash',
  notes: '',
}

const inputClass =
  'w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-all duration-200'
const labelClass = 'block text-sm font-semibold text-foreground mb-1.5'
const sectionClass = 'bg-card border border-border rounded-2xl p-6'
const sectionTitleClass = 'text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-5'
const radioClass =
  'flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors duration-200'

export default function CheckoutPage() {
  const router = useRouter()
  const items = useCart((s) => s.items)
  const totalPrice = useCart((s) => s.items.reduce((sum, i) => sum + i.price * i.quantity, 0))
  const { clearCart } = useCart()

  const [form, setForm] = useState<FormData>(defaultForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [npCity, setNpCity] = useState('')
  const [npWarehouse, setNpWarehouse] = useState('')

  const deliveryCost = DELIVERY_COSTS[form.delivery]
  const total = totalPrice + deliveryCost

  // Load saved form from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved) as Partial<FormData>
        setForm((prev) => ({ ...prev, ...data }))
      }
    } catch {}
  }, [])

  // Auto-save form changes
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
    const errs: Partial<Record<keyof FormData, string>> = {}
    if (!form.name.trim()) errs.name = "Вкажіть ваше ім'я"
    if (!form.phone.trim()) errs.phone = 'Вкажіть номер телефону'
    if (form.delivery === 'nova-poshta' && (!npCity || !npWarehouse)) errs.city = 'Оберіть місто та відділення'
    if (form.delivery === 'courier' && !form.city.trim()) errs.city = 'Вкажіть місто'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!items.length || !validate()) return
    setServerError('')
    setSubmitting(true)

    try {
      const commentParts = [
        form.email && `Email: ${form.email}`,
        npCity && `Місто: ${npCity}`,
        npWarehouse && `Відділення НП: ${npWarehouse}`,
        !npCity && form.city && `Місто: ${form.city}`,
        form.address && `Адреса: ${form.address}`,
        `Доставка: ${DELIVERY_OPTIONS.find((o) => o.value === form.delivery)?.label}`,
        `Оплата: ${PAYMENT_OPTIONS.find((o) => o.value === form.payment)?.label}`,
        form.notes && `Примітка: ${form.notes}`,
      ]
        .filter(Boolean)
        .join('. ')

      const res = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: form.name,
          phone: form.phone,
          comment: commentParts,
          items: items.map((item) => ({ product: item.id, quantity: item.quantity })),
        }),
      })

      if (res.ok) {
        clearCart()
        localStorage.removeItem(STORAGE_KEY)
        router.push('/checkout/success')
      } else {
        setServerError('Помилка при відправці. Спробуйте ще раз.')
      }
    } catch {
      setServerError('Немає зʼєднання. Перевірте інтернет.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!items.length) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="text-6xl mb-6 select-none">🛒</div>
        <h1 className="text-2xl font-black text-foreground mb-2">Кошик порожній</h1>
        <p className="text-muted-foreground mb-8 text-sm">Додайте товари, щоб оформити замовлення</p>
        <Button asChild size="lg" className="rounded-xl font-bold px-8">
          <Link href="/catalog">До магазину</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <Link
        href="/cart"
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-8 w-fit"
      >
        <ChevronLeft className="w-4 h-4" />
        Назад до кошика
      </Link>

      <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-2">
        Замовлення
      </p>
      <h1 className="text-3xl font-black text-foreground mb-10">Оформлення замовлення</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT — form sections */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Step 1: Contact */}
            <div className={sectionClass}>
              <p className={sectionTitleClass}>01 — Контактні дані</p>
              <div className="flex flex-col gap-4">
                <div>
                  <label className={labelClass} htmlFor="name">
                    Ваше ім&apos;я *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="Олена Коваленко"
                    className={`${inputClass} ${errors.name ? 'border-destructive focus:ring-destructive/25' : ''}`}
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    Телефон *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    placeholder="+380 00 000 00 00"
                    className={`${inputClass} ${errors.phone ? 'border-destructive focus:ring-destructive/25' : ''}`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-destructive mt-1">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    placeholder="email@example.com"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Delivery */}
            <div className={sectionClass}>
              <p className={sectionTitleClass}>02 — Доставка</p>

              {/* Nova Poshta branch selector */}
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

              {/* Courier — manual city + address */}
              {form.delivery === 'courier' && (
                <div className="flex flex-col gap-4 mb-5">
                  <div>
                    <label className={labelClass} htmlFor="city">Місто *</label>
                    <input
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={(e) => set('city', e.target.value)}
                      placeholder="Київ"
                      className={`${inputClass} ${errors.city ? 'border-destructive focus:ring-destructive/25' : ''}`}
                    />
                    {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="address">Адреса</label>
                    <input
                      id="address"
                      type="text"
                      value={form.address}
                      onChange={(e) => set('address', e.target.value)}
                      placeholder="вул. Хрещатик, 1"
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              <p className={labelClass}>Спосіб доставки</p>
              <div className="flex flex-col gap-2">
                {DELIVERY_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`${radioClass} ${
                      form.delivery === opt.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={opt.value}
                      checked={form.delivery === opt.value}
                      onChange={() => set('delivery', opt.value)}
                      className="accent-primary mt-0.5"
                    />
                    <span className="flex-1">
                      <span className="text-sm font-semibold text-foreground block">
                        {opt.label}
                      </span>
                      {opt.desc && (
                        <span className="text-xs text-muted-foreground">{opt.desc}</span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className={sectionClass}>
              <p className={sectionTitleClass}>03 — Оплата</p>
              <div className="flex flex-col gap-2">
                {PAYMENT_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`${radioClass} ${
                      form.payment === opt.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={opt.value}
                      checked={form.payment === opt.value}
                      onChange={() => set('payment', opt.value)}
                      className="accent-primary mt-0.5"
                    />
                    <span className="flex-1">
                      <span className="text-sm font-semibold text-foreground block">
                        {opt.label}
                      </span>
                      {opt.desc && (
                        <span className="text-xs text-muted-foreground">{opt.desc}</span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 4: Notes */}
            <div className={sectionClass}>
              <p className={sectionTitleClass}>04 — Примітки</p>
              <label className={labelClass} htmlFor="notes">
                Коментар до замовлення
              </label>
              <textarea
                id="notes"
                value={form.notes}
                onChange={(e) => set('notes', e.target.value)}
                placeholder="Будь-які уточнення чи побажання..."
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          {/* RIGHT — sticky order summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <p className={sectionTitleClass}>Ваше замовлення</p>

              {/* Items */}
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
                    <p className="text-sm font-bold text-foreground shrink-0">
                      {(item.price * item.quantity).toLocaleString('uk-UA')} ₴
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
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
                <span className="text-2xl font-black text-primary">
                  {total.toLocaleString('uk-UA')} ₴
                </span>
              </div>

              {serverError && (
                <p className="text-sm text-destructive bg-destructive/8 rounded-xl px-4 py-2 mb-4">
                  {serverError}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl font-bold"
                size="lg"
              >
                {submitting ? 'Відправляємо...' : 'Підтвердити замовлення'}
              </Button>

              <p className="text-[11px] text-muted-foreground mt-3 text-center leading-relaxed">
                Менеджер зателефонує для підтвердження замовлення
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
