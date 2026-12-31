import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full text-center font-extrabold whitespace-nowrap transition-[color,background-color,box-shadow] duration-200 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5.5",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-glow hover:bg-primary-hover hover:shadow-glow-hover focus-visible:outline-foreground active:bg-primary-active active:shadow-none disabled:bg-disabled disabled:text-disabled-foreground disabled:shadow-none',
        outline:
          'bg-card text-primary-foreground inset-ring-2 inset-ring-outline hover:bg-muted disabled:opacity-50',
        secondary:
          'bg-muted text-primary-foreground hover:bg-muted-hover aria-pressed:bg-night-raised aria-pressed:text-night-foreground disabled:opacity-50',
        cream:
          'bg-night-foreground text-primary-foreground hover:bg-primary-hover disabled:opacity-50',
        night:
          'bg-night-control text-night-foreground hover:bg-night-control-hover disabled:opacity-40',
        ghost: 'text-foreground hover:text-link disabled:opacity-50',
        link: 'rounded-sm text-link underline underline-offset-4 hover:text-foreground disabled:opacity-50',
      },
      size: {
        default: 'min-h-14 gap-2.5 px-8 text-lg',
        sm: 'min-h-12 gap-2 px-5.5 text-base',
        lg: 'min-h-16 gap-3 px-11 text-xl',
        icon: 'size-12.5',
        'icon-sm': 'size-11',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'min-h-11 px-1' }],
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'

  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button }
