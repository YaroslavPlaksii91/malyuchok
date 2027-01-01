import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MapPin, ShoppingBasket, Truck } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { ProductCard } from '@/components/ProductCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { RadioCard, RadioGroup, RadioGroupItem, Segmented } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'

export const metadata: Metadata = { title: 'UI kit' }

const COLORS = [
  ['background', 'bg-background'],
  ['card', 'bg-card'],
  ['muted', 'bg-muted'],
  ['sand', 'bg-sand'],
  ['border', 'bg-border'],
  ['primary', 'bg-primary'],
  ['primary-hover', 'bg-primary-hover'],
  ['success', 'bg-success'],
  ['warning', 'bg-warning'],
  ['foreground', 'bg-foreground text-background'],
  ['link', 'bg-link text-background'],
  ['destructive', 'bg-destructive text-background'],
  ['night', 'bg-night text-night-foreground'],
  ['night-raised', 'bg-night-raised text-night-foreground'],
  ['night-control', 'bg-night-control text-night-foreground'],
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

/* Every token and component in one place, available in development only */
export default function UiKitPage() {
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <div className="page-container flex flex-col gap-14 py-14">
      <h1>Дизайн-система</h1>

      <Section title="Кольори">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-7">
          {COLORS.map(([name, className]) => (
            <div
              key={name}
              className={`flex h-24 items-end rounded-xl p-3 text-xs font-extrabold inset-ring inset-ring-foreground/10 ${className}`}
            >
              {name}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Текст">
        <p className="heading-1">Заголовок сторінки</p>
        <p className="heading-2">Заголовок розділу</p>
        <p className="heading-3">Назва товару</p>
        <p className="text-xl">Вступний текст, 20 px</p>
        <p>Звичайний текст, 17 px</p>
        <p className="text-sm text-muted-foreground">Підказка, 16 px</p>
        <p className="text-2xl font-extrabold">1 250 ₴</p>
      </Section>

      <Section title="Кнопки">
        <div className="flex flex-wrap items-center gap-6">
          <Button size="lg">Замовити</Button>
          <Button>
            <ShoppingBasket />У кошик
          </Button>
          <Button size="sm">Мала</Button>
          <Button disabled>Недоступна</Button>
          <Button variant="outline">Подзвонити</Button>
          <Button variant="secondary" size="sm">
            Фільтр
          </Button>
          <Button variant="secondary" size="sm" aria-pressed>
            Вибраний
          </Button>
          <Button variant="ghost">Без фону</Button>
          <Button variant="link">Скинути фільтри</Button>
        </div>
      </Section>

      <Section title="Поля">
        <div className="grid items-start gap-6 md:grid-cols-3">
          <Field id="kit-name" label="Ім’я та прізвище">
            {(control) => <Input placeholder="Ім’я Прізвище" {...control} />}
          </Field>
          <Field id="kit-branch" label="Відділення" hint="Не знаєте номера? Напишіть вулицю.">
            {(control) => <Input defaultValue="Відділення №1" {...control} />}
          </Field>
          <Field id="kit-phone" label="Телефон" error="Бракує цифр: 4">
            {(control) => (
              <InputGroup>
                <span>+380</span>
                <InputGroupInput defaultValue="95 735" {...control} />
              </InputGroup>
            )}
          </Field>
          <Field id="kit-comment" label="Коментар" className="md:col-span-2">
            {(control) => (
              <Textarea placeholder="Наприклад, зручний час для дзвінка" {...control} />
            )}
          </Field>
        </div>
      </Section>

      <Section title="Вибір">
        <RadioGroup defaultValue="post" className="md:grid-cols-2">
          <RadioCard
            value="post"
            title="Нова пошта"
            description="1–3 робочі дні, за тарифами пошти"
            icon={<Truck />}
          />
          <RadioCard
            value="shop"
            title="Забрати в магазині"
            description="Безкоштовно, після нашого дзвінка"
            icon={<MapPin />}
          />
        </RadioGroup>
        <div className="flex flex-wrap items-center gap-8">
          <Segmented
            aria-label="Стан"
            defaultValue="all"
            options={[
              { value: 'all', label: 'Усі' },
              { value: 'new', label: 'Нові' },
              { value: 'used', label: 'Вживані' },
            ]}
          />
          <Select defaultValue="newest">
            <SelectTrigger aria-label="Сортування" className="w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Новинки</SelectItem>
              <SelectItem value="price_asc">Спочатку дешевші</SelectItem>
              <SelectItem value="price_desc">Спочатку дорожчі</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-3">
            <Checkbox id="kit-check" defaultChecked />
            <Label htmlFor="kit-check">Тільки в наявності</Label>
          </div>
          <RadioGroup defaultValue="a" aria-label="Приклад" className="flex w-auto">
            <RadioGroupItem value="a" aria-label="Перший" />
            <RadioGroupItem value="b" aria-label="Другий" />
          </RadioGroup>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Панель</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle>Фільтри</SheetTitle>
              <p>На телефоні виїжджає знизу, на ширших екранах справа.</p>
              <Button>Показати товари</Button>
            </SheetContent>
          </Sheet>
        </div>
      </Section>

      <Section title="Мітки, картка, питання">
        <div className="flex gap-3">
          <Badge variant="new">Новий</Badge>
          <Badge variant="used">Вживаний</Badge>
          <Badge variant="expected">Очікується</Badge>
        </div>
        <div className="panel">
          <Accordion type="single" collapsible defaultValue="1">
            <AccordionItem value="1">
              <AccordionTrigger>Чи можна оглянути товар перед оплатою?</AccordionTrigger>
              <AccordionContent>Так, оглядаєте на пошті й лише тоді платите.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="2">
              <AccordionTrigger>Скільки йде посилка?</AccordionTrigger>
              <AccordionContent>Один–три робочі дні.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Section>

      <Section title="Картка товару">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ProductCard
            id="kit-new"
            href="/ui-kit"
            title="Лялька реборн з довгим волоссям"
            summary="60 см, одяг у комплекті"
            price={2400}
            isAvailable
            isUsed={false}
          />
          <ProductCard
            id="kit-used"
            href="/ui-kit"
            title="Велосипед"
            summary="Від 4 років"
            price={12500}
            isAvailable
            isUsed
            compact
          />
          <ProductCard
            id="kit-expected"
            href="/ui-kit"
            title="Біговел"
            price={1250}
            isAvailable={false}
            isUsed={false}
            compact
          />
        </div>
      </Section>

      <section className="panel surface-night flex flex-col items-start gap-5">
        <h2>Темна поверхня</h2>
        <p className="text-muted-foreground">Ті самі компоненти самі підлаштовують кольори.</p>
        <div className="flex flex-wrap items-center gap-6">
          <Button>Замовити</Button>
          <Button variant="cream">Кошик</Button>
          <Button variant="night" size="icon-sm" aria-label="Більше">
            +
          </Button>
          <Button variant="link">Прокласти маршрут</Button>
        </div>
      </section>
    </div>
  )
}
