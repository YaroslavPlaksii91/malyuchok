import type { PayloadRequest, TextField } from 'payload'
import { slugify } from '@/lib/slug'

type SluggedCollection = 'products' | 'categories'

async function freeSlug(
  base: string,
  collection: SluggedCollection,
  ownId: number | undefined,
  req: PayloadRequest,
): Promise<string> {
  const { docs } = await req.payload.find({
    collection,
    where: { slug: { like: base } },
    select: { slug: true },
    depth: 0,
    pagination: false,
    req,
  })
  const taken = new Set(docs.filter((doc) => doc.id !== ownId).map((doc) => doc.slug))
  if (!taken.has(base)) return base
  let n = 2
  while (taken.has(`${base}-${n}`)) n += 1
  return `${base}-${n}`
}

export function slugField(sourceField: string, collection: SluggedCollection): TextField {
  return {
    name: 'slug',
    type: 'text',
    unique: true,
    index: true,
    label: 'Адреса сторінки',
    admin: {
      placeholder: 'заповниться автоматично з назви',
      position: 'sidebar',
    },
    hooks: {
      beforeValidate: [
        async ({ value, data, originalDoc, req }) => {
          if (typeof value === 'string' && value.trim()) return slugify(value)
          const source = data?.[sourceField]
          const base = typeof source === 'string' ? slugify(source) : ''
          return base && freeSlug(base, collection, originalDoc?.id, req)
        },
      ],
    },
    validate: (value) => (value ? true : 'Не вдалося сформувати адресу, вкажіть її вручну'),
  }
}
