import { getPayload } from 'payload'
import config from '@payload-config'
import { NextResponse } from 'next/server'
import { normalizeUaPhone, PHONE_ERROR } from '@/lib/phone'

const MAX_QUANTITY = 20

type OrderItem = { product: number; quantity: number }

function parseItems(raw: unknown): OrderItem[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 50) return null

  const items: OrderItem[] = []
  for (const entry of raw) {
    if (typeof entry !== 'object' || entry === null) return null
    const { product, quantity } = entry as Record<string, unknown>
    const id = Number(product)
    const qty = Number(quantity)
    if (!Number.isInteger(id) || id <= 0) return null
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QUANTITY) return null
    items.push({ product: id, quantity: qty })
  }
  return items
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { customerName, phone, comment, items: rawItems } = body as Record<string, unknown>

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
      return !product || product.inStock === false
    })

    if (unavailable.length > 0) {
      return NextResponse.json(
        { error: 'Деяких товарів немає в наявності. Оновіть кошик.' },
        { status: 409 },
      )
    }

    const order = await payload.create({
      collection: 'orders',
      data: {
        customerName: customerName.trim(),
        phone: normalizedPhone,
        comment: typeof comment === 'string' ? comment.slice(0, 2000) : '',
        items,
        status: 'new',
      },
    })

    return NextResponse.json({ success: true, id: order.id })
  } catch (err) {
    console.error('Order submission error:', err)
    return NextResponse.json({ error: 'Помилка сервера' }, { status: 500 })
  }
}
