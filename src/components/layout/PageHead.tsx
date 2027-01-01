import Link from 'next/link'

interface Props {
  title: string
  /* Pages between the home page and this one */
  parents?: { href: string; label: string }[]
  note?: string
  children?: React.ReactNode
}

/* The dark top of a page, goes before PageSheet */
export function PageHead({ title, parents = [], note, children }: Props) {
  return (
    <div className="surface-night">
      <div className="page-container flex flex-col gap-2.5 pt-4.5 pb-7.5">
        <nav
          aria-label="Шлях"
          className="flex flex-wrap gap-x-2 text-sm font-bold text-muted-foreground"
        >
          {[{ href: '/', label: 'Головна' }, ...parents].map(({ href, label }) => (
            <span key={href} className="flex gap-x-2">
              <Link
                href={href}
                className="text-foreground underline underline-offset-4 hover:text-link"
              >
                {label}
              </Link>
              <span aria-hidden="true">/</span>
            </span>
          ))}
          <span aria-current="page">{title}</span>
        </nav>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
          <h1>{title}</h1>
          {note && <p className="text-xl font-bold text-muted-foreground">{note}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}
