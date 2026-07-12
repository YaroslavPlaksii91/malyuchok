import type { Metadata } from 'next'
import { ContactForm } from './ContactForm'
import { Phone, MapPin, Send, MessageCircle, Smartphone, Clock } from 'lucide-react'

export const metadata: Metadata = { title: 'Контакти' }

const contacts = [
  {
    icon: Phone,
    label: 'Телефон',
    value: '+38 (000) 000-00-00',
    href: 'tel:+380000000000',
    color: 'bg-[#D7F3E3] text-[#3F9F6E]',
  },
  {
    icon: Send,
    label: 'Telegram',
    value: '@malyuchok',
    href: 'https://t.me/malyuchok',
    color: 'bg-[#DCEAFB] text-[#3B82C4]',
  },
  {
    icon: Smartphone,
    label: 'Viber',
    value: '+38 (000) 000-00-00',
    href: 'viber://chat?number=%2B380000000000',
    color: 'bg-[#EDE4F7] text-[#8B5CF6]',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+38 (000) 000-00-00',
    href: 'https://wa.me/380000000000',
    color: 'bg-[#D7F3E3] text-[#3F9F6E]',
  },
  {
    icon: MapPin,
    label: 'Адреса',
    value: 'Збараж, вул. Січових Стрільців 1а',
    href: undefined,
    color: 'bg-[#F5DCEC] text-[#D9539B]',
  },
  {
    icon: Clock,
    label: 'Графік роботи',
    value: 'Пн–Сб: 9:00 – 18:00',
    href: undefined,
    color: 'bg-[#FDE8C8] text-[#C98A2E]',
  },
]

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-14">
        <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-3">Контакти</p>
        <h1 className="text-4xl font-black text-foreground">Зв&apos;яжіться з нами</h1>
        <p className="mt-3 text-muted-foreground max-w-md">
          Раді допомогти підібрати ідеальний товар для вашої дитини
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT — form */}
        <div>
          <div className="bg-card border border-border rounded-3xl p-8 h-full">
            <h2 className="text-xl font-black text-foreground mb-6">Написати нам</h2>
            <ContactForm />
          </div>
        </div>

        {/* RIGHT — contacts + map */}
        <div className="flex flex-col gap-4">
          {/* Contact grid */}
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
      </div>

      {/* Map — full width */}
      <div className="mt-12 rounded-2xl overflow-hidden border border-border" style={{ height: '400px' }}>
        <iframe
          src="https://maps.google.com/maps?q=Збараж,+вул.+Січових+Стрільців+1а&z=16&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, display: 'block' }}
          loading="lazy"
          allowFullScreen
          title="Розташування магазину Малючок"
        />
      </div>
    </div>
  )
}
