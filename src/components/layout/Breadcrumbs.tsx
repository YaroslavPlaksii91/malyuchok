import Link from 'next/link'

interface Props {
  parents?: { href: string; label: string }[]
  current?: string
}

export function Breadcrumbs({ parents = [], current }: Props) {
  const links = [{ href: '/', label: 'Головна' }, ...parents]

  return (
    <nav
      aria-label="Шлях"
      className="flex flex-wrap gap-x-2 text-sm font-bold text-muted-foreground"
    >
      {links.map(({ href, label }, index) => (
        <span key={href} className="flex gap-x-2">
          <Link
            href={href}
            className="text-foreground underline underline-offset-4 hover:text-link"
          >
            {label}
          </Link>
          {(current || index < links.length - 1) && <span aria-hidden="true">/</span>}
        </span>
      ))}
      {current && <span aria-current="page">{current}</span>}
    </nav>
  )
}
