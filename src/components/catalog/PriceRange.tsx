import { Input } from '@/components/ui/input'

interface Props {
  min: string
  max: string
  onChange: (changes: { min?: string; max?: string }) => void
}

const digits = (value: string) => value.replace(/\D/g, '').slice(0, 7)

export function PriceRange({ min, max, onChange }: Props) {
  const inputProps = {
    inputMode: 'numeric',
    autoComplete: 'off',
    className: 'h-14 w-full rounded-full px-4.5 text-base font-extrabold lg:w-25',
  } as const

  return (
    <div className="flex items-center gap-2.5 font-extrabold">
      <Input
        {...inputProps}
        aria-label="Ціна від"
        placeholder="від"
        value={min}
        onChange={(event) => onChange({ min: digits(event.target.value) })}
      />
      <Input
        {...inputProps}
        aria-label="Ціна до"
        placeholder="до"
        value={max}
        onChange={(event) => onChange({ max: digits(event.target.value) })}
      />
      ₴
    </div>
  )
}
