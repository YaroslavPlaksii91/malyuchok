import Link from 'next/link'
import { SITE_NAME } from '@/lib/site'

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${SITE_NAME}, на головну`}
      className="flex items-center gap-2.5 font-heading text-[clamp(1.5rem,8.5vw,2.125rem)] leading-none font-bold text-foreground hover:text-link"
    >
      <svg viewBox="0 0 40 40" className="size-[1.12em] fill-primary" aria-hidden="true">
        <path d="M26 4A17 17 0 1 0 36 28A14 14 0 0 1 26 4Z" />
      </svg>
      {SITE_NAME}
    </Link>
  )
}
