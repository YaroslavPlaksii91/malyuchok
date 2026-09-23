import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Обране',
  description: 'Збережені товари у вашому списку бажань.',
  robots: { index: false, follow: true },
}

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children
}
