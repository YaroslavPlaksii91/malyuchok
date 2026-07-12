'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Loader2, MapPin, ChevronDown } from 'lucide-react'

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

const inputClass =
  'w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-all duration-200'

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
  const [warehouseQuery, setWarehouseQuery] = useState('')

  const cityRef = useRef<HTMLDivElement>(null)
  const warehouseRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Close dropdowns on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (cityRef.current && !cityRef.current.contains(e.target as Node)) setCityOpen(false)
      if (warehouseRef.current && !warehouseRef.current.contains(e.target as Node)) setWarehouseOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Debounced city search
  const searchCities = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (q.length < 2) { setCities([]); return }
    debounceRef.current = setTimeout(async () => {
      setCityLoading(true)
      try {
        const res = await fetch(`/api/nova-poshta?action=cities&q=${encodeURIComponent(q)}`)
        const data = await res.json()
        setCities(Array.isArray(data) ? data : [])
        setCityOpen(true)
      } finally {
        setCityLoading(false)
      }
    }, 350)
  }, [])

  const handleCityInput = (val: string) => {
    setCityQuery(val)
    setSelectedCity(null)
    setSelectedWarehouse(null)
    setWarehouses([])
    onSelect('', '', '', '')
    searchCities(val)
  }

  const selectCity = async (city: City) => {
    setSelectedCity(city)
    setCityQuery(city.label)
    setCityOpen(false)
    setSelectedWarehouse(null)
    setWarehouseQuery('')
    setWarehouseLoading(true)
    try {
      const res = await fetch(`/api/nova-poshta?action=warehouses&cityRef=${city.cityRef}`)
      const data = await res.json()
      setWarehouses(Array.isArray(data) ? data : [])
    } finally {
      setWarehouseLoading(false)
    }
  }

  const selectWarehouse = (w: Warehouse) => {
    setSelectedWarehouse(w)
    setWarehouseOpen(false)
    if (selectedCity) onSelect(selectedCity.label, w.label, selectedCity.cityRef, w.ref)
  }

  const filteredWarehouses = warehouseQuery
    ? warehouses.filter((w) => w.label.toLowerCase().includes(warehouseQuery.toLowerCase()))
    : warehouses

  return (
    <div className="flex flex-col gap-4">
      {/* City */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-1.5">
          Місто *
        </label>
        <div ref={cityRef} className="relative">
          <input
            type="text"
            value={cityQuery}
            onChange={(e) => handleCityInput(e.target.value)}
            onFocus={() => cities.length > 0 && setCityOpen(true)}
            placeholder="Почніть вводити місто..."
            className={`${inputClass} ${error && !selectedCity ? 'border-destructive focus:ring-destructive/25' : ''}`}
          />
          {cityLoading && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-muted-foreground" />
          )}
          {cityOpen && cities.length > 0 && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-border rounded-xl shadow-lg overflow-hidden max-h-56 overflow-y-auto">
              {cities.map((city) => (
                <button
                  key={city.ref}
                  type="button"
                  onMouseDown={() => selectCity(city)}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  {city.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {error && !selectedCity && (
          <p className="text-xs text-destructive mt-1">{error}</p>
        )}
      </div>

      {/* Warehouse */}
      {selectedCity && (
        <div>
          <label className="block text-sm font-semibold text-foreground mb-1.5">
            Відділення *
          </label>
          <div ref={warehouseRef} className="relative">
            {warehouseLoading ? (
              <div className={`${inputClass} flex items-center gap-2 text-muted-foreground`}>
                <Loader2 className="w-4 h-4 animate-spin" />
                Завантаження відділень...
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setWarehouseOpen((o) => !o)}
                  className={`${inputClass} flex items-center justify-between text-left ${
                    error && !selectedWarehouse ? 'border-destructive' : ''
                  }`}
                >
                  <span className={selectedWarehouse ? 'text-foreground' : 'text-muted-foreground/60'}>
                    {selectedWarehouse ? selectedWarehouse.label : 'Оберіть відділення...'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 ml-2 transition-transform ${warehouseOpen ? 'rotate-180' : ''}`} />
                </button>

                {warehouseOpen && (
                  <div className="absolute z-50 mt-1 w-full bg-white border border-border rounded-xl shadow-lg overflow-hidden flex flex-col max-h-72">
                    <div className="p-2 border-b border-border">
                      <input
                        type="text"
                        value={warehouseQuery}
                        onChange={(e) => setWarehouseQuery(e.target.value)}
                        placeholder="Пошук за номером або адресою..."
                        className="w-full px-3 py-2 text-sm bg-muted/50 rounded-lg outline-none focus:ring-1 focus:ring-primary/30"
                        autoFocus
                      />
                    </div>
                    <div className="overflow-y-auto">
                      {filteredWarehouses.length === 0 ? (
                        <p className="px-4 py-3 text-sm text-muted-foreground">Не знайдено</p>
                      ) : (
                        filteredWarehouses.map((w) => (
                          <button
                            key={w.ref}
                            type="button"
                            onMouseDown={() => selectWarehouse(w)}
                            className="w-full px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors"
                          >
                            {w.label}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
            {error && !selectedWarehouse && !warehouseLoading && (
              <p className="text-xs text-destructive mt-1">{error}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
