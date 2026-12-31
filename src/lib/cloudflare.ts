import { getCloudflareContext, type CloudflareContext } from '@opennextjs/cloudflare'

const isWorker = typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers'

async function getLocalContext(): Promise<CloudflareContext> {
  // A computed name keeps the bundler from pulling wrangler, a dev dependency, into the build
  const moduleName = `${'__wrangler'.replaceAll('_', '')}`
  const { getPlatformProxy } = (await import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ moduleName
  )) as typeof import('wrangler')
  return getPlatformProxy<CloudflareEnv>({
    // Only the deploy workflow turns this on, to migrate the deployed database
    remoteBindings: process.env.CLOUDFLARE_REMOTE === 'true',
    // Build workers run in parallel and would lock the shared local database, which they never read
    ...(process.env.NEXT_PHASE === 'phase-production-build' && { persist: false }),
  })
}

export async function getCloudflareEnv(): Promise<CloudflareEnv> {
  const { env } = isWorker ? await getCloudflareContext({ async: true }) : await getLocalContext()
  return env
}
