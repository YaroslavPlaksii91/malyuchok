import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { normalizeUaPhone, PHONE_ERROR } from '@/lib/phone'
import { notifyTelegram, escapeHtml } from '@/lib/telegram'
import { isTrustedOrigin } from '@/lib/origin'

export async function POST(req: Request) {
  if (!isTrustedOrigin(req)) {
    return NextResponse.json({ error: 'Невірний формат запиту' }, { status: 403 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Невірний формат запиту' }, { status: 400 })
  }

  const { name, phone, email, message } = body as Record<string, unknown>

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof phone !== 'string' || !phone.trim() ||
    typeof message !== 'string' || !message.trim()
  ) {
    return NextResponse.json({ error: "Заповніть обов'язкові поля" }, { status: 400 })
  }

  if (name.length > 100 || phone.length > 30 || message.length > 2000 ||
      (email && typeof email === 'string' && email.length > 200)) {
    return NextResponse.json({ error: 'Перевищено допустиму довжину полів' }, { status: 400 })
  }

  const normalizedPhone = normalizeUaPhone(phone)
  if (!normalizedPhone) {
    return NextResponse.json({ error: PHONE_ERROR }, { status: 400 })
  }

  const safeEmail = typeof email === 'string' && email.trim() ? email.trim() : undefined

  const payload = await getPayload({ config })

  await payload.create({
    collection: 'messages',
    data: { name, phone: normalizedPhone, email: safeEmail, message, status: 'new' },
  })

  try {
    const lines = [
      '📩 <b>Нове повідомлення з сайту</b>',
      '',
      `👤 ${escapeHtml(name)}`,
      `📞 ${normalizedPhone}`,
      safeEmail ? `✉️ ${escapeHtml(safeEmail)}` : null,
      '',
      escapeHtml(message),
    ].filter((line): line is string => line !== null)
    await notifyTelegram(lines.join('\n'))
  } catch (err) {
    console.error('[contact telegram]', err)
  }

  return NextResponse.json({ ok: true })
}
