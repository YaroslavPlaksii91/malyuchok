'use client'

import type { ControlProps } from '@/components/ui/field'
import { InputGroup, InputGroupInput } from '@/components/ui/input-group'
import { PHONE_PREFIX, phoneDigits, formatPhoneDigits } from '@/lib/phone'

interface Props extends ControlProps {
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
}

export function PhoneInput({ value, onChange, ...props }: Props) {
  return (
    <InputGroup>
      <span>{PHONE_PREFIX}</span>
      <InputGroupInput
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder="__ ___ __ __"
        value={formatPhoneDigits(phoneDigits(value))}
        onChange={(event) => onChange(PHONE_PREFIX + phoneDigits(event.target.value))}
        {...props}
      />
    </InputGroup>
  )
}
