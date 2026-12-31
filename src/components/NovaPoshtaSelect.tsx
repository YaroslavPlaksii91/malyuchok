'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Loader2, MapPin, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { fieldBox, fieldFocus } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'

interface City {
  label: string
  cityRef: string
  ref: string
}

interface Warehouse {
  label: string
  number: string
  ref: string
}

interface Props {
  onSelect: (city: string, warehouse: string, cityRef: string, warehouseRef: string) => void
  error?: string
}

const triggerClass = cn(
  fieldBox,
  fieldFocus,
  'flex h-15 items-center justify-between gap-3 px-5 text-left disabled:opacity-50',
)

export function NovaPoshtaSelect({ onSelect, error }: Props) {
  const [cityQuery, setCityQuery] = useState('')
  const [cities, setCities] = useState<City[]>([])
  const [selectedCity, setSelectedCity] = useState<City | null>(null)
  const [cityOpen, setCityOpen] = useState(false)
  const [cityLoading, setCityLoading] = useState(false)

  const [warehouses, setWarehouses] = useState<Warehouse[]>([])
  const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse | null>(null)
  const [warehouseOpen, setWarehouseOpen] = useState(false)
  const [warehouseLoading, setWarehouseLoading] = useState(false)

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cityRequestRef = useRef<AbortController | null>(null)
  const warehouseRequestRef = useRef<AbortController | null>(null)

  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      cityRequestRef.current?.abort()
      warehouseRequestRef.current?.abort()
    },
    [],
  )

  const searchCities = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    cityRequestRef.current?.abort()
    if (q.length < 2) {
      setCities([])
      setCityLoading(false)
      return
    }
    debounceRef.current = setTimeout(async () => {
      const controller = new AbortController()
      cityRequestRef.current = controller
      setCityLoading(true)
      try {
        const res = await fetch(`/api/nova-poshta?action=cities&q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        })
        const data = res.ok ? await res.json() : []
        setCities(Array.isArray(data) ? data : [])
      } catch {
        if (!controller.signal.aborted) setCities([])
      } finally {
        if (!controller.signal.aborted) setCityLoading(false)
      }
    }, 350)
  }, [])

  const handleCityInput = (val: string) => {
    setCityQuery(val)
    searchCities(val)
  }

  const selectCity = async (city: City) => {
    setSelectedCity(city)
    setCityOpen(false)
    setCityQuery('')
    setSelectedWarehouse(null)
    setWarehouses([])
    onSelect('', '', '', '')
    warehouseRequestRef.current?.abort()
    const controller = new AbortController()
    warehouseRequestRef.current = controller
    setWarehouseLoading(true)
    try {
      const res = await fetch(
        `/api/nova-poshta?action=warehouses&cityRef=${encodeURIComponent(city.cityRef)}`,
        { signal: controller.signal },
      )
      const data = res.ok ? await res.json() : []
      setWarehouses(Array.isArray(data) ? data : [])
    } catch {
      if (!controller.signal.aborted) setWarehouses([])
    } finally {
      if (!controller.signal.aborted) setWarehouseLoading(false)
    }
  }

  const selectWarehouse = (w: Warehouse) => {
    setSelectedWarehouse(w)
    setWarehouseOpen(false)
    if (selectedCity) onSelect(selectedCity.label, w.label, selectedCity.cityRef, w.ref)
  }

  const cityInvalid = Boolean(error && !selectedCity)
  const warehouseInvalid = Boolean(error && selectedCity && !selectedWarehouse && !warehouseLoading)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Label htmlFor="np-city" className="mb-2">
          Місто *
        </Label>
        <Popover
          open={cityOpen}
          onOpenChange={(open) => {
            setCityOpen(open)
            if (!open) {
              setCityQuery('')
              setCities([])
            }
          }}
        >
          <PopoverTrigger asChild>
            <button
              id="np-city"
              type="button"
              role="combobox"
              aria-controls="np-city-list"
              aria-expanded={cityOpen}
              aria-invalid={cityInvalid || undefined}
              aria-describedby={cityInvalid ? 'np-city-error' : undefined}
              className={triggerClass}
            >
              <span className={selectedCity ? 'truncate text-foreground' : 'text-placeholder'}>
                {selectedCity ? selectedCity.label : 'Почніть вводити місто...'}
              </span>
              <ChevronDown className="text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent>
            <Command shouldFilter={false}>
              <CommandInput
                value={cityQuery}
                onValueChange={handleCityInput}
                placeholder="Назва міста..."
              />
              <CommandList id="np-city-list">
                {cityLoading && (
                  <div className="flex items-center gap-2 px-4 py-3 text-muted-foreground">
                    <Loader2 className="size-4 animate-spin" />
                    Шукаємо...
                  </div>
                )}
                {!cityLoading && cityQuery.length >= 2 && cities.length === 0 && (
                  <CommandEmpty>Не знайдено</CommandEmpty>
                )}
                {!cityLoading && cities.length > 0 && (
                  <CommandGroup>
                    {cities.map((city) => (
                      <CommandItem
                        key={city.ref}
                        value={city.ref}
                        onSelect={() => selectCity(city)}
                        data-checked={selectedCity?.ref === city.ref}
                      >
                        <MapPin className="text-muted-foreground" />
                        {city.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        {cityInvalid && (
          <p id="np-city-error" role="alert" className="mt-2 text-sm font-bold text-destructive">
            {error}
          </p>
        )}
      </div>

      {selectedCity && (
        <div>
          <Label htmlFor="np-warehouse" className="mb-2">
            Відділення *
          </Label>
          <Popover open={warehouseOpen} onOpenChange={setWarehouseOpen}>
            <PopoverTrigger asChild>
              <button
                id="np-warehouse"
                type="button"
                role="combobox"
                aria-controls="np-warehouse-list"
                aria-expanded={warehouseOpen}
                aria-invalid={warehouseInvalid || undefined}
                aria-describedby={warehouseInvalid ? 'np-warehouse-error' : undefined}
                disabled={warehouseLoading}
                className={triggerClass}
              >
                <span
                  className={selectedWarehouse ? 'truncate text-foreground' : 'text-placeholder'}
                >
                  {warehouseLoading
                    ? 'Завантаження відділень...'
                    : selectedWarehouse
                      ? selectedWarehouse.label
                      : 'Оберіть відділення...'}
                </span>
                {warehouseLoading ? (
                  <Loader2 className="animate-spin text-muted-foreground" />
                ) : (
                  <ChevronDown className="text-muted-foreground" />
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent>
              <Command>
                <CommandInput placeholder="Пошук за номером або адресою..." />
                <CommandList id="np-warehouse-list">
                  <CommandEmpty>Не знайдено</CommandEmpty>
                  <CommandGroup>
                    {warehouses.map((w) => (
                      <CommandItem
                        key={w.ref}
                        value={`${w.label} ${w.ref}`}
                        onSelect={() => selectWarehouse(w)}
                        data-checked={selectedWarehouse?.ref === w.ref}
                      >
                        {w.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          {warehouseInvalid && (
            <p
              id="np-warehouse-error"
              role="alert"
              className="mt-2 text-sm font-bold text-destructive"
            >
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
