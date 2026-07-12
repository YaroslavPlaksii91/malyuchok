'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface Props {
  description?: string | null
  features?: { text: string }[] | null
  characteristics?: { key: string; value: string }[] | null
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border border-border rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="font-bold text-foreground text-sm">{title}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-border">
          {children}
        </div>
      )}
    </div>
  )
}

export function ProductAccordions({ description, features, characteristics }: Props) {
  const hasDescription = description || (features && features.length > 0)
  const hasChars = characteristics && characteristics.length > 0

  return (
    <div className="flex flex-col gap-2">
      {hasDescription && (
        <Accordion title="Опис та особливості" defaultOpen>
          <div className="pt-4 flex flex-col gap-3">
            {description && (
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            )}
            {features && features.length > 0 && (
              <ul className="flex flex-col gap-1.5">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary mt-0.5 shrink-0">✓</span>
                    {f.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Accordion>
      )}

      {hasChars && (
        <Accordion title="Характеристики">
          <div className="pt-4 flex flex-col divide-y divide-border">
            {characteristics!.map((char, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 text-sm">
                <span className="text-muted-foreground">{char.key}</span>
                <span className="font-semibold text-foreground ml-4 text-right">{char.value}</span>
              </div>
            ))}
          </div>
        </Accordion>
      )}

      <Accordion title="Доставка та повернення">
        <div className="pt-4 grid grid-cols-2 gap-4">
          <div className="bg-muted/50 rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Доставка</p>
            <p className="text-sm font-semibold text-foreground">Нова Пошта, Укрпошта</p>
          </div>
          <div className="bg-muted/50 rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Термін</p>
            <p className="text-sm font-semibold text-foreground">1–3 робочих дні</p>
          </div>
          <div className="bg-muted/50 rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Самовивіз</p>
            <p className="text-sm font-semibold text-foreground">Безкоштовно</p>
          </div>
          <div className="bg-muted/50 rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Повернення</p>
            <p className="text-sm font-semibold text-foreground">14 днів</p>
          </div>
        </div>
      </Accordion>
    </div>
  )
}
