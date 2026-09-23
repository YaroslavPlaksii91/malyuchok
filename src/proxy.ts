import { NextRequest, NextResponse } from 'next/server'
import { frontendCsp, adminCsp, apiCsp } from '@/lib/csp'

interface RateLimitEntry {
  count: number
  resetAt: number
}

const store = new Map<string, RateLimitEntry>()

const LIMITS: Record<string, { max: number; windowMs: number }> = {
  '/api/contact': { max: 5, windowMs: 60 * 60 * 1000 },
  '/api/submit-order': { max: 10, windowMs: 60 * 60 * 1000 },
  '/api/nova-poshta': { max: 60, windowMs: 60 * 1000 },
  '/api/products': { max: 120, windowMs: 60 * 1000 },
  '/api/users/login': { max: 20, windowMs: 15 * 60 * 1000 },
  '/api/users/forgot-password': { max: 5, windowMs: 60 * 60 * 1000 },
  '/api/graphql': { max: 30, windowMs: 60 * 1000 },
}

const MAX_TRACKED_IPS = 20000

function getIp(req: NextRequest): string {
  const vercel = req.headers.get('x-vercel-forwarded-for')?.trim()
  if (vercel) return vercel

  const real = req.headers.get('x-real-ip')?.trim()
  if (real) return real

  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) {
    const hops = forwarded.split(',')
    const closest = hops[hops.length - 1]?.trim()
    if (closest) return closest
  }

  return 'unknown'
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
  if (now - lastCleanup < 15 * 60 * 1000 && store.size < MAX_TRACKED_IPS) return
  lastCleanup = now
  for (const [key, entry] of store.entries()) {
    if (now > entry.resetAt) store.delete(key)
  }
  if (store.size >= MAX_TRACKED_IPS) store.clear()
}

export function proxy(req: NextRequest) {
  cleanup()

  const path = req.nextUrl.pathname
  const ip = getIp(req)

  if (isRateLimited(ip, path)) {
    return NextResponse.json({ error: 'Забагато запитів. Спробуйте пізніше.' }, { status: 429 })
  }

  if (path.startsWith('/admin') || path.startsWith('/api')) {
    const isDocument = path.startsWith('/admin') || path === '/api/graphql-playground'
    const res = NextResponse.next()
    res.headers.set('Content-Security-Policy', isDocument ? adminCsp() : apiCsp())
    return res
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const csp = frontendCsp(nonce)

  const requestHeaders = new Headers(req.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', csp)

  const res = NextResponse.next({ request: { headers: requestHeaders } })
  res.headers.set('Content-Security-Policy', csp)
  return res
}

export const config = {
  matcher: [
    {
      source: '/((?!_next/static|_next/image|favicon.ico|icon.png|logo.png|api/media/file/).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
    '/api/:path*',
  ],
}
