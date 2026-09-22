import type { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  labels: { singular: 'Замовлення', plural: 'Замовлення' },
  admin: {
    useAsTitle: 'customerName',
    defaultColumns: ['customerName', 'phone', 'status', 'createdAt'],
    group: 'Продажі',
  },
  access: {
    read: ({ req }) => !!req.user,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'customerName',
      type: 'text',
      required: true,
      label: "Ім'я покупця",
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      label: 'Телефон',
    },
    {
      name: 'comment',
      type: 'textarea',
      label: 'Коментар',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Товари',
      fields: [
        {
          name: 'product',
          type: 'relationship',
          relationTo: 'products',
          required: true,
          label: 'Товар',
        },
        {
          name: 'quantity',
          type: 'number',
          required: true,
          label: 'Кількість',
          min: 1,
          defaultValue: 1,
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      label: 'Статус',
      defaultValue: 'new',
      options: [
        { label: 'Новий', value: 'new' },
        { label: 'В обробці', value: 'processing' },
        { label: 'Виконаний', value: 'completed' },
        { label: 'Скасований', value: 'cancelled' },
      ],
    },
  ],
  timestamps: true,
}
