# Claude Code

This project uses multiple skills:

- Payload CMS skill at `.claude/skills/payload/`
- Next.js frontend skill at `.claude/skills/next/`

Start with `.claude/skills/payload/SKILL.md` for backend/CMS tasks, or
`.claude/skills/next/SKILL.md` for frontend tasks.

Then see the Payload skill's `reference/` folder for detailed docs.

## Migrations

Every collection change needs `npm run generate:types` and a migration. The local and the deployed database are both updated by migrations only.

D1 always enforces foreign keys and ignores `PRAGMA foreign_keys=OFF`. When a generated migration rebuilds a table (`__new_…`, then `DROP TABLE`), its child rows get deleted. Keep them the way `drop_reviews_and_brands` does and test on a database with data.

In a rebuild, check the generated `INSERT … SELECT`: a column that the old table lacks is not an error, SQLite writes its quoted name as text.
