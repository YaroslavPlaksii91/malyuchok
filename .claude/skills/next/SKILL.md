---
name: next
description: Frontend conventions for the Malyuchok store. Use when building or changing pages, components or styles.
---

# Frontend

Next.js App Router, TypeScript, Tailwind CSS 4, Radix primitives, lucide-react icons.

## Structure

- `src/app/(frontend)/` — pages
- `src/components/` — site components
- `src/components/ui/` — design system components
- `src/lib/`, `src/hooks/`, `src/store/` — helpers, hooks, Zustand stores

## Design system

- Tokens live in `src/app/(frontend)/styles.css` under `@theme`. Use them through Tailwind classes, add a new token there before using a new color.
- Every component and token is shown at `/ui-kit` in development. Add new `ui` components to that page.
- Headings: `heading-1`, `heading-2`, `heading-3`. `h1`–`h3` get them by default.
- Layout: `page-container` for page width, `panel` for white cards, `surface-night` for dark blocks. `surface-night` remaps text, border and focus colors for everything inside.
- Forms: wrap controls in `Field`, it links the label, hint and error.
- Breakpoints: phone by default, `md` tablet, `lg` desktop.
- Interactive targets are at least 44 px high.

## Code

- Build pages from `ui` components, keep components small.
- Server Components by default, `'use client'` only for interactivity.
- Interface text in Ukrainian, code and comments in English.
- Payload copies field descriptions into `payload-types.ts`, so write them as `{ en: '…', uk: '…' }`. The admin shows `uk`, the types get `en`.
