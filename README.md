# Малючок

Інтернет-магазин дитячих товарів на Next.js 16 і Payload CMS 3 (Postgres, Vercel Blob).

## Розробка

```bash
npm install
npm run dev
```

Сайт: http://localhost:3000, адмінка: http://localhost:3000/admin.

Змінні оточення описані в `.env.example`.

## Скрипти

- `npm run dev` — dev-сервер
- `npm run build` / `npm run start` — продакшн-збірка і запуск
- `npm run lint` — ESLint
- `npm run generate:types` — оновити `src/payload-types.ts`
- `npm run generate:importmap` — оновити import map адмінки
