import type { GlobalConfig } from 'payload'
import { revalidateGlobal } from '@/hooks/revalidate'

export const AboutSettings: GlobalConfig = {
  slug: 'about-settings',
  hooks: revalidateGlobal('about-settings'),
  label: 'Про нас',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Головний блок',
          fields: [
            {
              name: 'heading',
              type: 'text',
              label: 'Заголовок',
              defaultValue: 'Магазин, якому довіряють батьки',
            },
            {
              name: 'intro',
              type: 'textarea',
              label: 'Текст під заголовком',
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Головне фото',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'badgeValue',
                  type: 'text',
                  label: 'Бейдж на фото — значення',
                  admin: { placeholder: '500+' },
                },
                {
                  name: 'badgeLabel',
                  type: 'text',
                  label: 'Бейдж на фото — підпис',
                  admin: { placeholder: 'задоволених сімей' },
                },
              ],
            },
          ],
        },
        {
          label: 'Цитата та показники',
          fields: [
            {
              name: 'quote',
              type: 'textarea',
              label: 'Цитата',
            },
            {
              name: 'quoteHighlight',
              type: 'text',
              label: 'Фрагмент цитати, який виділити кольором',
            },
            {
              name: 'stats',
              type: 'array',
              label: 'Показники',
              labels: { singular: 'Показник', plural: 'Показники' },
              maxRows: 4,
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'value',
                      type: 'text',
                      label: 'Значення',
                      required: true,
                      admin: { placeholder: '500+' },
                    },
                    {
                      name: 'label',
                      type: 'text',
                      label: 'Підпис',
                      required: true,
                      admin: { placeholder: 'Задоволених сімей' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Місія',
          fields: [
            {
              name: 'missionHeading',
              type: 'text',
              label: 'Заголовок',
              defaultValue: 'Наша місія',
            },
            {
              name: 'missionText',
              type: 'textarea',
              label: 'Текст',
            },
            {
              name: 'missionPoints',
              type: 'array',
              label: 'Пункти',
              labels: { singular: 'Пункт', plural: 'Пункти' },
              maxRows: 6,
              fields: [
                {
                  name: 'text',
                  type: 'text',
                  label: 'Текст',
                  required: true,
                },
              ],
            },
            {
              name: 'missionImages',
              type: 'array',
              label: 'Фото (до 3)',
              labels: { singular: 'Фото', plural: 'Фото' },
              maxRows: 3,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Зображення',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Принципи',
          fields: [
            {
              name: 'valuesHeading',
              type: 'text',
              label: 'Заголовок',
              defaultValue: 'Чому нам довіряють',
            },
            {
              name: 'values',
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
                        { label: 'Зірка', value: 'star' },
                        { label: 'Вантажівка', value: 'truck' },
                        { label: 'Турбота', value: 'heart' },
                        { label: 'Галочка', value: 'badge' },
                        { label: 'Нагорода', value: 'award' },
                      ],
                    },
                    {
                      name: 'title',
                      type: 'text',
                      label: 'Назва',
                      required: true,
                    },
                  ],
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
        },
      ],
    },
  ],
}
