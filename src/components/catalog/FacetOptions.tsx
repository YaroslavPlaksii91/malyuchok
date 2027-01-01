import { Button } from '@/components/ui/button'
import type { Facet } from '@/lib/catalog'

interface Props extends Facet {
  onSelect: (value: string | undefined) => void
}

export function FacetOptions({ name, options, selected, onSelect }: Props) {
  return (
    <div role="group" aria-label={name} className="flex flex-wrap items-center gap-2.5">
      <span className="w-full font-extrabold lg:mr-1.5 lg:w-auto">{name}</span>
      {options.map((option) => (
        <Button
          key={option}
          variant="secondary"
          size="sm"
          aria-pressed={option === selected}
          onClick={() => onSelect(option === selected ? undefined : option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
