---
name: next
description: Frontend conventions for the Malyuchok store. Use when building or changing pages, components or styles.
---

# Frontend

Next.js App Router, TypeScript, Tailwind CSS 4, Radix primitives, lucide-react icons.

## Structure

- `src/app/(frontend)/` — pages
- `src/components/layout/` — header, footer, menu
- `src/components/` — site components
- `src/components/ui/` — design system components
- `src/lib/`, `src/hooks/`, `src/store/` — helpers, hooks, Zustand stores

## Design system

- Tokens live in `src/app/(frontend)/styles.css` under `@theme`. Use them through Tailwind classes, add a new token there before using a new color.
- Every component and token is shown at `/ui-kit` in development. Add new `ui` components to that page.
- Page layout: `PageHead` (dark top with breadcrumbs and title), then `PageSheet` (light body). Pages made of colored blocks use `PageSection` inside a `page-sheet` element instead.
- Headings: `heading-1`, `heading-2`, `heading-3`. `h1`–`h3` get them by default.
- Layout: `page-container` for page width, `panel` for white cards, `surface-night` for dark blocks. `surface-night` remaps text, border and focus colors for everything inside.
- Forms: wrap controls in `Field`, it links the label, hint and error.
- Breakpoints: phone by default, `md` tablet, `lg` desktop.
- Interactive targets are at least 44 px high.

## Rendering and caching

- Pages are static: rendered on the first visit, stored in R2 and served without starting Next.js. Do not read `cookies()`, `headers()` or `searchParams` in a page or layout unless it cannot work without them.
- The catalog gets all products at once and filters them in the browser, the chosen filters live in the URL (`useUrlQuery`). Good for a few hundred products per category.
- Read data through `cachedFind` and `cachedFindGlobal`. They tag the page, and the `revalidate*` hooks of a collection or global reset every page with its tag right after an edit. A new collection or global shown on the site needs these hooks.
- There is no time limit on the cache, so nothing on a page may depend on the current date.
- The build has no database: pages rendered during it are empty and deleted by `build:cloudflare`.

## Code

- Build pages from `ui` components, keep components small.
- Server Components by default, `'use client'` only for interactivity.
- Interface text in Ukrainian, code and comments in English.
- Payload copies field descriptions into `payload-types.ts`, so write them as `{ en: '…', uk: '…' }`. The admin shows `uk`, the types get `en`.
