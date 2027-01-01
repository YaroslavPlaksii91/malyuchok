'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { MapPin, Plus, Truck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PhoneInput } from '@/components/PhoneInput'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioCard, RadioGroup } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { useCartSync } from '@/hooks/useCartSync'
import { useHydrated } from '@/hooks/useHydrated'
import bear from '@/images/bear.webp'
import {
  getTotal,
  loadDraft,
  saveDraft,
  savePlacedOrder,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutForm,
} from '@/lib/checkout'
import { normalizeUaPhone } from '@/lib/phone'
import { formatPrice } from '@/lib/price'
import { useCart } from '@/store/cartStore'
import { CartItems } from './CartItems'
import { PickupInfo, type Shop } from './PickupInfo'
import { PlaceSelect } from './PlaceSelect'

const SEARCH_URL = '/api/nova-poshta?'

const FIELD_NAMES: Record<keyof CheckoutErrors, string> = {
  name: 'ім’я',
  phone: 'телефон',
  city: 'місто',
  branch: 'відділення',
}

export function Checkout({ shop }: { shop: Shop }) {
  // The cart lives in the browser, so there is nothing to show before the page comes alive
  if (!useHydrated()) return <div className="min-h-[60vh]" />
  return <CheckoutForm shop={shop} />
}

function EmptyCart() {
  return (
    <div className="panel flex flex-col items-center gap-5 py-14 text-center">
      <Image src={bear} alt="" className="size-65 rounded-full" />
      <h2>У кошику поки порожньо</h2>
      <p className="text-lg">Загляньте в каталог, там є на що подивитися.</p>
      <Button asChild>
        <Link href="/catalog">До каталогу</Link>
      </Button>
    </div>
  )
}

