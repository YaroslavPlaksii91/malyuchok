import { cachedFindGlobal } from '@/lib/payload-cache'

export async function fetchSettings() {
  try {
    return await cachedFindGlobal({ slug: 'site-settings' })
  } catch {
    return null
  }
}
