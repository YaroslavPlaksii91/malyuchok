import type { Metadata } from 'next'
import Image from 'next/image'
import { Clock, Mail, MapPin, type LucideIcon } from 'lucide-react'
import { CopyPhoneButton } from '@/components/CopyPhoneButton'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { PageSheet } from '@/components/layout/PageSheet'
import { SocialLinks } from '@/components/SocialLinks'
import { Button } from '@/components/ui/button'
import shopPhoto from '@/images/shop.webp'
import { mapUrl } from '@/lib/map'
import { phoneHref } from '@/lib/phone'
import { fetchSettings } from '@/lib/site-settings'

export const metadata: Metadata = {
  title: 'Контакти',
  description: 'Телефон, адреса й графік роботи дитячого магазину «Малючок» у Збаражі.',
  alternates: { canonical: '/contact' },
}

function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="panel flex flex-col items-start gap-3.5 md:max-lg:px-6 md:max-lg:py-7">
      <h2 className="flex items-center gap-4 pb-2 lg:text-3xl">
        <Icon className="size-8 text-link" strokeWidth={1.7} aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  )
}

export default async function ContactPage() {
  const settings = await fetchSettings()
  const { phone, address, workingHours, email, legalName, taxCode } = settings ?? {}
  const hasSocials = settings?.facebook || settings?.instagram || settings?.tiktok

  return (
    <>
      <div className="surface-night">
        <div className="page-container flex flex-col gap-5.5 pt-4.5 pb-12 md:pb-15">
          <Breadcrumbs current="Контакти" />
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:gap-9 xl:gap-18">
            <div className="flex min-w-0 flex-1 flex-col items-start gap-6">
              <h1>Контакти</h1>
              {phone && (
                <div>
                  <p className="text-lg font-bold text-muted-foreground">Телефон і Viber</p>
                  <div className="flex items-center gap-4">
                    <a
                      href={phoneHref(phone)}
                      className="text-[2.125rem]/tight font-extrabold whitespace-nowrap hover:text-link lg:text-[2.75rem]/tight xl:text-[3.625rem]/tight"
                    >
                      {phone}
                    </a>
                    <CopyPhoneButton phone={phone} />
                  </div>
                </div>
              )}
              <p className="max-w-130 text-lg text-muted-foreground xl:text-xl">
                Телефонуйте, щоб запитати про товар, або приїздіть подивитися наживо.
              </p>
            </div>
            <Image
              src={shopPhoto}
              alt="Візочки, автокрісла та ляльки в магазині «Малючок»"
              preload
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 45vw, 100vw"
              className="h-75 w-full rounded-3xl object-cover shadow-stage md:w-[45%] lg:h-110 lg:rounded-4xl xl:w-150"
            />
          </div>
        </div>
      </div>
      <PageSheet>
        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {address && (
            <Card icon={MapPin} title="Адреса">
              <p className="text-lg font-extrabold xl:text-xl">{address}</p>
              <Button asChild className="mt-auto md:max-lg:w-full md:max-lg:px-2 md:max-lg:text-sm">
                <a href={mapUrl(address)} target="_blank" rel="noopener noreferrer">
                  Прокласти маршрут
                </a>
              </Button>
            </Card>
          )}
          {workingHours && (
            <Card icon={Clock} title="Графік">
              <p className="text-lg font-extrabold xl:text-xl">{workingHours}</p>
            </Card>
          )}
          {(email || hasSocials) && (
            <Card icon={Mail} title="Онлайн">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="max-w-full py-1.5 text-lg font-extrabold break-words underline underline-offset-4 hover:text-link"
                >
                  {email}
                </a>
              )}
              {hasSocials && (
                <>
                  <p className="text-lg">Новинки показуємо в соцмережах:</p>
                  <SocialLinks {...settings} />
                </>
              )}
            </Card>
          )}
        </div>
        {legalName && (
          <p className="text-muted-foreground">
            Продавець: ФОП {legalName}
            {taxCode && `, код ${taxCode}`}
          </p>
        )}
      </PageSheet>
    </>
  )
}
