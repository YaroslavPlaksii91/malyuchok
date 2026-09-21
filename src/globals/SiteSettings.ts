import type { GlobalConfig } from 'payload'
import { revalidateGlobal } from '@/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  hooks: revalidateGlobal('site-settings'),
  label: 'Налаштування сайту',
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
  ],
}
