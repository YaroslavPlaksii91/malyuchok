import type { CollectionConfig } from 'payload'
import { revalidateCollection } from '@/hooks/revalidate'

export const Categories: CollectionConfig = {
  slug: 'categories',
  hooks: revalidateCollection('categories'),
  labels: { singular: 'Категорія', plural: 'Категорії' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'slug', 'order'] },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Назва' },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'Адреса (slug)',
      admin: { description: 'URL-адреса, наприклад: strollers' },
    },
    { name: 'description', type: 'textarea', label: 'Опис' },
    { name: 'image', type: 'upload', relationTo: 'media' as const, label: 'Зображення' },
    { name: 'order', type: 'number', defaultValue: 0, label: 'Порядок сортування' },
  ],
}
