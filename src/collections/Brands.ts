import type { CollectionConfig } from 'payload'
import { revalidateCollection } from '@/hooks/revalidate'
import { slugField } from '@/fields/slug'

export const Brands: CollectionConfig = {
  slug: 'brands',
  hooks: revalidateCollection('brands'),
  labels: { singular: 'Бренд', plural: 'Бренди' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'slug', 'featured'] },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Назва' },
    slugField('name'),
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      label: 'Показувати на головній',
      admin: { description: 'Відображати у стрічці брендів на головній сторінці' },
    },
  ],
}
