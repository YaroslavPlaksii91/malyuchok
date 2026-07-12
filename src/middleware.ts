import { NextRequest, NextResponse } from 'next/server'

interface RateLimitEntry {
  count: number
  resetAt: number
}

const store = new Map<string, RateLimitEntry>()

const LIMITS: Record<string, { max: number; windowMs: number }> = {
  '/api/contact': { max: 5, windowMs: 60 * 60 * 1000 }, // 5 per hour
  '/api/submit-order': { max: 10, windowMs: 60 * 60 * 1000 }, // 10 per hour
  '/api/nova-poshta': { max: 60, windowMs: 60 * 1000 }, // 60 per hour
}

function getIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

function isRateLimited(ip: string, path: string): boolean {
  const limit = LIMITS[path]
  if (!limit) return false

  const key = `${ip}:${path}`
  const now = Date.now()
  const entry = store.get(key)

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + limit.windowMs })
    return false
  }

  if (entry.count >= limit.max) return true

  entry.count++
  return false
}

let lastCleanup = Date.now()
function cleanup() {
  const now = Date.now()
  if (now - lastCleanup < 15 * 60 * 1000) return
  lastCleanup = now
  for (const [key, entry] of store.entries()) {
    if (now > entry.resetAt) store.delete(key)
  }
}

export function middleware(req: NextRequest) {
  cleanup()

  const path = req.nextUrl.pathname
  const ip = getIp(req)

  if (isRateLimited(ip, path)) {
    return NextResponse.json({ error: 'Забагато запитів. Спробуйте пізніше.' }, { status: 429 })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/contact', '/api/submit-order', '/api/nova-poshta'],
}
