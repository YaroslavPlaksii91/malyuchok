import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  basePath: string
  searchParams: Record<string, string | undefined>
  page: number
  totalPages: number
}

type Item = number | 'gap'

function pageItems(page: number, total: number): Item[] {
  const pages = new Set([1, total, page - 1, page, page + 1])
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const items: Item[] = []
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1]
    if (prev !== undefined && p - prev === 2) items.push(prev + 1)
    else if (prev !== undefined && p - prev > 2) items.push('gap')
    items.push(p)
  })
  return items
}

export function pageHref(
  basePath: string,
  searchParams: Record<string, string | undefined>,
  page: number,
) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(searchParams)) {
    if (value && key !== 'page') params.set(key, value)
  }
  if (page > 1) params.set('page', String(page))
  const qs = params.toString()
  return qs ? `${basePath}?${qs}` : basePath
}

const itemClass =
  'flex min-w-10 h-10 items-center justify-center rounded-xl px-3 text-sm font-bold transition-colors duration-200'

export function Pagination({ basePath, searchParams, page, totalPages }: Props) {
  if (totalPages <= 1) return null

  const href = (p: number) => pageHref(basePath, searchParams, p)

  return (
    <nav aria-label="Сторінки каталогу" className="mt-10 flex items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link
          href={href(page - 1)}
          rel="prev"
          aria-label="Попередня сторінка"
          className={`${itemClass} hover:bg-muted`}
        >
          <ChevronLeft className="size-4" />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${itemClass} text-muted-foreground/40`}>
          <ChevronLeft className="size-4" />
        </span>
      )}

      {pageItems(page, totalPages).map((item, i) =>
        item === 'gap' ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-muted-foreground">
            …
          </span>
        ) : item === page ? (
          <span key={item} aria-current="page" className={`${itemClass} bg-night text-white`}>
            {item}
          </span>
        ) : (
          <Link
            key={item}
            href={href(item)}
            aria-label={`Сторінка ${item}`}
            className={`${itemClass} text-foreground hover:bg-muted`}
          >
            {item}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link
          href={href(page + 1)}
          rel="next"
          aria-label="Наступна сторінка"
          className={`${itemClass} hover:bg-muted`}
        >
          <ChevronRight className="size-4" />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${itemClass} text-muted-foreground/40`}>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  )
}
