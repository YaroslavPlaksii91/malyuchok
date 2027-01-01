import type { EmailAdapter } from 'payload'
import { escapeHtml, notifyTelegram } from '@/lib/telegram'

/* The store has no mail service: the only message Payload sends is the password reset link */
export const telegramEmailAdapter: EmailAdapter<void> = () => ({
  name: 'telegram',
  defaultFromAddress: '',
  defaultFromName: '',
  sendEmail: ({ subject, html }) =>
    notifyTelegram(`<b>${escapeHtml(subject ?? '')}</b>\n\n${String(html ?? '')}`),
})
