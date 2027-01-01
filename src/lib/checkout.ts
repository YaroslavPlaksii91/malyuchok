import { normalizeUaPhone, PHONE_ERROR, phoneDigits } from '@/lib/phone'
import type { Order } from '@/payload-types'
import type { CartItem } from '@/store/cartStore'

export interface Place {
  /* Missing when the buyer typed the name by hand */
  ref?: string
  label: string
}

export interface CheckoutForm {
  name: string
  phone: string
  delivery: Order['delivery']
  city?: Place
  branch?: Place
  comment: string
}

export type CheckoutErrors = Partial<Record<'name' | 'phone' | 'city' | 'branch', string>>

export interface PlacedOrder extends Omit<CheckoutForm, 'comment'> {
  id: number
  items: CartItem[]
}

const DRAFT_KEY = 'malyuchok-checkout'
const ORDER_KEY = 'malyuchok-order'

const EMPTY_FORM: CheckoutForm = { name: '', phone: '', delivery: 'nova_poshta', comment: '' }

export function validateCheckout(form: CheckoutForm): CheckoutErrors {
  const errors: CheckoutErrors = {}
  const byPost = form.delivery === 'nova_poshta'
  const name = form.name.trim()
  const digits = phoneDigits(form.phone).length

  if (name.length < 2) errors.name = 'Напишіть, хто отримує'
  else if (byPost && !name.includes(' '))
    errors.name = 'Додайте прізвище, без нього посилку не видадуть'

  if (!digits) errors.phone = 'Напишіть номер, ми на нього зателефонуємо'
  else if (digits < 9) errors.phone = `Бракує цифр: ${9 - digits}`
  else if (!normalizeUaPhone(form.phone)) errors.phone = PHONE_ERROR

  if (byPost && !form.city) errors.city = 'Виберіть місто або село'
  if (byPost && !form.branch) errors.branch = 'Виберіть відділення або поштомат'

  return errors
}

export function getTotal(items: CartItem[]): number {
  return items
    .filter(({ unavailable }) => !unavailable)
    .reduce((sum, { price, quantity }) => sum + price * quantity, 0)
}

/* Storage can be full or turned off, the order must go through without it */
function read<T>(storage: () => Storage, key: string): T | null {
  try {
    return JSON.parse(storage().getItem(key) ?? 'null')
  } catch {
    return null
  }
}

function write(storage: () => Storage, key: string, value: unknown) {
  try {
    storage().setItem(key, JSON.stringify(value))
  } catch {}
}

export const loadDraft = (): CheckoutForm => ({
  ...EMPTY_FORM,
  ...read<Partial<CheckoutForm>>(() => localStorage, DRAFT_KEY),
})
export const saveDraft = (form: CheckoutForm | null) => write(() => localStorage, DRAFT_KEY, form)

export const loadPlacedOrder = () => read<PlacedOrder>(() => sessionStorage, ORDER_KEY)
export const savePlacedOrder = (order: PlacedOrder) => write(() => sessionStorage, ORDER_KEY, order)
