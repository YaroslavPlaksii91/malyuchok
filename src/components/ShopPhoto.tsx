import Image, { type ImageProps } from 'next/image'
import defaultPhoto from '@/images/shop.webp'
import { cn } from '@/lib/utils'
import type { SiteSetting } from '@/payload-types'

interface ShopPhotoProps extends Pick<ImageProps, 'sizes' | 'preload' | 'className'> {
  photo?: SiteSetting['shopPhoto']
}

export function ShopPhoto({ photo, className, ...props }: ShopPhotoProps) {
  const uploaded = typeof photo === 'object' ? photo?.url : undefined
  return (
    <Image
      src={uploaded ?? defaultPhoto}
      width={defaultPhoto.width}
      height={defaultPhoto.height}
      alt="Магазин «Малючок» усередині: візочки, автокрісла та ляльки"
      className={cn('object-cover', className)}
      {...props}
    />
  )
}
