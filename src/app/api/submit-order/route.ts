import { getPayload } from 'payload'
import config from '@payload-config'
import { NextResponse } from 'next/server'
import { normalizeUaPhone, PHONE_ERROR } from '@/lib/phone'
import { notifyTelegram, escapeHtml } from '@/lib/telegram'
import { isAvailable } from '@/lib/availability'
import { isTrustedOrigin } from '@/lib/origin'
import { isRateLimited } from '@/lib/rate-limit'
import { SITE_URL } from '@/lib/site'
import type { Order } from '@/payload-types'
import { MAX_QUANTITY } from '@/lib/order-limits'

type Delivery = Pick<Order, 'delivery' | 'city' | 'branch'>
type OrderItem = { product: number; quantity: number }

function parseItems(raw: unknown): OrderItem[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 50) return null

  const merged = new Map<number, number>()
  for (const entry of raw) {
    if (typeof entry !== 'object' || entry === null) return null
    const { product, quantity } = entry as Record<string, unknown>
    const id = Number(product)
    const qty = Number(quantity)
    if (!Number.isInteger(id) || id <= 0) return null
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QUANTITY) return null
    const total = (merged.get(id) ?? 0) + qty
    if (total > MAX_QUANTITY) return null
    merged.set(id, total)
  }
  return Array.from(merged, ([product, quantity]) => ({ product, quantity }))
}

function parseDelivery(body: Record<string, unknown>): Delivery | null {
  if (body.delivery === 'pickup') return { delivery: 'pickup' }
  if (body.delivery !== 'nova_poshta') return null

  const city = typeof body.city === 'string' ? body.city.trim() : ''
  const branch = typeof body.branch === 'string' ? body.branch.trim() : ''
  if (!city || !branch || city.length > 200 || branch.length > 300) return null
  return { delivery: 'nova_poshta', city, branch }
}

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ error: 'Невірні дані запиту' }, { status: 403 })
  }

  if (await isRateLimited(request, 'FORM_RATE_LIMIT')) {
    return NextResponse.json({ error: 'Забагато запитів. Спробуйте пізніше.' }, { status: 429 })
  }

  try {
    const body = (await request.json()) as Record<string, unknown>
    const { customerName, phone, items: rawItems } = body
    const comment = typeof body.comment === 'string' ? body.comment.trim().slice(0, 1000) : ''

    if (
      typeof customerName !== 'string' ||
      !customerName.trim() ||
      typeof phone !== 'string' ||
      !phone.trim()
    ) {
      return NextResponse.json({ error: "Не всі обов'язкові поля заповнені" }, { status: 400 })
    }

    if (customerName.length > 100 || phone.length > 30) {
      return NextResponse.json({ error: 'Невірні дані запиту' }, { status: 400 })
    }

    const normalizedPhone = normalizeUaPhone(phone)
    if (!normalizedPhone) {
      return NextResponse.json({ error: PHONE_ERROR }, { status: 400 })
    }

    const delivery = parseDelivery(body)
    if (!delivery) {
      return NextResponse.json({ error: 'Вкажіть місто та відділення' }, { status: 400 })
    }

    const items = parseItems(rawItems)
    if (!items) {
      return NextResponse.json({ error: 'Невірний склад замовлення' }, { status: 400 })
    }

    const payload = await getPayload({ config })

    const { docs: products } = await payload.find({
      collection: 'products',
      where: { id: { in: items.map((i) => i.product) } },
      depth: 0,
      limit: items.length,
    })

    const available = new Map(products.map((p) => [p.id, p]))
    const unavailable = items.filter((i) => {
      const product = available.get(i.product)
      if (!product || !isAvailable(product)) return true
      return typeof product.stock === 'number' && product.stock < i.quantity
    })

    if (unavailable.length > 0) {
      return NextResponse.json(
        {
          error:
            'Деяких товарів уже немає в потрібній кількості. Оновіть сторінку, щоб побачити яких.',
        },
        { status: 409 },
      )
    }

    const order = await payload.create({
      collection: 'orders',
      data: {
        customerName: customerName.trim(),
        phone: normalizedPhone,
        ...delivery,
        comment,
        items,
        status: 'new',
      },
    })

    try {
      const lines = [
        '\u{1F6D2} <b>Нове замовлення</b>',
        '',
        `\u{1F464} ${escapeHtml(customerName.trim())}`,
        `\u{1F4DE} ${normalizedPhone}`,
        '',
      ]
      for (const { title, price, quantity } of order.items ?? []) {
        const sum = (price ?? 0) * quantity
        lines.push(
          `\u2022 ${escapeHtml(title ?? '')} \u00D7 ${quantity} \u2014 ${sum.toLocaleString('uk-UA')} \u20B4`,
        )
      }
      lines.push('', `\u{1F4B0} <b>${(order.total ?? 0).toLocaleString('uk-UA')} \u20B4</b>`, '')
      if (delivery.delivery === 'pickup') lines.push('\u{1F3EA} Самовивіз')
      else
        lines.push(
          '\u{1F69A} Нова пошта',
          escapeHtml(delivery.city ?? ''),
          escapeHtml(delivery.branch ?? ''),
        )
      if (comment) lines.push('', `\u{1F4AC} ${escapeHtml(comment)}`)
      lines.push('', `${SITE_URL}/admin/collections/orders/${order.id}`)
      await notifyTelegram(lines.join('\n'))
    } catch (err) {
      console.error('[order telegram]', err)
    }

    return NextResponse.json({ success: true, id: order.id })
  } catch (err) {
    console.error('Order submission error:', err)
    return NextResponse.json({ error: 'Помилка сервера' }, { status: 500 })
  }
}
