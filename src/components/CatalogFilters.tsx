'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { SlidersHorizontal, X } from 'lucide-react'

const CATEGORIES = [
  { label: 'Коляски', value: 'strollers' },
  { label: 'Велосипеди', value: 'bicycles' },
  { label: 'Автокрісла', value: 'car-seats' },
  { label: 'Самокати', value: 'scooters' },
  { label: 'Біговели', value: 'balance-bikes' },
  { label: 'Електромашинки', value: 'electric-cars' },
  { label: 'Байки', value: 'bikes' },
]

const CONDITIONS = [
  { label: 'Новий', value: 'new' },
  { label: 'Вживаний', value: 'used' },
]

export interface FilterSidebarProps {
  brands: { name: string; slug: string }[]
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
  const [min, setMin] = useState<string | number>(currentMin ?? '')
  const [max, setMax] = useState<string | number>(currentMax ?? '')

  function apply() {
    const params = new URLSearchParams(searchParams.toString())
    if (min) params.set('minPrice', String(min))
    else params.delete('minPrice')
    if (max) params.set('maxPrice', String(max))
    else params.delete('maxPrice')
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="від"
          value={min}
          onChange={(e) => setMin(e.target.value)}
          className="w-full border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
        />
        <span className="text-muted-foreground text-sm">—</span>
        <input
          type="number"
          placeholder="до"
          value={max}
          onChange={(e) => setMax(e.target.value)}
          className="w-full border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
        />
      </div>
      <Button size="sm" variant="outline" className="w-full rounded-lg text-xs" onClick={apply}>
        Застосувати
      </Button>
    </div>
  )
}

function FilterPanel({
  brands,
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
}: FilterSidebarProps & {
  hasFilters: boolean
  navigate: ReturnType<typeof useNav>
  onReset: () => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm font-bold text-foreground">Фільтри</p>
        {hasFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-3 h-3" />
            Скинути
          </button>
        )}
      </div>

      <Accordion
        type="multiple"
        defaultValue={['category', 'brand', 'price', 'condition', 'stock']}
        className="space-y-0"
      >
        {showCategory && (
          <AccordionItem value="category" className="border-b border-border/60">
            <AccordionTrigger className="text-xs font-bold uppercase tracking-[0.14em] text-foreground py-3 hover:no-underline">
              Категорія
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="flex flex-col gap-3">
                {CATEGORIES.map((c) => (
                  <div key={c.value} className="flex items-center gap-2.5">
                    <Checkbox
                      id={`cat-${c.value}`}
                      checked={currentCategory === c.value}
                      onCheckedChange={() =>
                        navigate({ category: currentCategory === c.value ? undefined : c.value })
                      }
                    />
                    <Label
                      htmlFor={`cat-${c.value}`}
                      className="text-sm font-normal text-foreground cursor-pointer leading-none"
                    >
                      {c.label}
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
      <div className="lg:hidden mb-5">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="rounded-xl gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Фільтри
              {hasFilters && (
                <span className="bg-foreground text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  ✓
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 overflow-y-auto">
            <SheetHeader className="mb-6">
              <SheetTitle>Фільтри</SheetTitle>
            </SheetHeader>
            <FilterPanel {...panelProps} />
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
