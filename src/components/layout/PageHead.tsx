import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Breadcrumbs } from './Breadcrumbs'

interface Props {
  title: string
  /* Pages between the home page and this one */
  parents?: { href: string; label: string }[]
  /* A link shown instead of the breadcrumbs */
  back?: { href: string; label: string }
  note?: string
  children?: React.ReactNode
}

/* The dark top of a page, goes before PageSheet */
export function PageHead({ title, parents, back, note, children }: Props) {
  return (
    <div className="surface-night">
      <div className="page-container flex flex-col gap-2.5 pt-4.5 pb-7.5">
        {back ? (
          <Link
            href={back.href}
            className="flex items-center gap-2 self-start py-1.5 font-bold hover:text-link"
          >
            <ChevronLeft className="size-5 text-primary" />
            {back.label}
          </Link>
        ) : (
          <Breadcrumbs parents={parents} current={title} />
        )}
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
          <h1>{title}</h1>
          {note && <p className="text-xl font-bold text-muted-foreground">{note}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}
