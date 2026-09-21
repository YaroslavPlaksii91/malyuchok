import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-6 py-32 text-center">
      <div className="text-6xl mb-6 select-none">🧸</div>
      <h1 className="text-3xl font-black text-foreground mb-3">Сторінку не знайдено</h1>
      <p className="text-muted-foreground mb-10 text-base leading-relaxed">
        Схоже, такої сторінки немає або її було переміщено.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="rounded-xl font-bold">
          <Link href="/">На головну</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="rounded-xl font-bold">
          <Link href="/catalog">До каталогу</Link>
        </Button>
      </div>
    </div>
  )
}
