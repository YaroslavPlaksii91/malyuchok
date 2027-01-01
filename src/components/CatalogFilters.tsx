'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { SlidersHorizontal, X, Check } from 'lucide-react'
import type { Facet } from '@/lib/facets'

const CONDITIONS = [
  { label: 'Новий', value: 'new' },
  { label: 'Вживаний', value: 'used' },
]

export interface FilterSidebarProps {
  categories?: { name: string; slug: string }[]
  basePath: string
  showCategory?: boolean
  currentCategory?: string
  currentMinPrice?: number
  currentMaxPrice?: number
  currentInStock?: boolean
  currentCondition?: 'new' | 'used'
  facets: Facet[]
}

function useNav() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  return (overrides: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('page')
    for (const [k, v] of Object.entries(overrides)) {
      if (!v) params.delete(k)
      else params.set(k, v)
    }
    const qs = params.toString()
    router.push(`${pathname}${qs ? `?${qs}` : ''}`)
  }
}

function clearedFacets(facets: Facet[]): Record<string, undefined> {
  return Object.fromEntries(facets.map((facet) => [facet.param, undefined]))
}

function PriceFilter({ currentMin, currentMax }: { currentMin?: number; currentMax?: number }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [min, setMin] = useState(currentMin ? String(currentMin) : '')
  const [max, setMax] = useState(currentMax ? String(currentMax) : '')

  const apply = useCallback(
    (nextMin: string, nextMax: string) => {
      if (
        nextMin === (searchParams.get('minPrice') ?? '') &&
        nextMax === (searchParams.get('maxPrice') ?? '')
      )
        return
      const params = new URLSearchParams(searchParams.toString())
      params.delete('page')
      if (nextMin) params.set('minPrice', nextMin)
      else params.delete('minPrice')
      if (nextMax) params.set('maxPrice', nextMax)
      else params.delete('maxPrice')
      const qs = params.toString()
      router.push(`${pathname}${qs ? `?${qs}` : ''}`)
    },
    [pathname, router, searchParams],
  )

  useEffect(() => {
    const current = {
      min: currentMin ? String(currentMin) : '',
      max: currentMax ? String(currentMax) : '',
    }
    if (min === current.min && max === current.max) return
    const timer = setTimeout(() => apply(min, max), 500)
    return () => clearTimeout(timer)
  }, [min, max, currentMin, currentMax, apply])

  return (
    <div className="flex items-center gap-2">
      <Input
        type="number"
        inputMode="numeric"
        min={0}
        placeholder="від"
        aria-label="Ціна від"
        value={min}
        onChange={(e) => setMin(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && apply(min, max)}
        className="h-12 px-4 text-base"
      />
      <span className="text-muted-foreground text-sm">—</span>
      <Input
        type="number"
        inputMode="numeric"
        min={0}
        placeholder="до"
        aria-label="Ціна до"
        value={max}
        onChange={(e) => setMax(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && apply(min, max)}
        className="h-12 px-4 text-base"
      />
    </div>
  )
}

function FilterPanel({
  categories = [],
  showCategory,
  currentCategory,
  currentMinPrice,
  currentMaxPrice,
  currentInStock,
  currentCondition,
  facets,
  hasFilters,
  navigate,
  onReset,
  showHeading = true,
}: FilterSidebarProps & {
  hasFilters: boolean
  navigate: ReturnType<typeof useNav>
  onReset: () => void
  showHeading?: boolean
}) {
  return (
    <div>
      {showHeading && (
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm font-bold text-foreground">Фільтри</p>
          {hasFilters && (
            <Button variant="link" onClick={onReset}>
              <X />
              Скинути
            </Button>
          )}
        </div>
      )}

      <Accordion
        type="multiple"
        defaultValue={['category', 'price', 'condition', 'stock', ...facets.map((f) => f.param)]}
        className="space-y-0"
      >
        {showCategory && categories.length > 0 && (
          <AccordionItem value="category" className="border-b border-border/60">
            <AccordionTrigger>Категорія</AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="flex flex-col gap-3">
                {categories.map((c) => (
                  <div key={c.slug} className="flex items-center gap-2.5">
                    <Checkbox
                      id={`cat-${c.slug}`}
                      checked={currentCategory === c.slug}
                      onCheckedChange={() =>
                        navigate({
                          ...clearedFacets(facets),
                          category: currentCategory === c.slug ? undefined : c.slug,
                        })
                      }
                    />
                    <Label htmlFor={`cat-${c.slug}`} className="font-bold">
                      {c.name}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {facets.map(({ name, param, options, selected }) => (
          <AccordionItem key={param} value={param} className="border-b border-border/60">
            <AccordionTrigger>{name}</AccordionTrigger>
            <AccordionContent className="flex flex-wrap gap-2 pb-4">
              {options.map((option) => (
                <Button
                  key={option}
                  variant="secondary"
                  size="sm"
                  aria-pressed={option === selected}
                  onClick={() => navigate({ [param]: option === selected ? undefined : option })}
                >
                  {option}
                </Button>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}

        <AccordionItem value="price" className="border-b border-border/60">
          <AccordionTrigger>Ціна</AccordionTrigger>
          <AccordionContent className="pb-4">
            <PriceFilter currentMin={currentMinPrice} currentMax={currentMaxPrice} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="condition" className="border-b border-border/60">
          <AccordionTrigger>Стан</AccordionTrigger>
          <AccordionContent className="pb-4">
            <div className="flex flex-col gap-3">
              {CONDITIONS.map((c) => (
                <div key={c.value} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`cond-${c.value}`}
                    checked={currentCondition === c.value}
                    onCheckedChange={() =>
                      navigate({ condition: currentCondition === c.value ? undefined : c.value })
                    }
                  />
                  <Label htmlFor={`cond-${c.value}`} className="font-bold">
                    {c.label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="stock" className="border-b border-border/60">
          <AccordionTrigger>Наявність</AccordionTrigger>
          <AccordionContent className="pb-4">
            <div className="flex items-center gap-2.5">
              <Checkbox
                id="instock"
                checked={!!currentInStock}
                onCheckedChange={() => navigate({ inStock: currentInStock ? undefined : '1' })}
              />
              <Label htmlFor="instock" className="font-bold">
                Тільки в наявності
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export function FilterSidebar(props: FilterSidebarProps) {
  const navigate = useNav()
  const {
    currentCategory,
    currentMinPrice,
    currentMaxPrice,
    currentInStock,
    currentCondition,
    facets,
  } = props

  const hasFilters = !!(
    currentCategory ||
    currentMinPrice ||
    currentMaxPrice ||
    currentInStock ||
    currentCondition ||
    facets.some((facet) => facet.selected)
  )

  const panelProps = {
    ...props,
    hasFilters,
    navigate,
    onReset: () =>
      navigate({
        ...clearedFacets(facets),
        category: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        inStock: undefined,
        condition: undefined,
      }),
  }

  return (
    <>
      <div className="lg:hidden w-full">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">
              <SlidersHorizontal />
              Фільтри
              {hasFilters && (
                <span
                  className="bg-foreground text-white w-4 h-4 rounded-full flex items-center justify-center"
                  aria-label="Фільтри застосовано"
                >
                  <Check className="size-3" aria-hidden="true" />
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle>Фільтри</SheetTitle>
            <FilterPanel {...panelProps} showHeading={false} />
            {hasFilters && (
              <Button variant="outline" onClick={panelProps.onReset}>
                <X />
                Скинути фільтри
              </Button>
            )}
          </SheetContent>
        </Sheet>
      </div>

      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24">
          <FilterPanel {...panelProps} />
        </div>
      </aside>
    </>
  )
}
