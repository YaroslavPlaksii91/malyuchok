import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`hero_section_stats\`;`)
  await db.run(sql`DROP TABLE \`hero_section\`;`)
  await db.run(sql`DROP TABLE \`gallery_settings_images\`;`)
  await db.run(sql`DROP TABLE \`gallery_settings\`;`)
  await db.run(sql`DROP TABLE \`why_us_section_items\`;`)
  await db.run(sql`DROP TABLE \`why_us_section\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`is_popular\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`hero_section_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`hero_section\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`hero_section_stats_order_idx\` ON \`hero_section_stats\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`hero_section_stats_parent_id_idx\` ON \`hero_section_stats\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`hero_section\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`badge\` text DEFAULT '🧡 Улюблений магазин 500+ родин',
  	\`heading\` text DEFAULT 'Все для вашої дитини' NOT NULL,
  	\`subheading\` text DEFAULT 'Преміальні коляски, автокрісла, велосипеди, самокати та електромобілі — безпека і якість для кожного віку.',
  	\`background_image_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`background_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`hero_section_background_image_idx\` ON \`hero_section\` (\`background_image_id\`);`)
  await db.run(sql`CREATE TABLE \`gallery_settings_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`gallery_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`gallery_settings_images_order_idx\` ON \`gallery_settings_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`gallery_settings_images_parent_id_idx\` ON \`gallery_settings_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`gallery_settings_images_image_idx\` ON \`gallery_settings_images\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`gallery_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`why_us_section_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text DEFAULT 'shield' NOT NULL,
  	\`color\` text DEFAULT 'green' NOT NULL,
  	\`title\` text NOT NULL,
  	\`description\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`why_us_section\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`why_us_section_items_order_idx\` ON \`why_us_section_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`why_us_section_items_parent_id_idx\` ON \`why_us_section_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`why_us_section\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text DEFAULT 'Чому ми',
  	\`heading\` text DEFAULT 'Ваша довіра — наш пріоритет',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`ALTER TABLE \`products\` ADD \`is_popular\` integer DEFAULT false;`)
}
