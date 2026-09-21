'use client'

import Link from 'next/link'
import { ShoppingBag, Menu, X, Search, Heart } from 'lucide-react'
import { useCart } from '@/store/cartStore'
import { useWishlist } from '@/store/wishlistStore'
import { Logo } from './Logo'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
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
              <InputGroup className="w-64 h-[38px]">
                <InputGroupAddon className="pl-3">
                  <Search className="text-muted-foreground" />
                </InputGroupAddon>
                <InputGroupInput
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Шукати товари…"
                  className="pl-1"
                />
              </InputGroup>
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
            <Button
              variant="ghost"
              size="icon"
              onClick={() => { setSearchOpen((v) => !v); setQuery('') }}
              aria-label={searchOpen ? 'Закрити пошук' : 'Відкрити пошук'}
              className={`hidden md:flex ${iconChip}`}
            >
              {searchOpen ? <X className="size-[18px]" /> : <Search className="size-[18px]" />}
            </Button>

            {/* Cart */}
            <Link href="/cart" className={`relative ${iconChip}`} aria-label="Кошик">
              <ShoppingBag className="w-[18px] h-[18px]" />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[11px] font-black rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center leading-none">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link href="/wishlist" className={`relative ${iconChip}`} aria-label="Обране">
              <Heart className="w-[18px] h-[18px]" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF3D7A] text-white text-[11px] font-black rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center leading-none">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden ${iconChip}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Меню"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <form onSubmit={handleSearch} className="mb-3">
              <InputGroup>
                <InputGroupAddon>
                  <Search className="text-muted-foreground" />
                </InputGroupAddon>
                <InputGroupInput
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Пошук…"
                  className="pl-1"
                />
              </InputGroup>
            </form>
            <nav className="flex flex-col gap-0.5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-sm font-bold text-ink-soft hover:text-foreground border-b border-border last:border-0 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-bold text-ink-soft hover:text-foreground transition-colors duration-200 flex items-center gap-2"
              >
                <Heart className="w-4 h-4" />
                Обране {mounted && wishlistCount > 0 && `(${wishlistCount})`}
              </Link>
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-bold text-ink-soft hover:text-foreground transition-colors duration-200 flex items-center gap-2"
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
