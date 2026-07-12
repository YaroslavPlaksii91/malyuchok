'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'

const inputClass =
  'w-full rounded-xl border border-border bg-white px-4 py-3 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200'

const labelClass = 'block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2'

export function ContactForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, message }),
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
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle2 className="w-14 h-14 text-primary mb-4" />
        <h3 className="text-xl font-black text-foreground mb-2">Повідомлення надіслано!</h3>
        <p className="text-muted-foreground text-sm">Ми зв&apos;яжемося з вами найближчим часом.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Ваше ім&apos;я *</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Олена Коваленко" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Телефон *</label>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder="+380 00 000 00 00" className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com" className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>Повідомлення *</label>
        <textarea required value={message} onChange={(e) => setMessage(e.target.value)}
          placeholder="Ваше запитання або коментар..." rows={5}
          className={`${inputClass} resize-none`} />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" disabled={submitting} size="lg" className="rounded-xl font-bold">
        {submitting ? 'Надсилаємо...' : 'Надіслати повідомлення'}
      </Button>
    </form>
  )
}
