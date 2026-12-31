'use client'

import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { CheckIcon, SearchIcon } from 'lucide-react'

import { cn } from '@/lib/utils'
import { InputGroup } from '@/components/ui/input-group'

const Command = CommandPrimitive
const CommandGroup = CommandPrimitive.Group

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <InputGroup className="mb-2 h-12 px-4">
      <SearchIcon className="text-placeholder" />
      <CommandPrimitive.Input
        className={cn('min-w-0 flex-1 text-base outline-none', className)}
        {...props}
      />
    </InputGroup>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn('max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto', className)}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      className={cn('px-4 py-3 text-base text-muted-foreground', className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn(
        "group flex min-h-11 items-center gap-3 rounded-sm px-4 py-2 text-base font-bold select-none data-selected:bg-option-hover [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
      {...props}
    >
      {children}
      <CheckIcon className="ml-auto opacity-0 group-data-[checked=true]:opacity-100" />
    </CommandPrimitive.Item>
  )
}

export { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem }
