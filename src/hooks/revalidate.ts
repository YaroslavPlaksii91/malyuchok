import { revalidateTag } from 'next/cache'
import type { CollectionConfig, CollectionSlug, GlobalConfig, GlobalSlug } from 'payload'

function revalidate(tag: string) {
  try {
    // Expire at once, so the first visitor after an edit already sees it
    revalidateTag(tag, { expire: 0 })
  } catch (err) {
    console.error('[revalidate]', tag, err)
  }
}

export function revalidateCollection(slug: CollectionSlug): NonNullable<CollectionConfig['hooks']> {
  const run = () => revalidate(`collection:${slug}`)
  return {
    afterChange: [run],
    afterDelete: [run],
  }
}

export function revalidateGlobal(slug: GlobalSlug): NonNullable<GlobalConfig['hooks']> {
  return {
    afterChange: [() => revalidate(`global:${slug}`)],
  }
}
