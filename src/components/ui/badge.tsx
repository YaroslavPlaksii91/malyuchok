import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit items-center rounded-full px-3.5 py-1 text-xs font-extrabold whitespace-nowrap',
  {
    variants: {
      variant: {
        new: 'bg-success text-success-foreground',
        used: 'bg-warning text-warning-foreground',
        expected: 'bg-night-raised text-night-foreground',
      },
    },
  },
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<'span'> & Required<VariantProps<typeof badgeVariants>>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge }
