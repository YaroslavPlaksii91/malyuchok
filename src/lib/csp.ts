const isDev = process.env.NODE_ENV === 'development'

function build(directives: Record<string, string[]>): string {
  return Object.entries(directives)
    .map(([key, values]) => (values.length ? `${key} ${values.join(' ')}` : key))
    .join('; ')
}

export function frontendCsp(nonce: string): string {
  return build({
    'default-src': ["'none'"],
    'script-src': ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...(isDev ? ["'unsafe-eval'"] : [])],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'blob:', 'https://*.public.blob.vercel-storage.com'],
    'font-src': ["'self'"],
    'connect-src': ["'self'", ...(isDev ? ['ws:', 'wss:'] : [])],
    'frame-src': ['https://maps.google.com', 'https://www.google.com'],
    'manifest-src': ["'self'"],
    'form-action': ["'self'"],
    'base-uri': ["'self'"],
    'object-src': ["'none'"],
    'frame-ancestors': ["'self'"],
    'upgrade-insecure-requests': [],
  })
}

export function adminCsp(): string {
  return build({
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'blob:', 'https://*.public.blob.vercel-storage.com'],
    'font-src': ["'self'", 'data:'],
    'connect-src': ["'self'", 'blob:', 'https://vercel.com', 'https://*.vercel-storage.com', ...(isDev ? ['ws:', 'wss:'] : [])],
    'worker-src': ["'self'", 'blob:'],
    'frame-src': ["'self'"],
    'form-action': ["'self'"],
    'base-uri': ["'self'"],
    'object-src': ["'none'"],
    'frame-ancestors': ["'self'"],
  })
}

export function apiCsp(): string {
  return build({
    'default-src': ["'none'"],
    'frame-ancestors': ["'none'"],
    sandbox: [],
  })
}
