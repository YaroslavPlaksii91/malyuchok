import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import nodemailer from 'nodemailer'

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export async function POST(req: Request) {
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

  const safeEmail = typeof email === 'string' ? email : undefined

  const payload = await getPayload({ config })

  // Save to DB
  await payload.create({
    collection: 'messages',
    data: { name, phone, email: safeEmail, message, status: 'new' },
  })

  // Send email notification
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.NOTIFY_EMAIL) {
    try {
      const transporter = createTransport()
      await transporter.sendMail({
        from: `"Малючок" <${process.env.SMTP_USER}>`,
        to: process.env.NOTIFY_EMAIL,
        subject: `Нове повідомлення від ${name.slice(0, 80)}`,
        html: `
          <div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
            <h2 style="margin:0 0 16px;font-size:20px;color:#111">📩 Нове повідомлення з сайту</h2>
            <table style="width:100%;border-collapse:collapse;font-size:14px">
              <tr><td style="padding:8px 0;color:#6b7280;width:100px">Ім'я</td><td style="padding:8px 0;font-weight:600;color:#111">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7280">Телефон</td><td style="padding:8px 0;font-weight:600;color:#111"><a href="tel:${phone}" style="color:#16a34a">${phone}</a></td></tr>
              ${email ? `<tr><td style="padding:8px 0;color:#6b7280">Email</td><td style="padding:8px 0;font-weight:600;color:#111">${email}</td></tr>` : ''}
            </table>
            <div style="margin-top:16px;padding:14px;background:#f9fafb;border-radius:8px;font-size:14px;color:#374151;line-height:1.6">${message.replace(/\n/g, '<br/>')}</div>
            <p style="margin-top:20px;font-size:12px;color:#9ca3af">Малючок · malyuchok.com.ua</p>
          </div>
        `,
      })
    } catch (err) {
      console.error('[contact email]', err)
    }
  }

  return NextResponse.json({ ok: true })
}
