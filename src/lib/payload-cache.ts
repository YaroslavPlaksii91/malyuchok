import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import type {
  CollectionSlug,
  DataFromCollectionSlug,
  DataFromGlobalSlug,
  GlobalSlug,
  PaginatedDocs,
  Payload,
} from 'payload'
import config from '@payload-config'

const DEPENDENCIES: Partial<Record<CollectionSlug, CollectionSlug[]>> = {
  products: ['categories', 'brands', 'media'],
  categories: ['media'],
  brands: ['media'],
  reviews: ['products'],
}

export function collectionTag(slug: CollectionSlug): string {
  return `collection:${slug}`
}

export function globalTag(slug: GlobalSlug): string {
  return `global:${slug}`
}

type FindArgs<TSlug extends CollectionSlug> = Omit<Parameters<Payload['find']>[0], 'collection'> & {
  collection: TSlug
}

type FindGlobalArgs<TSlug extends GlobalSlug> = Omit<
  Parameters<Payload['findGlobal']>[0],
  'slug'
> & {
  slug: TSlug
}

export function cachedFind<TSlug extends CollectionSlug>(
  args: FindArgs<TSlug>,
): Promise<PaginatedDocs<DataFromCollectionSlug<TSlug>>> {
  const tags = [
    collectionTag(args.collection),
    ...(DEPENDENCIES[args.collection] ?? []).map(collectionTag),
  ]
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      return (await payload.find(args)) as PaginatedDocs<DataFromCollectionSlug<TSlug>>
    },
    ['find', JSON.stringify(args)],
    { tags, revalidate: 3600 },
  )()
}

export function cachedFindGlobal<TSlug extends GlobalSlug>(
  args: FindGlobalArgs<TSlug>,
): Promise<DataFromGlobalSlug<TSlug>> {
  const tags = [globalTag(args.slug), collectionTag('media')]
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      return (await payload.findGlobal(args)) as DataFromGlobalSlug<TSlug>
    },
    ['findGlobal', JSON.stringify(args)],
    { tags, revalidate: 3600 },
  )()
}
