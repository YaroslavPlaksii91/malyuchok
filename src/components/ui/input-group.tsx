import * as React from 'react'

import { cn } from '@/lib/utils'
import { fieldBox } from '@/components/ui/input'

/* A field with a prefix or an icon. A label, so a click on the prefix focuses the input */
function InputGroup({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      className={cn(
        fieldBox,
        "flex h-15 cursor-text items-center gap-2.5 px-5 focus-within:inset-ring-[2.5px] focus-within:inset-ring-input-foreground has-aria-invalid:inset-ring-2 has-aria-invalid:inset-ring-destructive [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5.5",
        className,
      )}
      {...props}
    />
  )
}

function InputGroupInput({ className, ...props }: React.ComponentProps<'input'>) {
  return <input className={cn('min-w-0 flex-1 outline-none', className)} {...props} />
}

export { InputGroup, InputGroupInput }
