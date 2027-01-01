import { fetchCategories } from '@/lib/categories'
import { phoneHref } from '@/lib/phone'
import { fetchSettings } from '@/lib/site-settings'
import { CartLink } from './CartLink'
import { Garland } from './Garland'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { NavLink } from './NavLink'

export async function Header() {
  const [settings, categories] = await Promise.all([fetchSettings(), fetchCategories()])
  const phone = settings?.phone

  return (
    <header className="surface-night group-has-[.home-hero]/page:absolute group-has-[.home-hero]/page:inset-x-0 group-has-[.home-hero]/page:top-0 group-has-[.home-hero]/page:z-10 group-has-[.home-hero]/page:bg-transparent">
      <div className="page-container flex items-center justify-between gap-4 pt-6 pb-3.5 lg:gap-8">
        <Logo />
        <nav
          aria-label="Головне меню"
          className="hidden gap-5 font-bold whitespace-nowrap lg:flex xl:gap-7.5"
        >
          <NavLink href="/catalog">Каталог</NavLink>
          <NavLink href="/info">Доставка й оплата</NavLink>
          <NavLink href="/contact">Контакти</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          {phone && (
            <a
              href={phoneHref(phone)}
              className="hidden px-3 py-3.5 text-lg font-extrabold whitespace-nowrap hover:text-link lg:block"
            >
              {phone}
            </a>
          )}
          <CartLink />
          <MobileMenu categories={categories} phone={phone} />
        </div>
      </div>
      <div className="group-has-[.home-hero]/page:hidden">
        <Garland />
      </div>
    </header>
  )
}
