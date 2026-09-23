'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const SORT_OPTIONS = [
  { value: 'newest', label: 'Новинки' },
  { value: 'popular', label: 'Популярні' },
  { value: 'price_asc', label: 'Ціна: зростання' },
  { value: 'price_desc', label: 'Ціна: спадання' },
]

function pluralize(n: number): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 19) return `${n} товарів`
  if (mod10 === 1) return `${n} товар`
  if (mod10 >= 2 && mod10 <= 4) return `${n} товари`
  return `${n} товарів`
}

interface Props {
  currentSort?: string
  count: number
}

export function SortBar({ currentSort = 'newest', count }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('page')
    if (value === 'newest') params.delete('sort')
    else params.set('sort', value)
    const qs = params.toString()
    router.push(`${pathname}${qs ? `?${qs}` : ''}`)
  }

  return (
    <div className="flex items-center justify-between mb-6">
      <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-[0.1em]">
        {pluralize(count)}
      </p>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground hidden sm:block">Сортування:</span>
        <Select value={currentSort} onValueChange={handleSort}>
          <SelectTrigger className="w-44 text-sm rounded-xl h-9 border-border">
            <SelectValue>{SORT_OPTIONS.find((o) => o.value === currentSort)?.label}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
