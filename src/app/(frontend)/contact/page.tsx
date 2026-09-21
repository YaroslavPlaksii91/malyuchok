import type { Metadata } from 'next'
import type { LucideIcon } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ContactForm } from './ContactForm'
import { Phone, MapPin, Send, Smartphone, Clock } from 'lucide-react'

export const metadata: Metadata = { title: 'Контакти' }

type Contact = {
  icon: LucideIcon
  label: string
  value: string
  href?: string
  color: string
}

async function fetchSettings() {
  try {
    const payload = await getPayload({ config })
    return await payload.findGlobal({ slug: 'site-settings' })
  } catch {
    return null
  }
}

export default async function ContactPage() {
  const settings = await fetchSettings()

  const phone = settings?.phone || null
  const address = settings?.address || null
  const workingHours = settings?.workingHours || null
  const phoneDigits = phone ? phone.replace(/\D/g, '') : null

  const contacts: Contact[] = []

  if (phone && phoneDigits) {
    contacts.push(
      {
        icon: Phone,
        label: 'Телефон',
        value: phone,
        href: `tel:+${phoneDigits}`,
        color: 'bg-[#D7F3E3] text-[#3F9F6E]',
      },
      {
        icon: Send,
        label: 'Telegram',
        value: phone,
        href: `https://t.me/+${phoneDigits}`,
        color: 'bg-[#DCEAFB] text-[#3B82C4]',
      },
      {
        icon: Smartphone,
        label: 'Viber',
        value: phone,
        href: `viber://chat?number=%2B${phoneDigits}`,
        color: 'bg-[#EDE4F7] text-[#8B5CF6]',
      },
    )
  }

  if (address) {
    contacts.push({
      icon: MapPin,
      label: 'Адреса',
      value: address,
      color: 'bg-[#F5DCEC] text-[#D9539B]',
    })
  }

  if (workingHours) {
    contacts.push({
      icon: Clock,
      label: 'Графік роботи',
      value: workingHours,
      color: 'bg-[#FDE8C8] text-[#C98A2E]',
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-14">
        <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-3">Контакти</p>
        <h1 className="text-4xl font-black text-foreground">Зв&apos;яжіться з нами</h1>
        <p className="mt-3 text-muted-foreground max-w-md">
          Раді допомогти підібрати ідеальний товар для вашої дитини
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="bg-card border border-border rounded-3xl p-8 h-full">
            <h2 className="text-xl font-black text-foreground mb-6">Написати нам</h2>
            <ContactForm />
          </div>
        </div>

        {contacts.length > 0 && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-3">
              {contacts.map(({ icon: Icon, label, value, href, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all duration-200"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-foreground">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {address && (
        <div className="mt-12 rounded-2xl overflow-hidden border border-border" style={{ height: '400px' }}>
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            allowFullScreen
            title="Розташування магазину Малючок"
          />
        </div>
      )}
    </div>
  )
}
