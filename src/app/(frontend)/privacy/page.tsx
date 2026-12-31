import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { fetchRequisites, requisiteLines, type Requisites } from '@/lib/site-settings'

export const metadata: Metadata = {
  title: 'Політика конфіденційності',
  description: 'Як магазин Малючок збирає, використовує та захищає персональні дані покупців.',
  alternates: { canonical: '/privacy' },
}

function buildSections(r: Requisites) {
  return [
    {
      title: '1. Загальні положення',
      content: `Ця Політика визначає, як обробляються персональні дані користувачів сайту malyuchok.app відповідно до Закону України "Про захист персональних даних" від 01.06.2010 № 2297-VI.

Володільцем персональних даних (далі — "ми") є суб'єкт господарювання, який продає товари на цьому сайті під назвою "Малючок"${r.legalName ? `: ${r.legalName}` : ''}.`,
    },
    {
      title: '2. Які дані ми обробляємо',
      content: `Під час оформлення замовлення:
— ім'я;
— номер телефону;
— адреса електронної пошти, якщо ви її вказали;
— місто та відділення Нової Пошти;
— обрані способи доставки й оплати, склад замовлення та коментар до нього.

Під час надсилання повідомлення через форму зворотного зв'язку: ім'я, номер телефону, адреса електронної пошти, якщо ви її вказали, і текст повідомлення.

Під час відвідування сайту постачальник хостингу автоматично фіксує технічні дані запитів: IP-адресу, тип браузера, адресу сторінки та час звернення.`,
    },
    {
      title: '3. Мета обробки',
      content: `— оформлення та виконання замовлення: зв'язок щодо замовлення, доставка, розгляд повернень і претензій;
— відповідь на повідомлення, надіслане через форму зворотного зв'язку;
— зберігання документів щодо продажу, як цього вимагає законодавство;
— забезпечення роботи сайту.`,
    },
    {
      title: '4. Кому передаються дані',
      content: `— АТ "Нова Пошта" — ім'я, номер телефону, місто та відділення: для оформлення відправлення й післяплати;
— месенджер Telegram — дані замовлення або повідомлення з форми зворотного зв'язку: через цей месенджер ми отримуємо сповіщення про них;
— Cloudflare, Inc. — постачальник хостингу та бази даних, у якій зберігаються замовлення та звернення;
— Google LLC — IP-адреса, коли ви відкриваєте сторінку контактів із вбудованою картою Google Maps.

Інші особи отримують дані лише у випадках, передбачених законом.`,
    },
    {
      title: '5. Ваші права',
      content: `Відповідно до статті 8 Закону ви маєте право:
— знати, які ваші дані обробляються, з якою метою, де вони зберігаються і кому передаються;
— отримати доступ до своїх даних;
— вимагати виправлення або знищення даних, якщо вони недостовірні чи обробляються незаконно;
— заперечити проти обробки своїх даних;
— подати скаргу Уповноваженому Верховної Ради України з прав людини або до суду.

Щоб скористатися цими правами, зверніться до нас за контактами з розділу 6.`,
    },
    {
      title: '6. Контакти володільця',
      content: requisiteLines(r).join('\n'),
    },
  ].filter((section) => section.content.trim())
}

export default async function PrivacyPage() {
  const requisites = await fetchRequisites()
  const sections = buildSections(requisites)

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <nav className="flex items-center gap-1 text-sm mb-8 text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Головна
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-primary-text font-semibold">Політика конфіденційності</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-black text-foreground mb-3">Політика конфіденційності</h1>
        <p className="text-sm text-muted-foreground">Редакція від 23 вересня 2026 року</p>
      </div>

      <div className="flex flex-col gap-8">
        {sections.map(({ title, content }) => (
          <div key={title} className="pb-8 border-b border-border last:border-0">
            <h2 className="text-lg font-black text-foreground mb-4">{title}</h2>
            <div className="flex flex-col gap-3">
              {content.split('\n\n').map((para, i) => (
                <p
                  key={i}
                  className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-2xl bg-muted/40 border border-border">
        <p className="text-sm text-muted-foreground">
          Маєте запитання? Зверніться до нас через{' '}
          <Link href="/contact" className="text-primary-text font-semibold hover:underline">
            сторінку контактів
          </Link>{' '}
          або ознайомтесь з{' '}
          <Link href="/offer" className="text-primary-text font-semibold hover:underline">
            Публічною офертою
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
