import React from 'react'
import { Nunito, Philosopher } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { openGraph } from '@/lib/metadata'
import type { Metadata } from 'next'
import './styles.css'

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-nunito',
})

const philosopher = Philosopher({
  subsets: ['latin', 'cyrillic'],
  weight: '700',
  variable: '--font-philosopher',
})

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const og = await openGraph()
  return {
    title: {
      default: 'Малючок — дитячий магазин',
      template: `%s — ${SITE_NAME}`,
    },
    description: 'Найкращі дитячі товари: коляски, велосипеди, самокати, автокрісла та ще більше.',
    metadataBase: new URL(SITE_URL),
    icons: {
      icon: '/icon.png',
      apple: '/icon.png',
    },
    openGraph: og,
    twitter: { card: og.images ? 'summary_large_image' : 'summary' },
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="uk" className={`${nunito.variable} ${philosopher.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
