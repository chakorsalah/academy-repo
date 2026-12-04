import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`articles_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`content\` text,
  	\`translation_origin\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`articles\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`articles_locales_locale_parent_id_unique\` ON \`articles_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`articles_locales_parent_id_idx\` ON \`articles_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_articles_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_content\` text,
  	\`version_translation_origin\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_articles_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_articles_v_locales_locale_parent_id_unique\` ON \`_articles_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_articles_v_locales_parent_id_idx\` ON \`_articles_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`reports_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`content\` text,
  	\`translation_origin\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`reports\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`reports_locales_locale_parent_id_unique\` ON \`reports_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`reports_locales_parent_id_idx\` ON \`reports_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_reports_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_content\` text,
  	\`version_translation_origin\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_reports_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_reports_v_locales_locale_parent_id_unique\` ON \`_reports_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_reports_v_locales_parent_id_idx\` ON \`_reports_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`books_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`translation_origin\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`books\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`books_locales_locale_parent_id_unique\` ON \`books_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`books_locales_parent_id_idx\` ON \`books_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_books_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_translation_origin\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_books_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_books_v_locales_locale_parent_id_unique\` ON \`_books_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_books_v_locales_parent_id_idx\` ON \`_books_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_sections_items_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_sections_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_sections_items_locales_locale_parent_id_unique\` ON \`pages_sections_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_sections_items_locales_parent_id_idx\` ON \`pages_sections_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_sections_locales\` (
  	\`kicker\` text,
  	\`title\` text,
  	\`text\` text,
  	\`button_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_sections_locales_locale_parent_id_unique\` ON \`pages_sections_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_sections_locales_parent_id_idx\` ON \`pages_sections_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`content\` text,
  	\`translation_origin\` text,
  	\`kicker\` text,
  	\`button_label\` text,
  	\`secondary_label\` text,
  	\`edition\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_locales_locale_parent_id_unique\` ON \`pages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_locales_parent_id_idx\` ON \`pages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_version_sections_items_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_version_sections_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_version_sections_items_locales_locale_parent_id_uni\` ON \`_pages_v_version_sections_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_sections_items_locales_parent_id_idx\` ON \`_pages_v_version_sections_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_version_sections_locales\` (
  	\`kicker\` text,
  	\`title\` text,
  	\`text\` text,
  	\`button_label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_version_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_version_sections_locales_locale_parent_id_unique\` ON \`_pages_v_version_sections_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_sections_locales_parent_id_idx\` ON \`_pages_v_version_sections_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_content\` text,
  	\`version_translation_origin\` text,
  	\`version_kicker\` text,
  	\`version_button_label\` text,
  	\`version_secondary_label\` text,
  	\`version_edition\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_locales_locale_parent_id_unique\` ON \`_pages_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_locales_parent_id_idx\` ON \`_pages_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_navigation_items_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_navigation_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_navigation_items_locales_locale_parent_id_uniq\` ON \`site_settings_navigation_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_navigation_items_locales_parent_id_idx\` ON \`site_settings_navigation_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_navigation_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_navigation_locales_locale_parent_id_unique\` ON \`site_settings_navigation_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_navigation_locales_parent_id_idx\` ON \`site_settings_navigation_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_footer_columns_links_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_footer_columns_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_footer_columns_links_locales_locale_parent_id_\` ON \`site_settings_footer_columns_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_footer_columns_links_locales_parent_id_idx\` ON \`site_settings_footer_columns_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_footer_columns_locales\` (
  	\`title\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_footer_columns\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_footer_columns_locales_locale_parent_id_unique\` ON \`site_settings_footer_columns_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_footer_columns_locales_parent_id_idx\` ON \`site_settings_footer_columns_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_socials_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_socials\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_socials_locales_locale_parent_id_unique\` ON \`site_settings_socials_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_socials_locales_parent_id_idx\` ON \`site_settings_socials_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_locales\` (
  	\`brand_name\` text,
  	\`tagline\` text,
  	\`footer_text\` text,
  	\`copyright\` text,
  	\`hours\` text,
  	\`translation_origin\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_locales_locale_parent_id_unique\` ON \`site_settings_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_locales_parent_id_idx\` ON \`site_settings_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_navigation_items_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_navigation_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_version_navigation_items_locales_locale_par\` ON \`_site_settings_v_version_navigation_items_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_navigation_items_locales_parent_idx\` ON \`_site_settings_v_version_navigation_items_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_navigation_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_version_navigation_locales_locale_parent_id\` ON \`_site_settings_v_version_navigation_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_navigation_locales_parent_id_idx\` ON \`_site_settings_v_version_navigation_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_footer_columns_links_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_footer_columns_links\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_version_footer_columns_links_locales_locale\` ON \`_site_settings_v_version_footer_columns_links_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_footer_columns_links_locales_pa_idx\` ON \`_site_settings_v_version_footer_columns_links_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_footer_columns_locales\` (
  	\`title\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_footer_columns\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_version_footer_columns_locales_locale_paren\` ON \`_site_settings_v_version_footer_columns_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_footer_columns_locales_parent_i_idx\` ON \`_site_settings_v_version_footer_columns_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_socials_locales\` (
  	\`label\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_socials\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_version_socials_locales_locale_parent_id_un\` ON \`_site_settings_v_version_socials_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_socials_locales_parent_id_idx\` ON \`_site_settings_v_version_socials_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_locales\` (
  	\`version_brand_name\` text,
  	\`version_tagline\` text,
  	\`version_footer_text\` text,
  	\`version_copyright\` text,
  	\`version_hours\` text,
  	\`version_translation_origin\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_locales_locale_parent_id_unique\` ON \`_site_settings_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_locales_parent_id_idx\` ON \`_site_settings_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`_articles_v\` ADD \`snapshot\` integer;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` ADD \`published_locale\` text;`)
  await db.run(sql`CREATE INDEX \`_articles_v_snapshot_idx\` ON \`_articles_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_articles_v_published_locale_idx\` ON \`_articles_v\` (\`published_locale\`);`)
  // Keep every existing text: copy it into the new tables as the French version before the old columns are removed.
  await db.run(sql`INSERT INTO \`articles_locales\` (\`title\`, \`summary\`, \`content\`, \`seo_title\`, \`seo_description\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, \`summary\`, \`content\`, \`seo_title\`, \`seo_description\`, 'fr', \`id\` FROM \`articles\`;`)
  await db.run(sql`INSERT INTO \`_articles_v_locales\` (\`version_title\`, \`version_summary\`, \`version_content\`, \`version_seo_title\`, \`version_seo_description\`, \`_locale\`, \`_parent_id\`) SELECT \`version_title\`, \`version_summary\`, \`version_content\`, \`version_seo_title\`, \`version_seo_description\`, 'fr', \`id\` FROM \`_articles_v\`;`)
  await db.run(sql`INSERT INTO \`reports_locales\` (\`title\`, \`summary\`, \`content\`, \`seo_title\`, \`seo_description\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, \`summary\`, \`content\`, \`seo_title\`, \`seo_description\`, 'fr', \`id\` FROM \`reports\`;`)
  await db.run(sql`INSERT INTO \`_reports_v_locales\` (\`version_title\`, \`version_summary\`, \`version_content\`, \`version_seo_title\`, \`version_seo_description\`, \`_locale\`, \`_parent_id\`) SELECT \`version_title\`, \`version_summary\`, \`version_content\`, \`version_seo_title\`, \`version_seo_description\`, 'fr', \`id\` FROM \`_reports_v\`;`)
  await db.run(sql`INSERT INTO \`books_locales\` (\`title\`, \`summary\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, \`summary\`, 'fr', \`id\` FROM \`books\`;`)
  await db.run(sql`INSERT INTO \`_books_v_locales\` (\`version_title\`, \`version_summary\`, \`_locale\`, \`_parent_id\`) SELECT \`version_title\`, \`version_summary\`, 'fr', \`id\` FROM \`_books_v\`;`)
  await db.run(sql`INSERT INTO \`pages_sections_items_locales\` (\`title\`, \`text\`, \`label\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, \`text\`, \`label\`, 'fr', \`id\` FROM \`pages_sections_items\`;`)
  await db.run(sql`INSERT INTO \`pages_sections_locales\` (\`kicker\`, \`title\`, \`text\`, \`button_label\`, \`_locale\`, \`_parent_id\`) SELECT \`kicker\`, \`title\`, \`text\`, \`button_label\`, 'fr', \`id\` FROM \`pages_sections\`;`)
  await db.run(sql`INSERT INTO \`pages_locales\` (\`title\`, \`summary\`, \`content\`, \`kicker\`, \`button_label\`, \`secondary_label\`, \`edition\`, \`seo_title\`, \`seo_description\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, \`summary\`, \`content\`, \`kicker\`, \`button_label\`, \`secondary_label\`, \`edition\`, \`seo_title\`, \`seo_description\`, 'fr', \`id\` FROM \`pages\`;`)
  await db.run(sql`INSERT INTO \`_pages_v_version_sections_items_locales\` (\`title\`, \`text\`, \`label\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, \`text\`, \`label\`, 'fr', \`id\` FROM \`_pages_v_version_sections_items\`;`)
  await db.run(sql`INSERT INTO \`_pages_v_version_sections_locales\` (\`kicker\`, \`title\`, \`text\`, \`button_label\`, \`_locale\`, \`_parent_id\`) SELECT \`kicker\`, \`title\`, \`text\`, \`button_label\`, 'fr', \`id\` FROM \`_pages_v_version_sections\`;`)
  await db.run(sql`INSERT INTO \`_pages_v_locales\` (\`version_title\`, \`version_summary\`, \`version_content\`, \`version_kicker\`, \`version_button_label\`, \`version_secondary_label\`, \`version_edition\`, \`version_seo_title\`, \`version_seo_description\`, \`_locale\`, \`_parent_id\`) SELECT \`version_title\`, \`version_summary\`, \`version_content\`, \`version_kicker\`, \`version_button_label\`, \`version_secondary_label\`, \`version_edition\`, \`version_seo_title\`, \`version_seo_description\`, 'fr', \`id\` FROM \`_pages_v\`;`)
  await db.run(sql`INSERT INTO \`site_settings_navigation_items_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`site_settings_navigation_items\`;`)
  await db.run(sql`INSERT INTO \`site_settings_navigation_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`site_settings_navigation\`;`)
  await db.run(sql`INSERT INTO \`site_settings_footer_columns_links_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`site_settings_footer_columns_links\`;`)
  await db.run(sql`INSERT INTO \`site_settings_footer_columns_locales\` (\`title\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, 'fr', \`id\` FROM \`site_settings_footer_columns\`;`)
  await db.run(sql`INSERT INTO \`site_settings_socials_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`site_settings_socials\`;`)
  await db.run(sql`INSERT INTO \`site_settings_locales\` (\`brand_name\`, \`tagline\`, \`footer_text\`, \`copyright\`, \`hours\`, \`_locale\`, \`_parent_id\`) SELECT \`brand_name\`, \`tagline\`, \`footer_text\`, \`copyright\`, \`hours\`, 'fr', \`id\` FROM \`site_settings\`;`)
  await db.run(sql`INSERT INTO \`_site_settings_v_version_navigation_items_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`_site_settings_v_version_navigation_items\`;`)
  await db.run(sql`INSERT INTO \`_site_settings_v_version_navigation_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`_site_settings_v_version_navigation\`;`)
  await db.run(sql`INSERT INTO \`_site_settings_v_version_footer_columns_links_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`_site_settings_v_version_footer_columns_links\`;`)
  await db.run(sql`INSERT INTO \`_site_settings_v_version_footer_columns_locales\` (\`title\`, \`_locale\`, \`_parent_id\`) SELECT \`title\`, 'fr', \`id\` FROM \`_site_settings_v_version_footer_columns\`;`)
  await db.run(sql`INSERT INTO \`_site_settings_v_version_socials_locales\` (\`label\`, \`_locale\`, \`_parent_id\`) SELECT \`label\`, 'fr', \`id\` FROM \`_site_settings_v_version_socials\`;`)
  await db.run(sql`INSERT INTO \`_site_settings_v_locales\` (\`version_brand_name\`, \`version_tagline\`, \`version_footer_text\`, \`version_copyright\`, \`version_hours\`, \`_locale\`, \`_parent_id\`) SELECT \`version_brand_name\`, \`version_tagline\`, \`version_footer_text\`, \`version_copyright\`, \`version_hours\`, 'fr', \`id\` FROM \`_site_settings_v\`;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` DROP COLUMN \`version_title\`;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` DROP COLUMN \`version_summary\`;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` DROP COLUMN \`version_content\`;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` DROP COLUMN \`version_seo_title\`;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` DROP COLUMN \`version_seo_description\`;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` ADD \`snapshot\` integer;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` ADD \`published_locale\` text;`)
  await db.run(sql`CREATE INDEX \`_reports_v_snapshot_idx\` ON \`_reports_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_reports_v_published_locale_idx\` ON \`_reports_v\` (\`published_locale\`);`)
  await db.run(sql`ALTER TABLE \`_reports_v\` DROP COLUMN \`version_title\`;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` DROP COLUMN \`version_summary\`;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` DROP COLUMN \`version_content\`;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` DROP COLUMN \`version_seo_title\`;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` DROP COLUMN \`version_seo_description\`;`)
  await db.run(sql`ALTER TABLE \`_books_v\` ADD \`snapshot\` integer;`)
  await db.run(sql`ALTER TABLE \`_books_v\` ADD \`published_locale\` text;`)
  await db.run(sql`CREATE INDEX \`_books_v_snapshot_idx\` ON \`_books_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_books_v_published_locale_idx\` ON \`_books_v\` (\`published_locale\`);`)
  await db.run(sql`ALTER TABLE \`_books_v\` DROP COLUMN \`version_title\`;`)
  await db.run(sql`ALTER TABLE \`_books_v\` DROP COLUMN \`version_summary\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`snapshot\` integer;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`published_locale\` text;`)
  await db.run(sql`CREATE INDEX \`_pages_v_snapshot_idx\` ON \`_pages_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_published_locale_idx\` ON \`_pages_v\` (\`published_locale\`);`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_title\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_summary\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_content\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_button_label\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_secondary_label\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_edition\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_seo_title\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_seo_description\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`snapshot\` integer;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`published_locale\` text;`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_snapshot_idx\` ON \`_site_settings_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_published_locale_idx\` ON \`_site_settings_v\` (\`published_locale\`);`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_brand_name\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_tagline\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_footer_text\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_copyright\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_hours\`;`)
  await db.run(sql`ALTER TABLE \`articles\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`articles\` DROP COLUMN \`summary\`;`)
  await db.run(sql`ALTER TABLE \`articles\` DROP COLUMN \`content\`;`)
  await db.run(sql`ALTER TABLE \`articles\` DROP COLUMN \`seo_title\`;`)
  await db.run(sql`ALTER TABLE \`articles\` DROP COLUMN \`seo_description\`;`)
  await db.run(sql`ALTER TABLE \`reports\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`reports\` DROP COLUMN \`summary\`;`)
  await db.run(sql`ALTER TABLE \`reports\` DROP COLUMN \`content\`;`)
  await db.run(sql`ALTER TABLE \`reports\` DROP COLUMN \`seo_title\`;`)
  await db.run(sql`ALTER TABLE \`reports\` DROP COLUMN \`seo_description\`;`)
  await db.run(sql`ALTER TABLE \`books\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`books\` DROP COLUMN \`summary\`;`)
  await db.run(sql`ALTER TABLE \`pages_sections_items\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`pages_sections_items\` DROP COLUMN \`text\`;`)
  await db.run(sql`ALTER TABLE \`pages_sections_items\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` DROP COLUMN \`kicker\`;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` DROP COLUMN \`text\`;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` DROP COLUMN \`button_label\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`summary\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`content\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`kicker\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`button_label\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`secondary_label\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`edition\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`seo_title\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`seo_description\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections_items\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections_items\` DROP COLUMN \`text\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections_items\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` DROP COLUMN \`kicker\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` DROP COLUMN \`text\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` DROP COLUMN \`button_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_navigation_items\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_navigation\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_footer_columns_links\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_footer_columns\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_socials\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`brand_name\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`tagline\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`footer_text\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`copyright\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`hours\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_navigation_items\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_navigation\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_footer_columns_links\` DROP COLUMN \`label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_footer_columns\` DROP COLUMN \`title\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_socials\` DROP COLUMN \`label\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`articles_locales\`;`)
  await db.run(sql`DROP TABLE \`_articles_v_locales\`;`)
  await db.run(sql`DROP TABLE \`reports_locales\`;`)
  await db.run(sql`DROP TABLE \`_reports_v_locales\`;`)
  await db.run(sql`DROP TABLE \`books_locales\`;`)
  await db.run(sql`DROP TABLE \`_books_v_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_sections_items_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_sections_locales\`;`)
  await db.run(sql`DROP TABLE \`pages_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_version_sections_items_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_version_sections_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_navigation_items_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_navigation_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_footer_columns_links_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_footer_columns_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_socials_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_navigation_items_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_navigation_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_footer_columns_links_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_footer_columns_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_socials_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_locales\`;`)
  await db.run(sql`DROP INDEX \`_articles_v_snapshot_idx\`;`)
  await db.run(sql`DROP INDEX \`_articles_v_published_locale_idx\`;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` ADD \`version_title\` text;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` ADD \`version_summary\` text;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` ADD \`version_content\` text;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` ADD \`version_seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` ADD \`version_seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` DROP COLUMN \`snapshot\`;`)
  await db.run(sql`ALTER TABLE \`_articles_v\` DROP COLUMN \`published_locale\`;`)
  await db.run(sql`DROP INDEX \`_reports_v_snapshot_idx\`;`)
  await db.run(sql`DROP INDEX \`_reports_v_published_locale_idx\`;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` ADD \`version_title\` text;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` ADD \`version_summary\` text;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` ADD \`version_content\` text;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` ADD \`version_seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` ADD \`version_seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` DROP COLUMN \`snapshot\`;`)
  await db.run(sql`ALTER TABLE \`_reports_v\` DROP COLUMN \`published_locale\`;`)
  await db.run(sql`DROP INDEX \`_books_v_snapshot_idx\`;`)
  await db.run(sql`DROP INDEX \`_books_v_published_locale_idx\`;`)
  await db.run(sql`ALTER TABLE \`_books_v\` ADD \`version_title\` text;`)
  await db.run(sql`ALTER TABLE \`_books_v\` ADD \`version_summary\` text;`)
  await db.run(sql`ALTER TABLE \`_books_v\` DROP COLUMN \`snapshot\`;`)
  await db.run(sql`ALTER TABLE \`_books_v\` DROP COLUMN \`published_locale\`;`)
  await db.run(sql`DROP INDEX \`_pages_v_snapshot_idx\`;`)
  await db.run(sql`DROP INDEX \`_pages_v_published_locale_idx\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_title\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_summary\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_content\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_button_label\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_secondary_label\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_edition\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`snapshot\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`published_locale\`;`)
  await db.run(sql`DROP INDEX \`_site_settings_v_snapshot_idx\`;`)
  await db.run(sql`DROP INDEX \`_site_settings_v_published_locale_idx\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_brand_name\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_tagline\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_footer_text\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_copyright\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_hours\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`snapshot\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`published_locale\`;`)
  await db.run(sql`ALTER TABLE \`articles\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`articles\` ADD \`summary\` text;`)
  await db.run(sql`ALTER TABLE \`articles\` ADD \`content\` text;`)
  await db.run(sql`ALTER TABLE \`articles\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`articles\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`reports\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`reports\` ADD \`summary\` text;`)
  await db.run(sql`ALTER TABLE \`reports\` ADD \`content\` text;`)
  await db.run(sql`ALTER TABLE \`reports\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`reports\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`books\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`books\` ADD \`summary\` text;`)
  await db.run(sql`ALTER TABLE \`pages_sections_items\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`pages_sections_items\` ADD \`text\` text;`)
  await db.run(sql`ALTER TABLE \`pages_sections_items\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` ADD \`kicker\` text;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` ADD \`text\` text;`)
  await db.run(sql`ALTER TABLE \`pages_sections\` ADD \`button_label\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`summary\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`content\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`kicker\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`button_label\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`secondary_label\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`edition\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`seo_description\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections_items\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections_items\` ADD \`text\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections_items\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` ADD \`kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` ADD \`text\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v_version_sections\` ADD \`button_label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_navigation_items\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_navigation\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_footer_columns_links\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_footer_columns\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_socials\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`brand_name\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`tagline\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`footer_text\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`copyright\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`hours\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_navigation_items\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_navigation\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_footer_columns_links\` ADD \`label\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_footer_columns\` ADD \`title\` text;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v_version_socials\` ADD \`label\` text;`)
}
