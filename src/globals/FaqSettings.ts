import type { GlobalConfig } from 'payload'
import { revalidateGlobal } from '@/hooks/revalidate'

export const FaqSettings: GlobalConfig = {
  slug: 'faq',
  hooks: revalidateGlobal('faq'),
  label: 'Питання та відповіді',
  fields: [
    {
      name: 'groups',
      type: 'array',
      label: 'Групи',
      labels: { singular: 'Група', plural: 'Групи' },
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Назва групи',
          required: true,
        },
        {
          name: 'items',
          type: 'array',
          label: 'Запитання',
          labels: { singular: 'Запитання', plural: 'Запитання' },
          fields: [
            {
              name: 'question',
              type: 'text',
              label: 'Запитання',
              required: true,
            },
            {
              name: 'answer',
              type: 'textarea',
              label: 'Відповідь',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
