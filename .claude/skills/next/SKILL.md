# Frontend (Next.js) Skill

This project uses Next.js (App Router) with TypeScript.

## UI Stack
- UI components: shadcn/ui
- Styling: Tailwind CSS
- Icons: lucide-react (preferred)

If a required shadcn component is missing, install it using:
- `npx shadcn@latest add <component>`

## Code Quality Rules

- Write clean, modular, and highly reusable components
- Prefer composition over duplication
- Keep components small and single-responsibility
- Use TypeScript strictly (avoid `any`)
- Avoid inline styles

## Project Structure

- `app/` — routes and pages
- `components/` — reusable UI components
- `components/ui/` — shadcn components
- `lib/` — utilities and helpers
- `constants/` — global constants (colors, config, enums)
- `hooks/` — custom React hooks

## Styling Rules (Tailwind)

- Use Tailwind for all styling
- Avoid custom CSS unless absolutely necessary
- Do not hardcode colors in components

### Colors

- All colors must be defined in constants
- Never use raw hex values in JSX or Tailwind arbitrary values unless explicitly required
- Prefer semantic naming (e.g. `primary`, `background`, `muted`, `danger`)