import type { GlobalConfig } from 'payload'

export const AboutSettings: GlobalConfig = {
  slug: 'about-settings',
  label: 'Про нас',
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Головне фото',
    },
  ],
}
