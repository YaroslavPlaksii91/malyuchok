interface Props {
  facts: { label: string; value: React.ReactNode }[]
  className?: string
}

/* Names on the left, values on the right */
export function FactList({ facts, className }: Props) {
  return (
    <dl className={className}>
      {facts.map(({ label, value }) => (
        <div
          key={label}
          className="flex items-baseline justify-between gap-6 border-t py-3.5 text-lg/snug"
        >
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="text-right font-extrabold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
