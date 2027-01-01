'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export function CopyPhoneButton({ phone }: { phone: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <Button
      variant="night"
      size="icon"
      aria-label={copied ? 'Номер скопійовано' : 'Скопіювати номер'}
      onClick={() => navigator.clipboard.writeText(phone).then(() => setCopied(true))}
    >
      {copied ? <Check className="text-primary" /> : <Copy />}
    </Button>
  )
}
