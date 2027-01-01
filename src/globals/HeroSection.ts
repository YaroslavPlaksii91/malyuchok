import type { GlobalConfig } from 'payload'
import { revalidateGlobal } from '@/hooks/revalidate'

export const HeroSection: GlobalConfig = {
  slug: 'hero-section',
  hooks: revalidateGlobal('hero-section'),
  label: 'Головна — Hero',
  fields: [
    {
      name: 'badge',
      type: 'text',
      label: 'Бейдж (напис зверху)',
      defaultValue: '🧡 Улюблений магазин 500+ родин',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Заголовок',
      required: true,
      defaultValue: 'Все для вашої дитини',
    },
    {
      name: 'subheading',
      type: 'textarea',
      label: 'Підзаголовок',
      defaultValue:
        'Преміальні коляски, автокрісла, велосипеди, самокати та електромобілі — безпека і якість для кожного віку.',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Фонове зображення',
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Показники',
      labels: { singular: 'Показник', plural: 'Показники' },
      admin: {
        description: {
          en: 'For example "500+" / "Customers"',
          uk: 'Наприклад: «500+» / «Клієнтів»',
        },
      },
      maxRows: 3,
      fields: [
        {
          name: 'value',
          type: 'text',
          label: 'Значення (жирний текст)',
          required: true,
          admin: { placeholder: '500+' },
        },
        {
          name: 'label',
          type: 'text',
          label: 'Підпис під значенням (стандартний текст)',
          required: true,
          admin: { placeholder: 'Клієнтів' },
        },
      ],
    },
  ],
}
