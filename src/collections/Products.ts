import type { CollectionConfig, Condition } from 'payload'
import { revalidateCollection } from '@/hooks/revalidate'
import { slugField } from '@/fields/slug'

const isUsed: Condition = (data) => data?.condition === 'used'

const tidy = ({ value }: { value?: unknown }) =>
  typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : value

export const Products: CollectionConfig = {
  slug: 'products',
  hooks: revalidateCollection('products'),
  labels: { singular: 'Товар', plural: 'Товари' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'price', 'condition', 'availability', 'stock'],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Назва',
    },
    {
      name: 'summary',
      type: 'text',
      maxLength: 80,
      label: 'Короткий підпис',
      admin: {
        placeholder: '60 см, вініл',
        description: {
          en: 'Line under the title on the product card',
          uk: 'Рядок під назвою в картці товару',
        },
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      label: 'Категорія',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      label: 'Ціна (грн)',
      min: 0,
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: 'Фотографії',
    },
    {
      name: 'condition',
      type: 'select',
      label: 'Стан товару',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Новий', value: 'new' },
        { label: 'Вживаний', value: 'used' },
      ],
    },
    {
      name: 'usageNotes',
      type: 'textarea',
      label: 'Як був у користуванні',
      admin: {
        condition: isUsed,
        placeholder: 'Один сезон, зберігався в приміщенні',
      },
    },
    {
      name: 'defects',
      type: 'array',
      label: 'Сліди користування',
      labels: { singular: 'Слід', plural: 'Сліди' },
      admin: {
        condition: isUsed,
        description: {
          en: 'Scratches, wear and anything else the buyer should know',
          uk: 'Подряпини, потертості та інше, що покупець має знати',
        },
      },
      fields: [
        {
          name: 'description',
          type: 'text',
          required: true,
          label: 'Що саме',
          admin: { placeholder: 'Подряпина на рамі' },
        },
        {
          name: 'photo',
          type: 'upload',
          relationTo: 'media',
          label: 'Фото',
        },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Опис',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Особливості',
      labels: { singular: 'Особливість', plural: 'Особливості' },
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
          label: 'Текст',
        },
      ],
    },
    {
      name: 'characteristics',
      type: 'array',
      label: 'Характеристики',
      labels: { singular: 'Характеристику', plural: 'Характеристики' },
      admin: {
        description: {
          en: 'Characteristics listed in the category filters become filter options, so equal values must be written the same way',
          uk: 'Характеристики, вказані в категорії як фільтри, стають кнопками фільтра. Пишіть однакові значення однаково: «60 см», а не «60см».',
        },
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'key',
              type: 'text',
              required: true,
              label: 'Параметр',
              admin: { placeholder: 'Розмір' },
              hooks: { beforeValidate: [tidy] },
            },
            {
              name: 'value',
              type: 'text',
              required: true,
              label: 'Значення',
              admin: { placeholder: '60 см' },
              hooks: { beforeValidate: [tidy] },
            },
          ],
        },
      ],
    },
    slugField('title', 'products'),
    {
      name: 'availability',
      type: 'select',
      required: true,
      defaultValue: 'in_stock',
      label: 'Наявність',
      options: [
        { label: 'В наявності', value: 'in_stock' },
        { label: 'Очікується', value: 'expected' },
      ],
      admin: {
        position: 'sidebar',
        description: {
          en: 'Expected products cannot be ordered on the site',
          uk: 'Товар, що очікується, не можна замовити на сайті',
        },
      },
    },
    {
      name: 'stock',
      type: 'number',
      label: 'Кількість',
      min: 0,
      admin: {
        position: 'sidebar',
        description: {
          en: '0 means expected, empty means unlimited',
          uk: '0 означає «Очікується». Порожнє поле — без обмеження.',
        },
      },
    },
    {
      name: 'isPopular',
      type: 'checkbox',
      label: 'Хіт продажів',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
