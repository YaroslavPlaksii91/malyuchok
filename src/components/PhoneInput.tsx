'use client'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
import { PHONE_PREFIX, phoneDigits, formatPhoneDigits } from '@/lib/phone'

type Props = {
  id?: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  invalid?: boolean
  describedBy?: string
  className?: string
}

export function PhoneInput({
  id,
  value,
  onChange,
  onBlur,
  invalid,
  describedBy,
  className,
}: Props) {
  const digits = phoneDigits(value)

  return (
    <InputGroup className={className}>
      <InputGroupAddon>
        <InputGroupText className="font-semibold text-foreground">{PHONE_PREFIX}</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={formatPhoneDigits(digits)}
        onChange={(e) => onChange(PHONE_PREFIX + phoneDigits(e.target.value))}
        onBlur={onBlur}
        placeholder="67 123 45 67"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className="pl-1"
      />
    </InputGroup>
  )
}
