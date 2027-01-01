'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { CheckCircle2 } from 'lucide-react'
import { normalizeUaPhone, PHONE_ERROR } from '@/lib/phone'
import { PhoneInput } from '@/components/PhoneInput'

const labelClass = 'text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2'

export function ContactForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [phoneError, setPhoneError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const normalizedPhone = normalizeUaPhone(phone)
    if (!normalizedPhone) {
      setPhoneError(PHONE_ERROR)
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone: normalizedPhone, email, message }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Помилка')
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Помилка. Спробуйте ще раз.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div role="status" className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle2 className="w-14 h-14 text-link mb-4" />
        <p className="text-xl font-black text-foreground mb-2">Повідомлення надіслано!</p>
        <p className="text-muted-foreground text-sm">Ми зв&apos;яжемося з вами найближчим часом.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="contact-name" className={labelClass}>
            Ваше ім&apos;я *
          </Label>
          <Input
            id="contact-name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Олена Коваленко"
          />
        </div>
        <div>
          <Label htmlFor="contact-phone" className={labelClass}>
            Телефон *
          </Label>
          <PhoneInput
            id="contact-phone"
            value={phone}
            onChange={(v) => {
              setPhone(v)
              if (phoneError) setPhoneError('')
            }}
            onBlur={() => {
              if (phone.trim() && !normalizeUaPhone(phone)) setPhoneError(PHONE_ERROR)
            }}
            aria-invalid={phoneError ? true : undefined}
            aria-describedby={phoneError ? 'contact-phone-error' : undefined}
          />
          {phoneError && (
            <p id="contact-phone-error" role="alert" className="text-xs text-destructive mt-1">
              {phoneError}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-email" className={labelClass}>
          Email
        </Label>
        <Input
          id="contact-email"
          type="email"
          autoComplete="email"
          maxLength={200}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com"
        />
      </div>

      <div>
        <Label htmlFor="contact-message" className={labelClass}>
          Повідомлення *
        </Label>
        <Textarea
          id="contact-message"
          required
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ваше запитання або коментар..."
          rows={5}
          className="min-h-40 resize-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" disabled={submitting} size="lg" className="rounded-xl font-bold">
        {submitting ? 'Надсилаємо...' : 'Надіслати повідомлення'}
      </Button>

      <p className="text-xs text-muted-foreground">
        Як ми обробляємо ваші дані, описано в{' '}
        <Link href="/privacy" className="underline hover:text-foreground">
          Політиці конфіденційності
        </Link>
        .
      </p>
    </form>
  )
}
