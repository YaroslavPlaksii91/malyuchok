export function isSuperAdmin(user: unknown): boolean {
  if (!user || typeof user !== 'object') return false
  return (user as { role?: unknown }).role === 'superadmin'
}