function CheckoutForm({ shop }: { shop: Shop }) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const items = useCart((state) => state.items)
  const clearCart = useCart((state) => state.clearCart)
  const [form, setForm] = useState(loadDraft)
  const [hasComment, setHasComment] = useState(Boolean(form.comment))
  const [showErrors, setShowErrors] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [serverError, setServerError] = useState('')
  useCartSync()

  useEffect(() => {
    if (status !== 'sent') saveDraft(form)
  }, [form, status])

  if (!items.length && status !== 'sent') return <EmptyCart />

  const byPost = form.delivery === 'nova_poshta'
  const hasUnavailable = items.some(({ unavailable }) => unavailable)
  const errors = showErrors ? validateCheckout(form) : {}
  const wrongFields = Object.keys(errors) as (keyof CheckoutErrors)[]

  const change = (changes: Partial<CheckoutForm>) => setForm({ ...form, ...changes })

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (status !== 'idle' || hasUnavailable) return
    setServerError('')

    if (Object.keys(validateCheckout(form)).length) {
      setShowErrors(true)
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      )
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: form.name,
          phone: normalizeUaPhone(form.phone),
          delivery: form.delivery,
          city: form.city?.label,
          branch: form.branch?.label,
          comment: form.comment,
          items: items.map(({ id, quantity }) => ({ product: id, quantity })),
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setServerError(data?.error ?? 'Не вдалося надіслати замовлення. Спробуйте ще раз.')
        setStatus('idle')
        return
      }

      const { name, phone, delivery, city, branch } = form
      savePlacedOrder({ id: data.id, name, phone, delivery, city, branch, items })
      setStatus('sent')
      saveDraft(null)
      router.push('/cart/thanks')
      clearCart()
    } catch {
      setServerError('Немає зв’язку. Перевірте інтернет і спробуйте ще раз.')
      setStatus('idle')
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_20rem] md:grid-rows-[auto_1fr] md:gap-y-0 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-x-8 xl:grid-cols-[minmax(0,1fr)_27.5rem]"
    >
      <section className="surface-night rounded-2xl bg-night-raised px-4.5 pt-6 pb-2 md:col-start-2 md:rounded-t-3xl md:rounded-b-none lg:px-8 lg:pt-7.5">
        <CartItems items={items} />
      </section>

      <div className="panel flex flex-col gap-9 md:col-start-1 md:row-span-2 md:row-start-1 md:max-lg:px-6">
        <section className="flex flex-col gap-5">
          <h2>Хто отримує</h2>
          <div className="grid gap-4.5 xl:grid-cols-2">
            <Field id="name" label="Ім’я та прізвище" error={errors.name}>
              {(control) => (
                <Input
                  {...control}
                  autoComplete="name"
                  maxLength={100}
                  placeholder="Олена Коваль"
                  value={form.name}
                  onChange={(event) => change({ name: event.target.value })}
                />
              )}
            </Field>
            <Field id="phone" label="Телефон" error={errors.phone}>
              {(control) => (
                <PhoneInput
                  {...control}
                  value={form.phone}
                  onChange={(phone) => change({ phone })}
                />
              )}
            </Field>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2>Як отримати</h2>
          <RadioGroup
            aria-label="Як отримати"
            value={form.delivery}
            onValueChange={(delivery) => change({ delivery: delivery as CheckoutForm['delivery'] })}
            className="xl:grid-cols-2 xl:gap-4.5"
          >
            <RadioCard
              value="nova_poshta"
              title="Нова пошта"
              description="1–3 робочі дні, за тарифами пошти"
              icon={<Truck strokeWidth={1.8} />}
            />
            <RadioCard
              value="pickup"
              title="Забрати в магазині"
              description="Безкоштовно, після нашого дзвінка"
              icon={<MapPin strokeWidth={1.8} />}
            />
          </RadioGroup>

          {byPost ? (
            <div className="grid items-start gap-4.5 xl:grid-cols-2">
              <Field id="city" label="Місто або село" error={errors.city}>
                {(control) => (
                  <PlaceSelect
                    {...control}
                    placeholder="Виберіть зі списку"
                    searchPlaceholder="Почніть вводити назву"
                    searchUrl={SEARCH_URL}
                    minLength={2}
                    value={form.city}
                    onChange={(city) => change({ city, branch: undefined })}
                  />
                )}
              </Field>
              <Field
                id="branch"
                label="Відділення або поштомат"
                hint="Не знаєте номера? Напишіть вулицю."
                error={errors.branch}
              >
                {(control) => (
                  <PlaceSelect
                    {...control}
                    placeholder={form.city ? 'Виберіть зі списку' : 'Спершу виберіть місто'}
                    searchPlaceholder="Номер чи вулиця"
                    searchUrl={
                      form.city?.ref
                        ? `${SEARCH_URL}city=${encodeURIComponent(form.city.ref)}`
                        : null
                    }
                    disabled={!form.city}
                    value={form.branch}
                    onChange={(branch) => change({ branch })}
                  />
                )}
              </Field>
            </div>
          ) : (
            <PickupInfo {...shop} />
          )}
        </section>

        {hasComment ? (
          <Field id="comment" label="Коментар до замовлення">
            {(control) => (
              <Textarea
                {...control}
                maxLength={1000}
                placeholder="Наприклад, коли вам зручно відповісти на дзвінок"
                value={form.comment}
                onChange={(event) => change({ comment: event.target.value })}
              />
            )}
          </Field>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setHasComment(true)}
            className="-my-3 self-start px-0"
          >
            <Plus className="text-link" />
            Додати коментар
          </Button>
        )}
      </div>

      <section className="surface-night flex flex-col gap-5 rounded-2xl bg-night-raised px-4.5 pt-4.5 pb-6 md:col-start-2 md:rounded-t-none md:rounded-b-3xl lg:px-8 lg:pb-8">
        <dl className="flex flex-col gap-2.5 md:border-t md:border-night-control-hover md:pt-4.5">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Доставка</dt>
            <dd className="text-right font-extrabold">
              {byPost ? 'за тарифами Нової пошти' : 'самовивіз, безкоштовно'}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Оплата</dt>
            <dd className="text-right font-extrabold">при отриманні</dd>
          </div>
        </dl>
        <p className="flex items-baseline justify-between gap-3 text-xl font-extrabold">
          Разом
          <span className="text-4xl/none whitespace-nowrap">{formatPrice(getTotal(items))}</span>
        </p>
        <Button size="lg" disabled={status !== 'idle' || hasUnavailable}>
          {status === 'idle' ? 'Замовити' : 'Надсилаємо…'}
        </Button>
        {(wrongFields.length > 0 || hasUnavailable || serverError) && (
          <p role="alert" className="font-extrabold text-night-destructive">
            {serverError ||
              (hasUnavailable
                ? 'Приберіть з кошика товари, яких немає в наявності.'
                : `Перевірте поля: ${wrongFields.map((field) => FIELD_NAMES[field]).join(', ')}.`)}
          </p>
        )}
        <p>
          Зателефонуємо, щоб підтвердити замовлення, і лише тоді{' '}
          {byPost ? 'відправимо' : 'чекатимемо вас у магазині'}.
        </p>
        <p className="text-sm text-muted-foreground">
          Замовляючи, ви погоджуєтесь з{' '}
          <Link href="/privacy" className="text-foreground underline underline-offset-4">
            обробкою даних
          </Link>
          .
        </p>
      </section>
    </form>
  )
}
