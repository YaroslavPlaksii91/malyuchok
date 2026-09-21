import type { TextField } from 'payload'
import { slugify } from '@/lib/slug'

export function slugField(sourceField: string): TextField {
  return {
    name: 'slug',
    type: 'text',
    unique: true,
    index: true,
    label: 'Адреса (slug)',
    admin: { placeholder: 'заповниться автоматично з назви' },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          const source = typeof data?.[sourceField] === 'string' ? data[sourceField] : ''
          const raw = typeof value === 'string' && value.trim() ? value : source
          return slugify(raw)
        },
      ],
    },
    validate: (value) => (value ? true : 'Не вдалося сформувати адресу — вкажіть її вручну'),
  }
}
