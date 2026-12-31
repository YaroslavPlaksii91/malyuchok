import type { CollectionConfig } from 'payload'
import { revalidateCollection } from '@/hooks/revalidate'
import { altFromFilename } from '@/lib/alt'

export const Media: CollectionConfig = {
  slug: 'media',
  hooks: {
    ...revalidateCollection('media'),
    beforeChange: [
      ({ data }) => {
        if (!data.alt?.trim() && typeof data.filename === 'string')
          data.alt = altFromFilename(data.filename)
        return data
      },
    ],
  },
  labels: { singular: 'Медіафайл', plural: 'Медіафайли' },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Альтернативний текст',
      admin: { placeholder: 'заповниться автоматично з назви файлу' },
    },
  ],
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  },
}
