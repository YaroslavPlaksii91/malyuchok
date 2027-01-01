import type { Metadata } from 'next'
import { OrderAccepted } from '@/components/checkout/OrderAccepted'
import { fetchSettings } from '@/lib/site-settings'

export const metadata: Metadata = {
  title: 'Замовлення прийнято',
  robots: { index: false },
}

export default async function ThanksPage() {
  const settings = await fetchSettings()

  return (
    <OrderAccepted
      shop={{
        address: settings?.address,
        workingHours: settings?.workingHours,
        phone: settings?.phone,
      }}
    />
  )
}
