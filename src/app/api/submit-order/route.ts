import { getPayload } from 'payload'
import config from '@payload-config'
import { normalizeUaPhone, PHONE_ERROR } from '@/lib/phone'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { customerName, phone, comment, items } = body as Record<string, unknown>

    if (
      typeof customerName !== 'string' ||
      !customerName.trim() ||
      typeof phone !== 'string' ||
      !phone.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json({ error: "Не всі обов'язкові поля заповнені" }, { status: 400 })
    }

    if (customerName.length > 100 || phone.length > 30 || items.length > 50) {
      return NextResponse.json({ error: 'Невірні дані запиту' }, { status: 400 })
    }

    const normalizedPhone = normalizeUaPhone(phone)
    if (!normalizedPhone) {
      return NextResponse.json({ error: PHONE_ERROR }, { status: 400 })
    }

    const payload = await getPayload({ config })

    const order = await payload.create({
      collection: 'orders',
      data: {
        customerName,
        phone: normalizedPhone,
        comment: typeof comment === 'string' ? comment : '',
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
