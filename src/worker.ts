import openNextWorker from '../.open-next/worker.js'

const MEDIA_PATH = '/api/media/file/'

type Fetch = (input: URL) => Promise<Response>

async function fetchMedia(url: URL, env: CloudflareEnv): Promise<Response> {
  const key = decodeURIComponent(url.pathname.slice(MEDIA_PATH.length))
  const file = await env.R2.get(key)
  return file ? new Response(file.body as ReadableStream) : new Response(null, { status: 404 })
}

const worker = {
  async fetch(request: Request, env: CloudflareEnv, ctx: unknown): Promise<Response> {
    if (new URL(request.url).pathname !== '/_next/image') {
      return openNextWorker.fetch(request, env, ctx)
    }

    // OpenNext looks for local images only among static assets, but uploads live in R2
    const assetsFetch: Fetch = (url) =>
      url.pathname.startsWith(MEDIA_PATH) ? fetchMedia(url, env) : env.ASSETS.fetch(url)
    const image = await openNextWorker.fetch(
      request,
      { ...env, ASSETS: { fetch: assetsFetch } },
      ctx,
    )
    if (!image.ok) return image

    const response = new Response(image.body, image)
    response.headers.set('Cache-Control', 'public, max-age=86400')
    return response
  },
}

export default worker
