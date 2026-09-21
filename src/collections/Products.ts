import type { CollectionConfig } from 'payload'
import { revalidateCollection } from '@/hooks/revalidate'

export const PRODUCT_CATEGORIES = [
  { label: 'Коляски', value: 'strollers' },
  { label: 'Велосипеди', value: 'bicycles' },
  { label: 'Автокрісла', value: 'car-seats' },
  { label: 'Самокати', value: 'scooters' },
  { label: 'Біговели', value: 'balance-bikes' },
  { label: 'Електромашинки', value: 'electric-cars' },
  { label: 'Байки', value: 'bikes' },
]

export const Products: CollectionConfig = {
  slug: 'products',
  hooks: revalidateCollection('products'),
  labels: { singular: 'Товар', plural: 'Товари' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'brand', 'price', 'condition', 'isPopular', 'inStock'],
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
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      label: 'Категорія',
    },
    {
      name: 'brand',
      type: 'relationship',
      relationTo: 'brands',
      label: 'Бренд',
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
      name: 'description',
      type: 'textarea',
      label: 'Опис',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Особливості',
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
      fields: [
        {
          name: 'key',
          type: 'text',
          required: true,
          label: 'Параметр',
        },
        {
          name: 'value',
          type: 'text',
          required: true,
          label: 'Значення',
        },
      ],
    },
    {
      name: 'ageRange',
      type: 'text',
      label: 'Вік (діапазон)',
    },
    {
      name: 'stock',
      type: 'number',
      label: 'Залишок на складі',
      min: 0,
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
      name: 'isPopular',
      type: 'checkbox',
      label: 'Хіт продажів',
      defaultValue: false,
    },
    {
      name: 'inStock',
      type: 'checkbox',
      label: 'В наявності',
      defaultValue: true,
    },
  ],
}
