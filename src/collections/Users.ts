import type { CollectionConfig } from 'payload'
import { isSuperAdmin } from '@/lib/access'
import { SITE_URL } from '@/lib/site'
import { escapeHtml } from '@/lib/telegram'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Користувач', plural: 'Користувачі' },
  admin: {
    useAsTitle: 'email',
  },
  auth: {
    cookies: {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
    },
    forgotPassword: {
      minRequestInterval: 60_000,
      generateEmailSubject: () => '\u{1F511} Новий пароль для адмінки',
      generateEmailHTML: ({ token, user } = {}) =>
        [
          `Акаунт: ${escapeHtml(user?.email ?? '')}`,
          '',
          `${SITE_URL}/admin/reset/${token}`,
          '',
          'Посилання діє годину. Якщо пароль ніхто з вас не змінював, не відкривайте його.',
        ].join('\n'),
    },
  },
  access: {
    create: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
    unlock: ({ req }) => isSuperAdmin(req.user),
    read: ({ req }) => {
      if (isSuperAdmin(req.user)) return true
      if (!req.user) return false
      return { id: { equals: req.user.id } }
    },
    update: ({ req }) => {
      if (isSuperAdmin(req.user)) return true
      if (!req.user) return false
      return { id: { equals: req.user.id } }
    },
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      label: 'Роль',
      options: [
        { label: 'Супер адмін', value: 'superadmin' },
        { label: 'Адмін', value: 'admin' },
      ],
      access: {
        create: ({ req }) => isSuperAdmin(req.user),
        update: ({ req }) => isSuperAdmin(req.user),
      },
      hooks: {
        beforeChange: [
          ({ operation, req, value }) => {
            if (operation !== 'create' || value) return value
            return req.user ? 'admin' : 'superadmin'
          },
        ],
      },
    },
  ],
}
