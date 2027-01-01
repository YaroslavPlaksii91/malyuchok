import Image from 'next/image'
import Link from 'next/link'
import { PageHead } from '@/components/layout/PageHead'
import { PageSheet } from '@/components/layout/PageSheet'
import { Button } from '@/components/ui/button'
import bear from '@/images/bear.webp'

export default function NotFound() {
  return (
    <>
      <PageHead title="Такої сторінки немає" />
      <PageSheet>
        <div className="flex flex-col items-center gap-6 text-center">
          <Image src={bear} alt="" className="size-65 rounded-full" />
          <p className="max-w-115 text-lg">
            Можливо, товар уже продали або в адресі помилка. Загляньте в каталог, там є на що
            подивитися.
          </p>
          <Button asChild>
            <Link href="/catalog">До каталогу</Link>
          </Button>
        </div>
      </PageSheet>
    </>
  )
}
