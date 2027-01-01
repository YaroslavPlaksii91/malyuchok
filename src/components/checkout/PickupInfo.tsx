import Image from 'next/image'
import shopPhoto from '@/images/shop.webp'
import { mapUrl } from '@/lib/map'

export interface Shop {
  address?: string | null
  workingHours?: string | null
  phone?: string | null
}

export function PickupInfo({ address, workingHours }: Shop) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-option-hover p-4.5 xl:flex-row xl:items-center xl:gap-6">
      <Image
        src={shopPhoto}
        alt="Магазин «Малючок» усередині"
        sizes="(min-width: 1280px) 210px, 100vw"
        className="h-42.5 w-full rounded-lg object-cover xl:w-52.5"
      />
      <div className="flex flex-col items-start gap-1.5 text-lg/normal">
        <p className="font-extrabold">{address}</p>
        <p>{workingHours}</p>
        {address && (
          <a
            href={mapUrl(address)}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 font-extrabold underline underline-offset-4 hover:text-link"
          >
            Прокласти маршрут
          </a>
        )}
      </div>
    </div>
  )
}
