'use client'

import * as React from 'react'
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui'

import { cn } from '@/lib/utils'

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root className={cn('grid w-full gap-4', className)} {...props} />
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        'relative grid size-6 shrink-0 place-content-center rounded-full bg-card inset-ring-2 inset-ring-input transition-shadow after:absolute after:-inset-2.5 hover:inset-ring-input-foreground disabled:cursor-not-allowed disabled:opacity-50 data-checked:inset-ring-[7px] data-checked:inset-ring-night-raised',
        className,
      )}
      {...props}
    />
  )
}

/* A whole card that acts as one radio option */
function RadioCard({
  title,
  description,
  icon,
  className,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, 'title' | 'children'> & {
  title: string
  description?: string
  icon?: React.ReactNode
}) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        "group flex min-w-0 items-center gap-4.5 rounded-xl bg-card px-5 py-4.5 text-left inset-ring-[1.5px] inset-ring-input transition-[background-color,box-shadow] duration-200 hover:inset-ring-input-foreground data-checked:bg-night-raised data-checked:text-night-foreground data-checked:inset-ring-night-raised [&_svg]:shrink-0 data-checked:[&_svg]:text-primary [&_svg:not([class*='size-'])]:size-8",
        className,
      )}
      {...props}
    >
      {icon}
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-lg leading-snug font-extrabold">{title}</span>
        {description && (
          <span className="text-sm text-muted-foreground group-data-checked:text-night-muted">
            {description}
          </span>
        )}
      </span>
    </RadioGroupPrimitive.Item>
  )
}

/* A row of short options where exactly one is chosen */
function Segmented({
  options,
  className,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive.Root>, 'children'> & {
  options: { value: string; label: string }[]
}) {
  return (
    <RadioGroupPrimitive.Root
      className={cn(
        'inline-flex rounded-full bg-card p-1.5 inset-ring-2 inset-ring-outline',
        className,
      )}
      {...props}
    >
      {options.map(({ value, label }) => (
        <RadioGroupPrimitive.Item
          key={value}
          value={value}
          className="min-h-11 flex-1 rounded-full px-5.5 text-base font-extrabold whitespace-nowrap transition-colors hover:text-link data-checked:bg-night-raised data-checked:text-night-foreground data-checked:hover:text-night-foreground"
        >
          {label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem, RadioCard, Segmented }
