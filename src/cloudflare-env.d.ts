interface CloudflareEnv {
  D1: import('@cloudflare/workers-types').D1Database
  R2: import('@payloadcms/storage-r2').R2StorageOptions['bucket']
}
