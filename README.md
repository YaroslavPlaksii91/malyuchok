# Малючок

Інтернет-магазин дитячих товарів на Next.js 16 і Payload CMS 3 (Cloudflare D1, Vercel Blob).

## Розробка

```bash
npm install
npm run dev
```

Сайт: http://localhost:3000, адмінка: http://localhost:3000/admin.

Локальна база лежить у `.wrangler/` і створюється під час першого запуску. Щоб почати з чистої, видаліть цю папку.

Змінні оточення описані в `.env.example`.

## Скрипти

- `npm run dev` — dev-сервер
- `npm run build` / `npm run start` — продакшн-збірка і запуск
- `npm run lint` — ESLint
- `npm run generate:types` — оновити `src/payload-types.ts`
- `npm run payload -- migrate:create <name>` — створити міграцію після змін у колекціях
- `npm run generate:importmap` — оновити import map адмінки
