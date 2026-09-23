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
      label: 'Адреса',
    },
    {
      name: 'email',
      type: 'email',
      label: 'Електронна пошта',
    },
    {
      name: 'legalName',
      type: 'text',
      label: 'Юридична назва (ФОП ПІБ або назва ТОВ)',
    },
    {
      name: 'taxCode',
      type: 'text',
      label: 'Ідентифікаційний код (РНОКПП або ЄДРПОУ)',
    },
    {
      name: 'workingHours',
      type: 'text',
      label: 'Графік роботи',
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
