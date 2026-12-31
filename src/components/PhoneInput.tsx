'use client'

import { InputGroup, InputGroupInput } from '@/components/ui/input-group'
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
      <span>{PHONE_PREFIX}</span>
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
      />
    </InputGroup>
  )
}
