import type { Metadata } from 'next'
import type { LucideIcon } from 'lucide-react'
import { fetchSettings } from '@/lib/site-settings'
import { ContactForm } from './ContactForm'
import { Phone, MapPin, Clock } from 'lucide-react'
import { TelegramIcon } from '@/components/icons/MessengerIcons'

export const metadata: Metadata = {
  title: 'Контакти',
  description:
    'Контакти магазину Малючок: телефон, адреса, месенджери та форма зворотного звʼязку.',
  alternates: { canonical: '/contact' },
}

type Contact = {
  icon: LucideIcon
  label: string
  value: string
  href?: string
  color: string
  actions?: {
    label: string
    href: string
    icon: React.ComponentType<{ className?: string }>
    className: string
  }[]
}

export default async function ContactPage() {
  const settings = await fetchSettings()

  const phone = settings?.phone || null
  const address = settings?.address || null
  const workingHours = settings?.workingHours || null
  const phoneDigits = phone ? phone.replace(/\D/g, '') : null

  const contacts: Contact[] = []

  if (phone && phoneDigits) {
    contacts.push({
      icon: Phone,
      label: 'Телефон (Viber)',
      value: phone,
      href: `tel:+${phoneDigits}`,
      color: 'bg-tint-green-soft text-tint-green',
      actions: [
        {
          label: 'Telegram',
          href: `https://t.me/+${phoneDigits}`,
          icon: TelegramIcon,
          className: 'bg-tint-blue-soft text-tint-blue hover:bg-tint-blue-soft/80',
        },
      ],
    })
  }

  if (address) {
    contacts.push({
      icon: MapPin,
      label: 'Адреса',
      value: address,
      color: 'bg-tint-pink-soft text-tint-pink',
    })
  }

  if (workingHours) {
    contacts.push({
      icon: Clock,
      label: 'Графік роботи',
      value: workingHours,
      color: 'bg-tint-amber-soft text-tint-amber',
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-14">
        <p className="text-[11px] font-bold text-primary-text uppercase tracking-[0.22em] mb-3">
          Контакти
        </p>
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
              {contacts.map(({ icon: Icon, label, value, href, color, actions }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all duration-200"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-semibold text-foreground hover:text-primary-text transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-foreground">{value}</p>
                    )}
                  </div>
                  {actions && (
                    <div className="flex gap-2 shrink-0">
                      {actions.map(
                        ({ label: actionLabel, href: actionHref, icon: ActionIcon, className }) => (
                          <a
                            key={actionLabel}
                            href={actionHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={actionLabel}
                            className={`inline-flex items-center gap-1.5 h-10 rounded-xl px-3 text-xs font-bold transition-colors ${className}`}
                          >
                            <ActionIcon className="w-4.5 h-4.5" />
                            <span className="hidden sm:inline">{actionLabel}</span>
                          </a>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {address && (
        <div
          className="mt-12 rounded-2xl overflow-hidden border border-border"
          style={{ height: '400px' }}
        >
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
