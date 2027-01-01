import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(
    sql`UPDATE \`products\` SET \`summary\` = 'Вік: ' || \`age_range\` || ' р.' WHERE \`age_range\` <> '' AND COALESCE(\`summary\`, '') = '';`,
  )
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`age_range\`;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`products\` ADD \`age_range\` text;`)
}
