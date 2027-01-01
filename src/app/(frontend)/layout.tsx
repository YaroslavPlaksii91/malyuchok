import React from 'react'
import { Nunito, Philosopher } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { openGraph } from '@/lib/metadata'
import type { Metadata, Viewport } from 'next'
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

export const viewport: Viewport = { themeColor: '#111a27' }

export async function generateMetadata(): Promise<Metadata> {
  const og = await openGraph()
  return {
    title: {
      default: 'Малючок — дитячий магазин',
      template: `%s — ${SITE_NAME}`,
    },
    description: 'Найкращі дитячі товари: коляски, велосипеди, самокати, автокрісла та ще більше.',
    metadataBase: new URL(SITE_URL),
    openGraph: og,
    twitter: { card: og.images ? 'summary_large_image' : 'summary' },
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="uk" className={`${nunito.variable} ${philosopher.variable}`}>
      <body className="group/page">
        <Header />
        <div className="bg-night">
          <main className="rounded-t-4xl bg-background pb-12 has-[.page-sheet]:rounded-none has-[.page-sheet]:bg-transparent has-[.page-sheet]:pb-0">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  )
}
