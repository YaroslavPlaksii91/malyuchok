import type { CollectionConfig } from 'payload'
import { revalidateCollection } from '@/hooks/revalidate'
import { slugField } from '@/fields/slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  hooks: revalidateCollection('categories'),
  labels: { singular: 'Категорія', plural: 'Категорії' },
  orderable: true,
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'slug'] },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Назва' },
    slugField('name', 'categories'),
    { name: 'description', type: 'textarea', label: 'Опис' },
    { name: 'image', type: 'upload', relationTo: 'media' as const, label: 'Зображення' },
    {
      name: 'filters',
      type: 'text',
      hasMany: true,
      label: 'Фільтри',
      admin: {
        placeholder: 'Розмір',
        description: {
          en: 'Names of the characteristics that products of this category can be filtered by',
          uk: 'Назви характеристик, за якими можна фільтрувати товари цієї категорії. Після кожної натискайте Enter.',
        },
      },
    },
  ],
}
