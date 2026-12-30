interface CloudflareEnv {
  D1: import('@cloudflare/workers-types').D1Database
  R2: import('@payloadcms/storage-r2').R2StorageOptions['bucket']
  FORM_RATE_LIMIT: import('@cloudflare/workers-types').RateLimit
  NOVA_POSHTA_RATE_LIMIT: import('@cloudflare/workers-types').RateLimit
}
