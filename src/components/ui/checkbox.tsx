'use client'

import * as React from 'react'
import { Checkbox as CheckboxPrimitive } from 'radix-ui'
import { CheckIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        'relative grid size-6 shrink-0 place-content-center rounded-[0.4375rem] bg-card inset-ring-2 inset-ring-input transition-colors after:absolute after:-inset-2.5 hover:inset-ring-input-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:inset-ring-destructive data-checked:bg-night-raised data-checked:text-night-foreground data-checked:inset-ring-night-raised',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        <CheckIcon className="size-4" strokeWidth={3.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
