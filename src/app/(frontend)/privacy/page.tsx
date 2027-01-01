import type { Metadata } from 'next'
import { Lock, Package, Trash2 } from 'lucide-react'
import { PageHead } from '@/components/layout/PageHead'
import { PageSheet } from '@/components/layout/PageSheet'
import { phoneHref } from '@/lib/phone'
import { fetchSettings } from '@/lib/site-settings'

export const metadata: Metadata = {
  title: 'Політика конфіденційності',
  description:
    'Які дані покупців збирає магазин «Малючок», навіщо вони потрібні й кому передаються.',
  alternates: { canonical: '/privacy' },
}

const HIGHLIGHTS = [
  {
    icon: Package,
    title: 'Лише для замовлення',
    text: 'Питаємо тільки те, що потрібно, щоб підтвердити й доставити.',
  },
  {
    icon: Lock,
    title: 'Без даних картки',
    text: 'На сайті немає онлайн-оплати, тож картку ніде не вводите.',
  },
  {
    icon: Trash2,
    title: 'Можна видалити',
    text: 'Попросіть, і ми видалимо все, що не мусимо зберігати за законом.',
  },
]

const RECIPIENTS = [
  { name: 'Нова пошта', purpose: 'щоб доставити вашу посилку' },
  { name: 'Telegram', purpose: 'сюди нам надходять сповіщення про замовлення' },
  { name: 'Cloudflare', purpose: 'на цьому сервісі працює сайт і зберігаються замовлення' },
]

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5">
          <span aria-hidden="true" className="mt-2.5 size-2.5 shrink-0 rounded-full bg-ring" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export default async function PrivacyPage() {
  const settings = await fetchSettings()
  const { legalName, phone, email } = settings ?? {}

  const sections = [
    {
      id: 'owner',
      title: 'Хто відповідає за дані',
      content: (
        <p>
          {legalName && `ФОП ${legalName}, `}магазин «Малючок». Ми обробляємо дані відповідно до
          Закону України «Про захист персональних даних».
        </p>
      ),
    },
    {
      id: 'data',
      title: 'Які дані ми збираємо',
      content: (
        <>
          <p>Коли ви замовляєте:</p>
          <List
            items={[
              'ім’я, прізвище й номер телефону',
              'місто та відділення Нової пошти',
              'що саме ви замовили, і ваш коментар',
            ]}
          />
          <p>
            Коли ви просто переглядаєте сайт, хостинг автоматично записує IP-адресу, тип браузера,
            адресу сторінки та час.
          </p>
          <p>
            Кошик і незавершене замовлення зберігаються у вашому браузері. Ми їх не бачимо, доки ви
            не натиснете «Замовити».
          </p>
        </>
      ),
    },
    {
      id: 'purpose',
      title: 'Навіщо вони нам',
      content: (
        <List
          items={[
            'зателефонувати й підтвердити замовлення',
            'відправити посилку або підготувати її до самовивозу',
            'оформити повернення',
            'зберегти документи про продаж, як вимагає закон',
            'забезпечити роботу сайту',
          ]}
        />
      ),
    },
    {
      id: 'recipients',
      title: 'Кому ми їх передаємо',
      content: (
        <>
          <dl>
            {RECIPIENTS.map(({ name, purpose }) => (
              <div key={name} className="flex gap-x-6 border-t py-3.5 max-md:flex-col">
                <dt className="w-42.5 shrink-0 font-extrabold">{name}</dt>
                <dd>{purpose}</dd>
              </div>
            ))}
          </dl>
          <p>Іншим передаємо дані лише у випадках, передбачених законом.</p>
        </>
      ),
    },
    {
      id: 'rights',
      title: 'Ваші права',
      content: (
        <>
          <p>Ви можете будь-коли:</p>
          <List
            items={[
              'дізнатися, які ваші дані ми зберігаємо, і отримати до них доступ',
              'виправити їх або попросити видалити',
              'заперечити проти їх обробки',
            ]}
          />
          <p>
            Якщо вважаєте, що ми порушили ваші права, можна звернутися до Уповноваженого Верховної
            Ради України з прав людини або до суду.
          </p>
        </>
      ),
    },
  ]

  return (
    <>
      <PageHead
        title="Як ми бережемо ваші дані"
        crumb="Політика конфіденційності"
        lead="Політика конфіденційності, редакція від 1 січня 2027 року"
      />
      <PageSheet>
        <ul className="grid gap-3.5 md:grid-cols-3 lg:gap-5.5">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="surface-night flex gap-4 rounded-2xl bg-night-raised p-5 md:flex-col lg:px-7 lg:py-6.5"
            >
              <span className="flex size-13.5 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Icon className="size-6.5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xl/snug font-extrabold">{title}</p>
                <p className="text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-9 xl:gap-12">
          <nav
            aria-label="Зміст"
            className="sticky top-6 hidden w-72 shrink-0 flex-col text-lg/snug font-bold lg:flex"
          >
            {[...sections, { id: 'contact', title: 'Як із нами зв’язатися' }].map(
              ({ id, title }) => (
                <a key={id} href={`#${id}`} className="px-4 py-3 hover:text-link">
                  {title}
                </a>
              ),
            )}
          </nav>
          <article className="panel flex min-w-0 flex-1 flex-col gap-11 text-lg/relaxed xl:px-14">
            {sections.map(({ id, title, content }) => (
              <section key={id} id={id} className="flex scroll-mt-6 flex-col gap-4">
                <h2>{title}</h2>
                {content}
              </section>
            ))}
            <section
              id="contact"
              className="flex scroll-mt-6 flex-col gap-3.5 rounded-2xl bg-background px-5 py-6 md:px-8"
            >
              <h2>Як із нами зв’язатися</h2>
              <p>
                Напишіть або зателефонуйте, якщо хочете дізнатися про свої дані, змінити чи видалити
                їх.
              </p>
              <p className="flex flex-wrap gap-x-8 gap-y-2 font-extrabold underline underline-offset-4">
                {phone && (
                  <a href={phoneHref(phone)} className="hover:text-link">
                    {phone}
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="hover:text-link">
                    {email}
                  </a>
                )}
              </p>
            </section>
          </article>
        </div>
      </PageSheet>
    </>
  )
}
