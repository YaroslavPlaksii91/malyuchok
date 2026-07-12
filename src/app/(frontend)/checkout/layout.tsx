import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Оформлення замовлення',
  description: 'Оформлення замовлення у магазині Малючок.',
  robots: { index: false },
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children
}
