import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { r2Storage } from '@payloadcms/storage-r2'
import { uk } from '@payloadcms/translations/languages/uk'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/Categories'
import { Brands } from './collections/Brands'
import { Products } from './collections/Products'
import { Reviews } from './collections/Reviews'
import { Orders } from './collections/Orders'
import { Messages } from './collections/Messages'
import { SiteSettings } from './globals/SiteSettings'
import { HeroSection } from './globals/HeroSection'
import { GallerySettings } from './globals/GallerySettings'
import { AboutSettings } from './globals/AboutSettings'
import { WhyUsSection } from './globals/WhyUsSection'
import { FaqSettings } from './globals/FaqSettings'
import { getCloudflareEnv } from './lib/cloudflare'
import { SITE_URL } from './lib/site'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

const env = await getCloudflareEnv()

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  csrf:
    process.env.NODE_ENV === 'production'
      ? [SITE_URL, 'https://malyuchok.vercel.app']
      : [SITE_URL, 'https://malyuchok.vercel.app', 'http://localhost:3000'],
  collections: [Users, Media, Categories, Brands, Products, Reviews, Orders, Messages],
  globals: [SiteSettings, HeroSection, GallerySettings, AboutSettings, WhyUsSection, FaqSettings],
  editor: lexicalEditor(),
  i18n: {
    supportedLanguages: { uk },
    fallbackLanguage: 'uk',
  },
  graphQL: { disable: true },
  maxDepth: 2,
  secret: requireEnv('PAYLOAD_SECRET'),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({ binding: env.D1 }),
  plugins: [
    r2Storage({
      bucket: env.R2,
      collections: { media: true },
    }),
  ],
})
