import React from 'react'
import { Nunito, Manrope } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { openGraph } from '@/lib/metadata'
import type { Metadata } from 'next'
import './styles.css'

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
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
    <html lang="uk" className={`${nunito.variable} ${manrope.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
