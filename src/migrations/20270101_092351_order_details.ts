import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`__new_orders_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`product_id\` integer,
  	\`title\` text,
  	\`price\` numeric,
  	\`quantity\` numeric DEFAULT 1 NOT NULL,
  	FOREIGN KEY (\`product_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`orders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_orders_items\`("_order", "_parent_id", "id", "product_id", "title", "price", "quantity") SELECT i._order, i._parent_id, i.id, i.product_id, p.title, p.price, i.quantity FROM \`orders_items\` i LEFT JOIN \`products\` p ON p.id = i.product_id;`)
  await db.run(sql`DROP TABLE \`orders_items\`;`)
  await db.run(sql`ALTER TABLE \`__new_orders_items\` RENAME TO \`orders_items\`;`)
  await db.run(sql`CREATE INDEX \`orders_items_order_idx\` ON \`orders_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`orders_items_parent_id_idx\` ON \`orders_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`orders_items_product_idx\` ON \`orders_items\` (\`product_id\`);`)
  await db.run(sql`ALTER TABLE \`orders\` ADD \`delivery\` text DEFAULT 'nova_poshta' NOT NULL;`)
  await db.run(sql`ALTER TABLE \`orders\` ADD \`city\` text;`)
  await db.run(sql`ALTER TABLE \`orders\` ADD \`branch\` text;`)
  await db.run(sql`ALTER TABLE \`orders\` ADD \`total\` numeric;`)

  // Older orders kept the delivery method inside the comment
  await db.run(
    sql`UPDATE \`orders\` SET \`delivery\` = 'pickup' WHERE \`comment\` LIKE '%Самовивіз%';`,
  )
  await db.run(
    sql`UPDATE \`orders\` SET \`total\` = (SELECT SUM(\`price\` * \`quantity\`) FROM \`orders_items\` WHERE \`_parent_id\` = \`orders\`.\`id\`);`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`__new_orders_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`product_id\` integer NOT NULL,
  	\`quantity\` numeric DEFAULT 1 NOT NULL,
  	FOREIGN KEY (\`product_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`orders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_orders_items\`("_order", "_parent_id", "id", "product_id", "quantity") SELECT "_order", "_parent_id", "id", "product_id", "quantity" FROM \`orders_items\` WHERE "product_id" IS NOT NULL;`)
  await db.run(sql`DROP TABLE \`orders_items\`;`)
  await db.run(sql`ALTER TABLE \`__new_orders_items\` RENAME TO \`orders_items\`;`)
  await db.run(sql`CREATE INDEX \`orders_items_order_idx\` ON \`orders_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`orders_items_parent_id_idx\` ON \`orders_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`orders_items_product_idx\` ON \`orders_items\` (\`product_id\`);`)
  await db.run(sql`ALTER TABLE \`orders\` DROP COLUMN \`delivery\`;`)
  await db.run(sql`ALTER TABLE \`orders\` DROP COLUMN \`city\`;`)
  await db.run(sql`ALTER TABLE \`orders\` DROP COLUMN \`branch\`;`)
  await db.run(sql`ALTER TABLE \`orders\` DROP COLUMN \`total\`;`)
}
