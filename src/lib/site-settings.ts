import { cachedFindGlobal } from '@/lib/payload-cache'

export async function fetchSettings() {
  try {
    return await cachedFindGlobal({ slug: 'site-settings' })
  } catch {
    return null
  }
}

export interface Requisites {
  legalName: string | null
  taxCode: string | null
  legalAddress: string | null
  address: string | null
  phone: string | null
  email: string | null
}

export async function fetchRequisites(): Promise<Requisites> {
  const settings = await fetchSettings()
  return {
    legalName: settings?.legalName || null,
    taxCode: settings?.taxCode || null,
    legalAddress: settings?.legalAddress || null,
    address: settings?.address || null,
    phone: settings?.phone || null,
    email: settings?.email || null,
  }
}

export function requisiteLines(r: Requisites): string[] {
  return [
    r.legalName,
    r.taxCode && `РНОКПП: ${r.taxCode}`,
    r.legalAddress && `Місце реєстрації та проживання: ${r.legalAddress}`,
    r.address && `Адреса магазину: ${r.address}`,
    r.phone && `Телефон: ${r.phone}`,
    r.email && `Електронна пошта: ${r.email}`,
  ].filter((line): line is string => Boolean(line))
}
