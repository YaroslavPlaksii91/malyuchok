import type { CollectionConfig } from 'payload'
import { revalidateCollection } from '@/hooks/revalidate'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  hooks: revalidateCollection('reviews'),
  labels: { singular: 'Відгук', plural: 'Відгуки' },
  admin: {
    useAsTitle: 'authorName',
    defaultColumns: ['authorName', 'rating', 'createdAt'],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'authorName',
      type: 'text',
      required: true,
      label: "Ім'я автора",
    },
    {
      name: 'rating',
      type: 'select',
      required: true,
      label: 'Оцінка',
      defaultValue: '5',
      options: [
        { label: '⭐⭐⭐⭐⭐ 5', value: '5' },
        { label: '⭐⭐⭐⭐ 4', value: '4' },
        { label: '⭐⭐⭐ 3', value: '3' },
        { label: '⭐⭐ 2', value: '2' },
        { label: '⭐ 1', value: '1' },
      ],
    },
    {
      name: 'text',
      type: 'textarea',
      required: true,
      label: 'Текст відгуку',
    },
  ],
  timestamps: true,
}
