'use client'

import Image from 'next/image'
import { SlidersHorizontal } from 'lucide-react'
import { Suspense, useRef } from 'react'
import { ProductGrid } from '@/components/ProductGrid'
import { Button } from '@/components/ui/button'
import { Segmented } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { UrlQueryListener, useUrlQuery, type QueryChanges } from '@/hooks/useUrlQuery'
import bear from '@/images/bear.webp'
import {
  countActive,
  facetParam,
  filterProducts,
  getFacets,
  parseFilters,
  type CatalogProduct,
} from '@/lib/catalog'
import { countProducts } from '@/lib/plural'
import { FacetOptions } from './FacetOptions'
import { PriceRange } from './PriceRange'

const PAGE_SIZE = 12

const CONDITIONS = [
  { value: 'all', label: 'Усі' },
  { value: 'new', label: 'Нові' },
  { value: 'used', label: 'Вживані' },
]

const SORT_ORDERS = [
  { value: 'newest', label: 'Новинки' },
  { value: 'cheap', label: 'Спершу дешевші' },
  { value: 'expensive', label: 'Спершу дорожчі' },
]

interface Props {
  products: CatalogProduct[]
  facetNames: string[]
}

export function Catalog({ products, facetNames }: Props) {
  const topRef = useRef<HTMLDivElement>(null)
  const [query, updateQuery] = useUrlQuery()
  const filters = parseFilters(query, facetNames)
  const found = filterProducts(products, filters)
  const facets = getFacets(products, facetNames, filters.facets)
  const active = countActive(filters)
  const limit = Math.max(PAGE_SIZE, Number(query.get('show')) || 0)
  const left = found.length - limit
  const hasBothConditions = new Set(products.map(({ isUsed }) => isUsed)).size > 1

  function change(changes: QueryChanges) {
    updateQuery({ ...changes, show: undefined })
    // The filters stick to the top, so a shorter list could end up hidden behind them
    const top = topRef.current
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView()
  }

  const reset = () =>
    change({
      condition: undefined,
      min: undefined,
      max: undefined,
      ...Object.fromEntries(facetNames.map((name) => [facetParam(name), undefined])),
    })

  const condition = hasBothConditions && (
    <Segmented
      aria-label="Стан"
      options={CONDITIONS}
      value={filters.condition ?? 'all'}
      onValueChange={(value) => change({ condition: value === 'all' ? undefined : value })}
    />
  )
  const price = (
    <PriceRange min={query.get('min') ?? ''} max={query.get('max') ?? ''} onChange={change} />
  )
  const facetOptions = facets.map((facet) => (
    <FacetOptions
      key={facet.name}
      {...facet}
      onSelect={(value) => change({ [facetParam(facet.name)]: value })}
    />
  ))

  return (
    <>
      <Suspense>
        <UrlQueryListener />
      </Suspense>

      <div ref={topRef} className="-mb-8" />
      <div className="sticky top-0 z-10 -mx-4 -my-3 flex flex-col gap-4.5 bg-background px-4 py-3 md:-mx-10 md:px-10">
        <div className="flex items-center gap-2.5 md:gap-x-7">
          <div className="hidden lg:contents">
            {condition}
            <div className="flex items-center gap-2.5 font-extrabold">Ціна {price}</div>
          </div>
          <div className="hidden md:max-lg:block">{condition}</div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex-1 px-5 text-base md:flex-none lg:hidden">
                <SlidersHorizontal />
                Фільтри{active > 0 && `, ${active}`}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle>Фільтри</SheetTitle>
              {condition}
              {facetOptions}
              <div className="flex flex-col gap-3 font-extrabold">Ціна {price}</div>
              <div className="mt-auto flex flex-col items-center gap-1.5">
                <SheetClose asChild>
                  <Button className="w-full">
                    {found.length
                      ? `Показати ${countProducts(found.length)}`
                      : 'Нічого не знайшлося'}
                  </Button>
                </SheetClose>
                <Button variant="link" onClick={reset} disabled={active === 0}>
                  Скинути фільтри
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          <Select
            value={filters.sort}
            onValueChange={(sort) => change({ sort: sort === 'newest' ? undefined : sort })}
          >
            <SelectTrigger
              aria-label="Порядок"
              className="min-w-0 flex-1 md:ml-auto md:w-60 md:flex-none"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_ORDERS.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {facets.length > 0 && (
          <div className="hidden flex-wrap gap-x-11 gap-y-3.5 lg:flex">{facetOptions}</div>
        )}
      </div>

      {active > 0 && found.length > 0 && (
        <div className="-my-2.5 flex flex-wrap items-center gap-x-5 font-bold text-muted-foreground">
          <p aria-live="polite">Знайшлося: {countProducts(found.length)}</p>
          <Button variant="link" onClick={reset}>
            Скинути фільтри
          </Button>
        </div>
      )}

      {found.length > 0 ? (
        <>
          <ProductGrid products={found.slice(0, limit)} phoneLayout="compact" eagerCount={3} />
          <div className="flex flex-col items-center gap-3.5">
            {left > 0 && (
              <Button
                variant="outline"
                onClick={() => updateQuery({ show: String(limit + PAGE_SIZE) })}
              >
                Показати ще {Math.min(PAGE_SIZE, left)}
              </Button>
            )}
            <p className="font-bold text-muted-foreground">
              Показано {Math.min(limit, found.length)} з {found.length}
            </p>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-4 pt-2.5 pb-7.5 text-center">
          <Image src={bear} alt="" className="size-55 rounded-full" />
          <h2>{products.length ? 'Такого зараз немає' : 'Тут поки порожньо'}</h2>
          <p className="max-w-115 text-lg">
            {products.length
              ? 'Змініть ціну чи фільтри або зателефонуйте: можливо, потрібна річ скоро приїде.'
              : 'Зателефонуйте нам: можливо, потрібна річ скоро приїде.'}
          </p>
          {products.length > 0 && <Button onClick={reset}>Скинути фільтри</Button>}
        </div>
      )}
    </>
  )
}
