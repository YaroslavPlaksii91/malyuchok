import { getCloudflareContext, type CloudflareContext } from '@opennextjs/cloudflare'
import fs from 'fs'
import path from 'path'

const isPayloadCLI = process.argv.some(
  (arg) => fs.existsSync(arg) && fs.realpathSync(arg).endsWith(path.join('payload', 'bin.js')),
)

async function getLocalContext(): Promise<CloudflareContext> {
  // A computed name keeps the bundler from pulling wrangler, a dev dependency, into the build
  const moduleName = ['wrangler'].join()
  const { getPlatformProxy } = (await import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ moduleName
  )) as typeof import('wrangler')
  return getPlatformProxy<CloudflareEnv>()
}

export async function getCloudflareEnv(): Promise<CloudflareEnv> {
  const isLocal = isPayloadCLI || process.env.NODE_ENV !== 'production'
  const { env } = isLocal ? await getLocalContext() : await getCloudflareContext({ async: true })
  return env
}
