'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <Link
      href={href}
      aria-current={pathname === href ? 'page' : undefined}
      className="py-3 text-foreground hover:text-link aria-[current=page]:text-link"
    >
      {children}
    </Link>
  )
}
