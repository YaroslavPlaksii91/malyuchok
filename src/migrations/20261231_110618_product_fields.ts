import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'
import { slugify } from '../lib/slug'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`categories_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`categories_texts_order_parent\` ON \`categories_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`products_defects\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`description\` text,
  	\`photo_id\` integer,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_defects_order_idx\` ON \`products_defects\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_defects_parent_id_idx\` ON \`products_defects\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`products_defects_photo_idx\` ON \`products_defects\` (\`photo_id\`);`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`summary\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`usage_notes\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`slug\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`availability\` text DEFAULT 'in_stock' NOT NULL;`)
  await db.run(sql`CREATE UNIQUE INDEX \`products_slug_idx\` ON \`products\` (\`slug\`);`)
  await db.run(sql`UPDATE \`products\` SET \`availability\` = 'expected' WHERE \`in_stock\` = false;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`in_stock\`;`)

  const products = await db.all<{ id: number; title: string }>(
    sql`SELECT \`id\`, \`title\` FROM \`products\`;`,
  )
  const taken = new Set<string>()
  for (const { id, title } of products) {
    const base = slugify(title) || 'tovar'
    const slug = taken.has(base) ? `${base}-${id}` : base
    taken.add(slug)
    await db.run(sql`UPDATE \`products\` SET \`slug\` = ${slug} WHERE \`id\` = ${id};`)
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`categories_texts\`;`)
  await db.run(sql`DROP TABLE \`products_defects\`;`)
  await db.run(sql`DROP INDEX \`products_slug_idx\`;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`in_stock\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`summary\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`usage_notes\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`slug\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`availability\`;`)
}
