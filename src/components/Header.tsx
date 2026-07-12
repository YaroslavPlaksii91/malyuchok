'use client'

import Link from 'next/link'
import { ShoppingBag, Menu, X, Search, Heart } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { useWishlist } from '@/store/wishlistStore'
import { Logo } from './Logo'
import { useState, useRef, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/', label: 'Головна' },
  { href: '/catalog', label: 'Каталог' },
  { href: '/about', label: 'Про нас' },
  { href: '/contact', label: 'Контакти' },
]

export function Header() {
  const totalItems = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0))
  const wishlistCount = useWishlist((s) => s.items.length)
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()
  const pathname = usePathname()
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { setSearchOpen(false); setQuery('') }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery('')
    }
  }

  const iconChip =
    'flex w-[38px] h-[38px] items-center justify-center rounded-xl bg-peach text-foreground hover:bg-peach-deep transition-colors duration-200'

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-[60px] md:h-[76px] flex items-center justify-between gap-6">

        {/* Logo */}
        <Link href="/" className="shrink-0" aria-label="Малючок — на головну">
          <Logo />
        </Link>

        {/* Right side: nav + divider + icons */}
        <div className="flex items-center gap-3 md:gap-9">

          {/* Nav or search */}
          {searchOpen ? (
            <form onSubmit={handleSearch} className="hidden md:flex">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Шукати товари…"
                  className="w-64 bg-white border border-input rounded-xl pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all duration-200"
                />
              </div>
            </form>
          ) : (
            <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-muted-foreground">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors duration-200 whitespace-nowrap hover:text-foreground ${
                      active ? 'text-foreground' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          )}

          {/* Divider */}
          <span className="hidden md:block w-px h-5 bg-input" />

          {/* Icons */}
          <div className="flex items-center gap-1.5">
            {/* Search toggle */}
            <button
              onClick={() => { setSearchOpen((v) => !v); setQuery('') }}
              aria-label={searchOpen ? 'Закрити пошук' : 'Відкрити пошук'}
              className="hidden md:flex w-[38px] h-[38px] items-center justify-center rounded-xl bg-peach text-foreground hover:bg-peach-deep transition-colors duration-200"
            >
              {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
            </button>

            {/* Cart */}
            <Link href="/cart" className={`relative ${iconChip}`} aria-label="Кошик">
              <ShoppingBag className="w-[18px] h-[18px]" />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link href="/wishlist" className={`relative ${iconChip}`} aria-label="Обране">
              <Heart className="w-[18px] h-[18px]" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF3D7A] text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden flex w-[38px] h-[38px] items-center justify-center rounded-xl bg-peach text-foreground hover:bg-peach-deep transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Меню"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <form onSubmit={handleSearch} className="relative mb-3">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Пошук…"
                className="w-full bg-white border border-input rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all duration-200"
              />
            </form>
            <nav className="flex flex-col gap-0.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-sm font-bold text-foreground/70 hover:text-foreground border-b border-border last:border-0 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-bold text-foreground/70 hover:text-foreground transition-colors duration-200 flex items-center gap-2"
              >
                <Heart className="w-4 h-4" />
                Обране {mounted && wishlistCount > 0 && `(${wishlistCount})`}
              </Link>
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-bold text-foreground/70 hover:text-foreground transition-colors duration-200 flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Кошик {mounted && totalItems > 0 && `(${totalItems})`}
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
