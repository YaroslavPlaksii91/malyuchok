import type { Metadata } from 'next'
import { Checkout } from '@/components/checkout/Checkout'
import { PageHead } from '@/components/layout/PageHead'
import { PageSheet } from '@/components/layout/PageSheet'
import { fetchSettings } from '@/lib/site-settings'

export const metadata: Metadata = {
  title: 'Ваше замовлення',
  robots: { index: false },
}

export default async function CartPage() {
  const settings = await fetchSettings()

  return (
    <>
      <PageHead title="Ваше замовлення" back={{ href: '/catalog', label: 'Продовжити покупки' }} />
      <PageSheet>
        <Checkout
          shop={{
            address: settings?.address,
            workingHours: settings?.workingHours,
            photo: settings?.shopPhoto,
          }}
        />
      </PageSheet>
    </>
  )
}
