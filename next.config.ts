import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'
import { adminCsp, apiCsp, frontendCsp } from './src/lib/csp'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  // Stop `next dev` from generating AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
  async headers() {
    const csp = (value: string) => [{ key: 'Content-Security-Policy', value }]
    return [
      { source: '/(.*)', headers: securityHeaders },
      { source: '/((?!admin|api/).*)', headers: csp(frontendCsp()) },
      { source: '/admin/:path*', headers: csp(adminCsp()) },
      { source: '/api/:path*', headers: csp(apiCsp()) },
    ]
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
      {
        pathname: '/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
