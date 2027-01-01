'use client'

import { ChevronDown, Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import type { ControlProps } from '@/components/ui/field'
import { fieldBox, fieldFocus } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { Place } from '@/lib/checkout'
import { cn } from '@/lib/utils'

interface Props extends ControlProps {
  value?: Place
  onChange: (place: Place) => void
  placeholder: string
  searchPlaceholder: string
  /* Search address without the query, null when there is nothing to search in */
  searchUrl: string | null
  minLength?: number
  disabled?: boolean
}

const SEARCH_DELAY = 300

type Result = { key: string; places: Place[] }

export function PlaceSelect({
  id,
  value,
  onChange,
  placeholder,
  searchPlaceholder,
  searchUrl,
  minLength = 0,
  disabled,
  ...aria
}: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<Result>()

  const text = query.trim()
  const canSearch = open && searchUrl !== null && text.length >= minLength
  const key = `${searchUrl}&q=${encodeURIComponent(text)}`
  const isLoading = canSearch && result?.key !== key
  const places = canSearch && !isLoading ? (result?.places ?? []) : []
  // Nova Poshta may not know the place or not answer, an order must be possible anyway
  const canTypeByHand = text.length > 0 && !isLoading && !places.length && text.length >= minLength

  useEffect(() => {
    if (!canSearch) return
    const controller = new AbortController()
    const timer = setTimeout(
      () =>
        fetch(key, { signal: controller.signal })
          .then((res) => (res.ok ? res.json() : []))
          .then((found: Place[]) => setResult({ key, places: found }))
          .catch(() => {
            if (!controller.signal.aborted) setResult({ key, places: [] })
          }),
      text ? SEARCH_DELAY : 0,
    )
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [canSearch, key, text])

  function toggle(next: boolean) {
    setOpen(next)
    setQuery('')
  }

  function select(place: Place) {
    onChange(place)
    toggle(false)
  }

  return (
    <Popover open={open} onOpenChange={toggle}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          disabled={disabled}
          className={cn(
            fieldBox,
            fieldFocus,
            'flex h-15 items-center justify-between gap-3 px-5 text-left disabled:cursor-not-allowed disabled:opacity-60',
          )}
          {...aria}
        >
          <span className={cn('truncate', !value && 'font-semibold text-placeholder')}>
            {value?.label ?? placeholder}
          </span>
          <ChevronDown className="size-5 shrink-0 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent>
        <Command shouldFilter={false}>
          <CommandInput value={query} onValueChange={setQuery} placeholder={searchPlaceholder} />
          <CommandList id={`${id}-list`}>
            {isLoading && (
              <p className="flex items-center gap-2 px-4 py-3 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Шукаємо…
              </p>
            )}
            <CommandGroup>
              {places.map((place) => (
                <CommandItem
                  key={`${place.ref} ${place.label}`}
                  value={`${place.ref} ${place.label}`}
                  onSelect={() => select(place)}
                  data-checked={place.label === value?.label}
                >
                  {place.label}
                </CommandItem>
              ))}
              {canTypeByHand && (
                <CommandItem value="by-hand" onSelect={() => select({ label: text })}>
                  <span>
                    <span className="block text-sm text-muted-foreground">
                      Не знайшли в списку. Вписати вручну:
                    </span>
                    {text}
                  </span>
                </CommandItem>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
