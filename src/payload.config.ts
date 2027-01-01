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
import { Products } from './collections/Products'
import { Orders } from './collections/Orders'
import { Messages } from './collections/Messages'
import { SiteSettings } from './globals/SiteSettings'
import { HeroSection } from './globals/HeroSection'
import { GallerySettings } from './globals/GallerySettings'
import { AboutSettings } from './globals/AboutSettings'
import { WhyUsSection } from './globals/WhyUsSection'
import { FaqSettings } from './globals/FaqSettings'
import { getCloudflareEnv } from './lib/cloudflare'
import { telegramEmailAdapter } from './lib/telegram-email'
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
  csrf: [SITE_URL],
  email: telegramEmailAdapter,
  collections: [Users, Media, Categories, Products, Orders, Messages],
  globals: [SiteSettings, HeroSection, GallerySettings, AboutSettings, WhyUsSection, FaqSettings],
  editor: lexicalEditor(),
  i18n: {
    supportedLanguages: { uk },
    fallbackLanguage: 'uk',
    translations: {
      uk: {
        authentication: {
          checkYourEmailForPasswordReset:
            'Якщо така пошта є в адмінці, посилання для нового пароля прийде в Telegram.',
          emailSent: 'Перевірте Telegram',
          forgotPasswordEmailInstructions:
            'Вкажіть пошту, з якою входите в адмінку. Посилання для нового пароля прийде в Telegram.',
        },
      },
    },
  },
  // Cloudflare Workers reject more than 100000 PBKDF2 iterations; Payload defaults to 600000
  auth: { passwordHashIterations: 100000 },
  graphQL: { disable: true },
  maxDepth: 2,
  secret: requireEnv('PAYLOAD_SECRET'),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({ binding: env.D1, push: false }),
  plugins: [
    r2Storage({
      bucket: env.R2,
      collections: { media: true },
    }),
  ],
})
