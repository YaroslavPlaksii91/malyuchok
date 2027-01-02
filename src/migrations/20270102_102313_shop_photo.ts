import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`shop_photo_id\` integer REFERENCES media(id) ON DELETE SET NULL;`)
  await db.run(sql`CREATE INDEX \`site_settings_shop_photo_idx\` ON \`site_settings\` (\`shop_photo_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`phone\` text,
  	\`address\` text,
  	\`email\` text,
  	\`legal_name\` text,
  	\`tax_code\` text,
  	\`legal_address\` text,
  	\`working_hours\` text,
  	\`instagram\` text,
  	\`facebook\` text,
  	\`tiktok\` text,
  	\`og_image_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "phone", "address", "email", "legal_name", "tax_code", "legal_address", "working_hours", "instagram", "facebook", "tiktok", "og_image_id", "updated_at", "created_at") SELECT "id", "phone", "address", "email", "legal_name", "tax_code", "legal_address", "working_hours", "instagram", "facebook", "tiktok", "og_image_id", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`CREATE INDEX \`site_settings_og_image_idx\` ON \`site_settings\` (\`og_image_id\`);`)
}
