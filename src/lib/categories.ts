import { cachedFind } from '@/lib/payload-cache'

export interface CategoryLink {
  name: string
  slug: string
  image?: string
}

export async function fetchCategories(): Promise<CategoryLink[]> {
  const { docs } = await cachedFind({
    collection: 'categories',
    sort: '_order',
    pagination: false,
    depth: 1,
  })
  return docs.flatMap(({ name, slug, image }) =>
    slug ? [{ name, slug, image: (typeof image === 'object' && image?.url) || undefined }] : [],
  )
}
