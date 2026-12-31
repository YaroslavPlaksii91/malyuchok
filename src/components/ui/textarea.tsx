import * as React from 'react'

import { cn } from '@/lib/utils'
import { fieldBox, fieldFocus } from '@/components/ui/input'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        fieldBox,
        fieldFocus,
        'field-sizing-content min-h-26 px-5 py-4 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
