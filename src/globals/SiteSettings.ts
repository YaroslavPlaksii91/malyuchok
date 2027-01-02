import type { GlobalConfig } from 'payload'
import { revalidateGlobal } from '@/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  hooks: revalidateGlobal('site-settings'),
  label: 'Контактні дані',
  fields: [
    {
      name: 'phone',
      type: 'text',
      label: 'Телефон',
    },
    {
      name: 'address',
      type: 'text',
      label: 'Фактична адреса магазину',
    },
    {
      name: 'email',
      type: 'email',
      label: 'Електронна пошта',
    },
    {
      name: 'legalName',
      type: 'text',
      label: "ФОП (прізвище, ім'я, по батькові)",
    },
    {
      name: 'taxCode',
      type: 'text',
      label: 'РНОКПП',
    },
    {
      name: 'legalAddress',
      type: 'text',
      label: 'Місце реєстрації та фактичного проживання ФОП',
    },
    {
      name: 'workingHours',
      type: 'text',
      label: 'Графік роботи',
    },
    {
      name: 'shopPhoto',
      type: 'upload',
      relationTo: 'media',
      label: 'Фото магазину',
      admin: {
        description: {
          en: 'Landscape photo, at least 1600 px wide. Shown on the home page, contacts and in checkout',
          uk: 'Горизонтальне фото, від 1600 пікселів завширшки. Показується на головній, у контактах і в кошику біля самовивозу.',
        },
      },
    },
    {
      name: 'instagram',
      type: 'text',
      label: 'Instagram URL',
    },
    {
      name: 'facebook',
      type: 'text',
      label: 'Facebook URL',
    },
    {
      name: 'tiktok',
      type: 'text',
      label: 'TikTok URL',
    },
    {
      name: 'ogImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Картинка для соцмереж (рекомендовано 1200×630)',
    },
  ],
}
