export const PHONE_PREFIX = '+380'
export const PHONE_ERROR = 'Введіть коректний номер'

export function phoneDigits(input: string): string {
  let digits = input.replace(/\D/g, '')
  if (digits.startsWith('380')) digits = digits.slice(3)
  else if (digits.startsWith('80') && digits.length >= 11) digits = digits.slice(2)
  else if (digits.startsWith('0') && digits.length >= 10) digits = digits.slice(1)
  return digits.slice(0, 9)
}

export function formatPhoneDigits(digits: string): string {
  const parts = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)]
  return parts.filter(Boolean).join(' ')
}

export function normalizeUaPhone(input: string): string | null {
  let digits = input.replace(/\D/g, '')
  if (digits.length === 10 && digits.startsWith('0')) digits = `38${digits}`
  else if (digits.length === 11 && digits.startsWith('80')) digits = `3${digits}`
  return /^380[3-9]\d{8}$/.test(digits) ? `+${digits}` : null
}

export function phoneHref(phone: string): string {
  return `tel:${normalizeUaPhone(phone) ?? phone.replace(/[^+\d]/g, '')}`
}

export function formatPhone(phone: string): string {
  return `${PHONE_PREFIX} ${formatPhoneDigits(phoneDigits(phone))}`
}
