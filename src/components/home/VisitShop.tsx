import Link from 'next/link'
import { ShopPhoto } from '@/components/ShopPhoto'
import { Button } from '@/components/ui/button'
import type { SiteSetting } from '@/payload-types'

export function VisitShop({ photo }: { photo?: SiteSetting['shopPhoto'] }) {
  return (
    <div className="flex flex-col gap-9 md:flex-row md:items-center lg:gap-18">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-5.5">
        <h2>Заходьте подивитися наживо</h2>
        <p className="max-w-110 text-lg xl:text-xl">
          У магазині можна покотити візочок, роздивитися автокрісла й вибрати ляльку, яка
          сподобається саме вам.
        </p>
        <Button asChild variant="night" className="max-md:w-full">
          <Link href="/contact">Адреса й графік</Link>
        </Button>
      </div>
      <ShopPhoto
        photo={photo}
        sizes="(min-width: 1280px) 680px, (min-width: 768px) 55vw, 100vw"
        className="aspect-[780/604] w-full rounded-3xl shadow-popover md:w-[55%] md:rounded-4xl"
      />
    </div>
  )
}
