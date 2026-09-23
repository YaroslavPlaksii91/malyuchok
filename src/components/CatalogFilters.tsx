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
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { SlidersHorizontal, X, Check } from 'lucide-react'

const CONDITIONS = [
  { label: 'Новий', value: 'new' },
  { label: 'Вживаний', value: 'used' },
]

export interface FilterSidebarProps {
  brands: { name: string; slug: string }[]
  categories?: { name: string; slug: string }[]
  basePath: string
  showCategory?: boolean
  currentCategory?: string
  currentBrand?: string
  currentMinPrice?: number
  currentMaxPrice?: number
  currentInStock?: boolean
  currentCondition?: 'new' | 'used'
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
        className="h-8 rounded-lg px-3 text-sm"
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
        className="h-8 rounded-lg px-3 text-sm"
      />
    </div>
  )
}

function FilterPanel({
  brands,
  categories = [],
  showCategory,
  currentCategory,
  currentBrand,
  currentMinPrice,
  currentMaxPrice,
  currentInStock,
  currentCondition,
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
            <Button
              variant="ghost"
              size="xs"
              onClick={onReset}
              className="text-muted-foreground hover:text-foreground"
            >
              <X />
              Скинути
            </Button>
          )}
        </div>
      )}

      <Accordion
        type="multiple"
        defaultValue={['category', 'brand', 'price', 'condition', 'stock']}
        className="space-y-0"
      >
        {showCategory && categories.length > 0 && (
          <AccordionItem value="category" className="border-b border-border/60">
            <AccordionTrigger className="text-xs font-bold uppercase tracking-[0.14em] text-foreground py-3 hover:no-underline">
              Категорія
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="flex flex-col gap-3">
                {categories.map((c) => (
                  <div key={c.slug} className="flex items-center gap-2.5">
                    <Checkbox
                      id={`cat-${c.slug}`}
                      checked={currentCategory === c.slug}
                      onCheckedChange={() =>
                        navigate({ category: currentCategory === c.slug ? undefined : c.slug })
                      }
                    />
                    <Label
                      htmlFor={`cat-${c.slug}`}
                      className="text-sm font-normal text-foreground cursor-pointer leading-none"
                    >
                      {c.name}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {brands.length > 0 && (
          <AccordionItem value="brand" className="border-b border-border/60">
            <AccordionTrigger className="text-xs font-bold uppercase tracking-[0.14em] text-foreground py-3 hover:no-underline">
              Бренд
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="flex flex-col gap-3">
                {brands.map((b) => (
                  <div key={b.slug} className="flex items-center gap-2.5">
                    <Checkbox
                      id={`brand-${b.slug}`}
                      checked={currentBrand === b.slug}
                      onCheckedChange={() =>
                        navigate({ brand: currentBrand === b.slug ? undefined : b.slug })
                      }
                    />
                    <Label
                      htmlFor={`brand-${b.slug}`}
                      className="text-sm font-normal text-foreground cursor-pointer leading-none"
                    >
                      {b.name}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        <AccordionItem value="price" className="border-b border-border/60">
          <AccordionTrigger className="text-xs font-bold uppercase tracking-[0.14em] text-foreground py-3 hover:no-underline">
            Ціна
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <PriceFilter currentMin={currentMinPrice} currentMax={currentMaxPrice} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="condition" className="border-b border-border/60">
          <AccordionTrigger className="text-xs font-bold uppercase tracking-[0.14em] text-foreground py-3 hover:no-underline">
            Стан
          </AccordionTrigger>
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
                  <Label
                    htmlFor={`cond-${c.value}`}
                    className="text-sm font-normal text-foreground cursor-pointer leading-none"
                  >
                    {c.label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="stock" className="border-b border-border/60">
          <AccordionTrigger className="text-xs font-bold uppercase tracking-[0.14em] text-foreground py-3 hover:no-underline">
            Наявність
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <div className="flex items-center gap-2.5">
              <Checkbox
                id="instock"
                checked={!!currentInStock}
                onCheckedChange={() => navigate({ inStock: currentInStock ? undefined : '1' })}
              />
              <Label
                htmlFor="instock"
                className="text-sm font-normal text-foreground cursor-pointer leading-none"
              >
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
    currentBrand,
    currentMinPrice,
    currentMaxPrice,
    currentInStock,
    currentCondition,
  } = props

  const hasFilters = !!(
    currentCategory ||
    currentBrand ||
    currentMinPrice ||
    currentMaxPrice ||
    currentInStock ||
    currentCondition
  )

  const panelProps = {
    ...props,
    hasFilters,
    navigate,
    onReset: () =>
      navigate({
        category: undefined,
        brand: undefined,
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
            <Button variant="outline" size="sm" className="rounded-xl gap-2">
              <SlidersHorizontal className="w-4 h-4" />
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
          <SheetContent side="left" className="data-[side=left]:w-full flex flex-col gap-0 p-0">
            <SheetHeader className="px-5 py-4 border-b border-border">
              <SheetTitle>Фільтри</SheetTitle>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto px-5 py-2">
              <FilterPanel {...panelProps} showHeading={false} />
            </div>
            {hasFilters && (
              <div className="border-t border-border px-5 py-3">
                <Button
                  variant="outline"
                  onClick={panelProps.onReset}
                  className="w-full rounded-xl gap-2"
                >
                  <X className="size-4" />
                  Скинути фільтри
                </Button>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>

      <aside className="hidden lg:block w-56 shrink-0">
        <div className="sticky top-24">
          <FilterPanel {...panelProps} />
        </div>
      </aside>
    </>
  )
}
