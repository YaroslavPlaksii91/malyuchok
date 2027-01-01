import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Breadcrumbs } from './Breadcrumbs'

interface Props {
  title: string
  /* Pages between the home page and this one */
  parents?: { href: string; label: string }[]
  /* A link shown instead of the breadcrumbs */
  back?: { href: string; label: string }
  /* Name of the page in the breadcrumbs, when the title is longer */
  crumb?: string
  /* A few words next to the title */
  note?: string
  lead?: string
  children?: React.ReactNode
}

/* The dark top of a page, goes before PageSheet */
export function PageHead({ title, parents, back, crumb = title, note, lead, children }: Props) {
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
          <Breadcrumbs parents={parents} current={crumb} />
        )}
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
          <h1>{title}</h1>
          {note && <p className="text-xl font-bold text-muted-foreground">{note}</p>}
        </div>
        {lead && <p className="text-lg text-muted-foreground lg:text-xl">{lead}</p>}
        {children}
      </div>
    </div>
  )
}
