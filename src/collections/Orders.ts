import type { CollectionBeforeChangeHook, CollectionConfig, Condition } from 'payload'
import type { Order, Product } from '@/payload-types'

const isShipped: Condition = (data) => data?.delivery === 'nova_poshta'

/* Title and price are copied from the product, so later product changes never alter an order */
const fillItemsAndTotal: CollectionBeforeChangeHook<Order> = async ({ data, originalDoc, req }) => {
  if (!data.items) return data

  const previous = new Map(originalDoc?.items?.map((item) => [item.id, item]))
  const items = await Promise.all(
    data.items.map(async (item) => {
      const id = typeof item.product === 'object' ? item.product?.id : item.product
      const old = previous.get(item.id)
      const oldId = typeof old?.product === 'object' ? old.product?.id : old?.product
      const replaced = old !== undefined && id != null && oldId !== id
      if (id == null || (item.title && item.price != null && !replaced)) return item

      const product: Pick<Product, 'title' | 'price'> = await req.payload.findByID({
        collection: 'products',
        id,
        select: { title: true, price: true },
        depth: 0,
        req,
      })
      return {
        ...item,
        title: replaced ? product.title : item.title || product.title,
        price: replaced ? product.price : (item.price ?? product.price),
      }
    }),
  )
  const total = items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0)
  return { ...data, items, total }
}

export const Orders: CollectionConfig = {
  slug: 'orders',
  labels: { singular: 'Замовлення', plural: 'Замовлення' },
  admin: {
    useAsTitle: 'customerName',
    defaultColumns: ['customerName', 'phone', 'total', 'delivery', 'status', 'createdAt'],
    group: 'Продажі',
  },
  access: {
    read: ({ req }) => !!req.user,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  hooks: { beforeChange: [fillItemsAndTotal] },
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
      name: 'delivery',
      type: 'select',
      required: true,
      defaultValue: 'nova_poshta',
      label: 'Доставка',
      options: [
        { label: 'Нова пошта', value: 'nova_poshta' },
        { label: 'Самовивіз', value: 'pickup' },
      ],
    },
    {
      type: 'row',
      admin: { condition: isShipped },
      fields: [
        {
          name: 'city',
          type: 'text',
          label: 'Місто',
        },
        {
          name: 'branch',
          type: 'text',
          label: 'Відділення',
        },
      ],
    },
    {
      name: 'comment',
      type: 'textarea',
      label: 'Коментар покупця',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Товари',
      labels: { singular: 'Товар', plural: 'Товари' },
      admin: {
        description: {
          en: 'An empty title and price are filled from the product on save',
          uk: 'Порожні назва й ціна заповняться з товару після збереження',
        },
      },
      fields: [
        {
          name: 'product',
          type: 'relationship',
          relationTo: 'products',
          label: 'Товар',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Назва на момент замовлення',
            },
            {
              name: 'price',
              type: 'number',
              label: 'Ціна (грн)',
              min: 0,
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
      admin: { position: 'sidebar' },
    },
    {
      name: 'total',
      type: 'number',
      label: 'Сума (грн)',
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
  timestamps: true,
}
