export function isTrustedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return true

  const host = req.headers.get('host')
  if (!host) return false

  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}
