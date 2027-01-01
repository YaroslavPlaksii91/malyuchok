import Link from 'next/link'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/icons/SocialIcons'
import { cachedFind } from '@/lib/payload-cache'
import { phoneHref } from '@/lib/phone'
import { SITE_NAME } from '@/lib/site'
import { fetchSettings } from '@/lib/site-settings'
import { Logo } from './Logo'
import { BUYER_LINKS } from './links'

interface FooterNavProps {
  title: string
  links: { href: string; label: string }[]
  className?: string
}

function FooterNav({ title, links, className = 'flex' }: FooterNavProps) {
  return (
    <nav aria-label={title} className={`${className} flex-col gap-0.5`}>
      <p className="heading-3 pb-2 text-link">{title}</p>
      {links.map(({ href, label }) => (
        <Link key={href} href={href} className="py-2 hover:text-link">
          {label}
        </Link>
      ))}
    </nav>
  )
}

export async function Footer() {
  const [settings, { docs: categories }] = await Promise.all([
    fetchSettings(),
    cachedFind({ collection: 'categories', sort: '_order', limit: 6, depth: 0 }),
  ])
  const socials = [
    { label: 'Facebook', href: settings?.facebook, icon: <FacebookIcon /> },
    { label: 'Instagram', href: settings?.instagram, icon: <InstagramIcon /> },
    { label: 'TikTok', href: settings?.tiktok, icon: <TikTokIcon /> },
  ].filter(({ href }) => href)

  return (
    <footer className="surface-night rounded-t-4xl bg-night-deep font-bold">
      <div className="page-container flex flex-col gap-11 pt-14 pb-7">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start gap-4.5">
            <Logo />
            <p className="max-w-68 font-semibold text-muted-foreground">
              Дитячі товари, нові й вживані. Доставка Новою поштою по всій Україні.
            </p>
            {socials.length > 0 && (
              <div className="flex gap-2.5">
                {socials.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-12 w-13 items-center justify-center rounded-full bg-night-raised text-primary hover:bg-night-control"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          <FooterNav
            title="Каталог"
            links={categories.map(({ name, slug }) => ({ href: `/category/${slug}`, label: name }))}
            className="hidden md:flex"
          />
          <FooterNav
            title="Покупцям"
            links={[...BUYER_LINKS, { href: '/cart', label: 'Ваш кошик' }]}
          />

          <div className="flex flex-col items-start gap-3.5">
            <p className="heading-3 text-link">Магазин</p>
            {settings?.phone && (
              <a
                href={phoneHref(settings.phone)}
                className="text-2xl font-extrabold whitespace-nowrap hover:text-link"
              >
                {settings.phone}
              </a>
            )}
            <p className="font-semibold text-muted-foreground">
              Телефон і Viber
              <br />
              {settings?.workingHours}
            </p>
            {settings?.address && (
              <>
                <p>{settings.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 text-link underline underline-offset-4 hover:text-foreground"
                >
                  Прокласти маршрут
                </a>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t pt-5.5 text-sm font-semibold text-muted-foreground">
          <p>
            © {SITE_NAME}.{settings?.legalName && ` ФОП ${settings.legalName}`}
          </p>
          <Link href="/privacy" className="py-1 underline underline-offset-4 hover:text-link">
            Політика конфіденційності
          </Link>
        </div>
      </div>
    </footer>
  )
}
