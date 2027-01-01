import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import heroPhoto from '@/images/hero.webp'

/* The header lies over this block, see the home-hero variants there */
export function Hero() {
  return (
    <section className="home-hero surface-night relative lg:min-h-147.5 xl:min-h-182.5">
      <Image
        src={heroPhoto}
        alt="Вечірня дитяча кімната: плюшевий ведмедик, візочок і дерев’яні іграшки під гірляндами"
        preload
        sizes="(min-width: 1024px) 87vw, 100vw"
        className="hero-photo absolute top-0 right-0 h-117.5 w-full object-cover object-[85%_50%] md:h-130 md:object-[80%_50%] lg:h-full lg:w-[87%] lg:object-center"
      />
      <div className="absolute inset-x-0 top-0 h-47.5 bg-linear-to-b from-night-deep/95 via-night-deep/80 via-45% to-transparent" />
      <div className="page-container relative pt-106 pb-10 md:pt-116 md:pb-9 lg:pt-37.5 xl:pt-44.5">
        <div className="flex flex-col items-start gap-5.5 md:grid md:grid-cols-2 md:items-center md:gap-x-11 md:gap-y-5 lg:flex lg:max-w-82.5 lg:items-start xl:max-w-127.5">
          <h1 className="text-[2.625rem]/none md:row-span-2 md:text-[3.125rem]/none lg:text-[2.75rem]/none xl:text-[3.5rem]/none">
            Від візочка <span className="block text-primary">до першого велосипеда</span>
          </h1>
          <p className="max-w-107.5 text-lg xl:text-xl">
            Нові й вживані дитячі речі, а ще ляльки реборн та іграшки. Відправляємо Новою поштою по
            всій Україні.
          </p>
          <Button asChild size="lg" className="max-md:w-full md:justify-self-start">
            <Link href="/catalog">Перейти в каталог</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
