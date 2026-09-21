import type { GlobalConfig } from 'payload'
import { revalidateGlobal } from '@/hooks/revalidate'

export const WhyUsSection: GlobalConfig = {
  slug: 'why-us-section',
  hooks: revalidateGlobal('why-us-section'),
  label: 'Головна — Чому ми',
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Надпис над заголовком',
      defaultValue: 'Чому ми',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Заголовок',
      defaultValue: 'Ваша довіра — наш пріоритет',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Картки',
      labels: { singular: 'Картка', plural: 'Картки' },
      maxRows: 4,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'icon',
              type: 'select',
              label: 'Іконка',
              required: true,
              defaultValue: 'shield',
              options: [
                { label: 'Щит', value: 'shield' },
                { label: 'Галочка', value: 'badge' },
                { label: 'Вантажівка', value: 'truck' },
                { label: 'Нагорода', value: 'award' },
                { label: 'Серце', value: 'heart' },
                { label: 'Зірка', value: 'star' },
                { label: 'Подарунок', value: 'gift' },
                { label: 'Телефон', value: 'phone' },
              ],
            },
            {
              name: 'color',
              type: 'select',
              label: 'Колір',
              required: true,
              defaultValue: 'green',
              options: [
                { label: 'Зелений', value: 'green' },
                { label: 'Синій', value: 'blue' },
                { label: 'Персиковий', value: 'peach' },
                { label: 'Рожевий', value: 'pink' },
              ],
            },
          ],
        },
        {
          name: 'title',
          type: 'text',
          label: 'Назва',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Опис',
          required: true,
        },
      ],
    },
  ],
}
