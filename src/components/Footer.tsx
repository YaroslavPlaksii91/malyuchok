import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.71a8.17 8.17 0 004.78 1.52V6.8a4.85 4.85 0 01-1.01-.11z" />
    </svg>
  )
}

async function fetchSettings() {
  try {
    const payload = await getPayload({ config })
    return await payload.findGlobal({ slug: 'site-settings' })
  } catch {
    return null
  }
}

export async function Footer() {
  const settings = await fetchSettings()

  const phone = settings?.phone || null
  const address = settings?.address || null
  const workingHours = settings?.workingHours || null
  const instagram = settings?.instagram || null
  const facebook = settings?.facebook || null
  const tiktok = settings?.tiktok || null

  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-white/8">
          {/* Categories */}
          <div>
            <p className="text-[11px] font-bold text-white/30 uppercase tracking-[0.18em] mb-5">
              Категорії
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { href: '/category/strollers', label: 'Коляски' },
                { href: '/category/car-seats', label: 'Автокрісла' },
                { href: '/category/bikes', label: 'Велосипеди' },
                { href: '/category/scooters', label: 'Самокати' },
                { href: '/category/electric-cars', label: 'Електромашинки' },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-white/45 hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Help */}
          <div>
            <p className="text-[11px] font-bold text-white/30 uppercase tracking-[0.18em] mb-5">
              Допомога
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { href: '/info#delivery', label: 'Доставка та оплата' },
                { href: '/info#returns', label: 'Обмін та повернення' },
                { href: '/info#faq', label: 'FAQ' },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-sm text-white/45 hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company */}
          <div>
            <p className="text-[11px] font-bold text-white/30 uppercase tracking-[0.18em] mb-5">
              Компанія
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { href: '/about', label: 'Про нас' },
                { href: '/contact', label: 'Контакти' },
                { href: '/catalog', label: 'Каталог' },
                { href: '/offer', label: 'Публічна оферта' },
                { href: '/privacy', label: 'Політика конфіденційності' },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-white/45 hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div>
            <p className="text-[11px] font-bold text-white/30 uppercase tracking-[0.18em] mb-5">
              Контакти
            </p>
            <div className="flex flex-col gap-3">
              {address && <p className="text-sm text-white/45">📍 {address}</p>}
              {phone && (
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="text-sm text-white/45 hover:text-white transition-colors duration-200"
                >
                  📞 {phone}
                </a>
              )}
              {workingHours && <p className="text-sm text-white/45">⏰ {workingHours}</p>}

              {(instagram || facebook || tiktok) && (
                <div className="flex gap-3 mt-2">
                  {instagram && (
                    <a
                      href={instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/60 hover:text-white transition-all duration-200"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                  )}
                  {tiktok && (
                    <a
                      href={tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TikTok"
                      className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/60 hover:text-white transition-all duration-200"
                    >
                      <TikTokIcon className="w-4 h-4" />
                    </a>
                  )}
                  {facebook && (
                    <a
                      href={facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/60 hover:text-white transition-all duration-200"
                    >
                      <FacebookIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/25">© {new Date().getFullYear()} Всі права захищені.</p>
      </div>
    </footer>
  )
}
