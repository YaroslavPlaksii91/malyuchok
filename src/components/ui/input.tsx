import * as React from 'react'

import { cn } from '@/lib/utils'

/* Shared by every control that looks like a text field */
const fieldBox =
  'w-full min-w-0 rounded-lg bg-card text-lg font-bold text-input-foreground inset-ring-[1.5px] inset-ring-input transition-shadow duration-200 hover:inset-ring-input-foreground'
const fieldFocus =
  'outline-none focus-visible:inset-ring-[2.5px] focus-visible:inset-ring-input-foreground aria-invalid:inset-ring-2 aria-invalid:inset-ring-destructive'

function Input({ className, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      className={cn(
        fieldBox,
        fieldFocus,
        'h-15 px-5 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Input, fieldBox, fieldFocus }
