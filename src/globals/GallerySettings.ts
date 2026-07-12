import type { GlobalConfig } from 'payload'

export const GallerySettings: GlobalConfig = {
  slug: 'gallery-settings',
  label: 'Головна — Галерея',
  fields: [
    {
      name: 'images',
      type: 'array',
      label: 'Фотографії',
      minRows: 0,
      maxRows: 9,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Зображення',
        },
      ],
    },
  ],
}
