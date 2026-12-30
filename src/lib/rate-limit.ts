import { getCloudflareEnv } from './cloudflare'

type RateLimitBinding = 'FORM_RATE_LIMIT' | 'NOVA_POSHTA_RATE_LIMIT'

export async function isRateLimited(req: Request, binding: RateLimitBinding): Promise<boolean> {
  // Cloudflare sets this header itself; it is missing only in local development
  const ip = req.headers.get('cf-connecting-ip') ?? 'local'
  const env = await getCloudflareEnv()
  const { success } = await env[binding].limit({ key: `${new URL(req.url).pathname}:${ip}` })
  return !success
}
