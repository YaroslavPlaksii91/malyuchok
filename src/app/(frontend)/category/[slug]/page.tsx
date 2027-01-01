import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CatalogPage } from '@/components/catalog/CatalogPage'
import { openGraph } from '@/lib/metadata'
import { cachedFind } from '@/lib/payload-cache'

interface Props {
  params: Promise<{ slug: string }>
}

// Category pages are rendered on the first visit and cached
export const generateStaticParams = () => []

async function fetchCategory({ params }: Props) {
  const { slug } = await params
  const { docs } = await cachedFind({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  return docs[0]
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const category = await fetchCategory(props)
  if (!category) return {}
  const url = `/category/${category.slug}`
  const description = category.description ?? undefined
  return {
    title: category.name,
    description,
    alternates: { canonical: url },
    openGraph: await openGraph({ title: category.name, description, url }),
  }
}

export default async function Page(props: Props) {
  const category = await fetchCategory(props)
  if (!category) notFound()
  return <CatalogPage category={category} />
}
