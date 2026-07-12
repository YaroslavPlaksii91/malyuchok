import type { CollectionConfig } from 'payload'

export const Brands: CollectionConfig = {
  slug: 'brands',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'slug', 'featured'] },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Назва' },
    { name: 'slug', type: 'text', required: true, unique: true, index: true, label: 'Адреса (slug)' },
    { name: 'logo', type: 'upload', relationTo: 'media' as const, label: 'Логотип' },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      label: 'Показувати на головній',
      admin: { description: 'Відображати у стрічці брендів на головній сторінці' },
    },
  ],
}
