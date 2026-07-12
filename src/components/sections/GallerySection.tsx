import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'
import { GallerySlider } from '@/components/GallerySlider'

export async function GallerySection() {
  let images: { id: string; url: string; alt: string }[] = []

  try {
    const payload = await getPayload({ config })
    const data = await payload.findGlobal({ slug: 'gallery-settings', depth: 1 })

    images = (data.images ?? [])
      .map((item) => {
        const media = typeof item.image === 'object' ? (item.image as Media) : null
        if (!media?.url) return null
        return { id: String(media.id), url: media.url, alt: media.alt || '' }
      })
      .filter(Boolean) as { id: string; url: string; alt: string }[]
  } catch {
    return null
  }

  if (!images.length) return null

  return (
    <section className="py-16 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] font-bold text-primary uppercase tracking-[0.22em] mb-2">
              Галерея
            </p>
            <h2 className="text-3xl font-black text-foreground">З нашого магазину</h2>
          </div>
        </div>

        <GallerySlider images={images} />
      </div>
    </section>
  )
}
