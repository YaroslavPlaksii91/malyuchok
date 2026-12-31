# Malyuchok

Online store for kids' goods built with Next.js 16 and Payload CMS 3 (Cloudflare D1, R2).

## Development

```bash
npm install
npm run dev
```

Site: http://localhost:3000, admin: http://localhost:3000/admin.

The local database and photos live in `.wrangler/` and are created on first run. `npm run dev` applies new migrations to the local database. Delete that folder to start from scratch.

Environment variables are listed in `.env.example`.

## Deployment

Every push to `cloudflare` runs `.github/workflows/deploy.yml`: lint, build, migrate the database, deploy to Cloudflare Workers. Keys are stored in GitHub repository secrets.

## Scripts

- `npm run dev` — apply migrations and start the dev server
- `npm run build` / `npm run start` — production build and start
- `npm run build:cloudflare` — build the Cloudflare worker
- `npm run check` — ESLint, TypeScript and formatting, the same check runs before every deploy
- `npm run format` — format the code with Prettier
- `npm run generate:types` — update `src/payload-types.ts`
- `npm run payload -- migrate:create <name>` — create a migration after changing collections
- `npm run generate:importmap` — update the admin import map
