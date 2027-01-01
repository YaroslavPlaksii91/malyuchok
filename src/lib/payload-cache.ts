import { unstable_cache } from 'next/cache'
import type {
  CollectionSlug,
  DataFromCollectionSlug,
  DataFromGlobalSlug,
  GlobalSlug,
  PaginatedDocs,
  Payload,
} from 'payload'

const DEPENDENCIES: Partial<Record<CollectionSlug, CollectionSlug[]>> = {
  products: ['categories', 'media'],
  categories: ['media'],
}

export function collectionTag(slug: CollectionSlug): string {
  return `collection:${slug}`
}

export function globalTag(slug: GlobalSlug): string {
  return `global:${slug}`
}

// Pages rendered during the build are thrown away, so it does not need a database
const isBuild = process.env.NEXT_PHASE === 'phase-production-build'

const EMPTY_PAGE: PaginatedDocs<never> = {
  docs: [],
  totalDocs: 0,
  limit: 0,
  totalPages: 0,
  page: 1,
  pagingCounter: 1,
  hasPrevPage: false,
  hasNextPage: false,
}

// Loaded only on a cache miss: starting Payload is the slowest part of a request
async function loadPayload(): Promise<Payload> {
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  return getPayload({ config })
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

export async function find<TSlug extends CollectionSlug>(
  args: FindArgs<TSlug>,
): Promise<PaginatedDocs<DataFromCollectionSlug<TSlug>>> {
  const payload = await loadPayload()
  return (await payload.find(args)) as PaginatedDocs<DataFromCollectionSlug<TSlug>>
}

export async function cachedFind<TSlug extends CollectionSlug>(
  args: FindArgs<TSlug>,
): Promise<PaginatedDocs<DataFromCollectionSlug<TSlug>>> {
  if (isBuild) return EMPTY_PAGE
  const tags = [
    collectionTag(args.collection),
    ...(DEPENDENCIES[args.collection] ?? []).map(collectionTag),
  ]
  return unstable_cache(() => find(args), ['find', JSON.stringify(args)], {
    tags,
    revalidate: false,
  })()
}

export async function cachedFindGlobal<TSlug extends GlobalSlug>(
  args: FindGlobalArgs<TSlug>,
): Promise<DataFromGlobalSlug<TSlug>> {
  if (isBuild) return {} as DataFromGlobalSlug<TSlug>

  const tags = [globalTag(args.slug), collectionTag('media')]
  return unstable_cache(
    async () => {
      const payload = await loadPayload()
      return (await payload.findGlobal(args)) as DataFromGlobalSlug<TSlug>
    },
    ['findGlobal', JSON.stringify(args)],
    { tags, revalidate: false },
  )()
}
