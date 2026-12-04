import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('fr', 'en', 'es');
  CREATE TYPE "public"."enum__articles_v_published_locale" AS ENUM('fr', 'en', 'es');
  CREATE TYPE "public"."enum__reports_v_published_locale" AS ENUM('fr', 'en', 'es');
  CREATE TYPE "public"."enum__books_v_published_locale" AS ENUM('fr', 'en', 'es');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('fr', 'en', 'es');
  CREATE TYPE "public"."enum__site_settings_v_published_locale" AS ENUM('fr', 'en', 'es');
  CREATE TABLE "articles_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"content" jsonb,
  	"translation_origin" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_translation_origin" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "reports_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"content" jsonb,
  	"translation_origin" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_reports_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_translation_origin" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "books_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"translation_origin" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_books_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_translation_origin" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_sections_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_sections_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"content" jsonb,
  	"translation_origin" varchar,
  	"kicker" varchar,
  	"button_label" varchar,
  	"secondary_label" varchar,
  	"edition" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_version_sections_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_version_sections_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"text" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_translation_origin" varchar,
  	"version_kicker" varchar,
  	"version_button_label" varchar,
  	"version_secondary_label" varchar,
  	"version_edition" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_navigation_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_navigation_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_socials_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_locales" (
  	"brand_name" varchar,
  	"tagline" varchar,
  	"footer_text" varchar,
  	"copyright" varchar,
  	"hours" varchar,
  	"translation_origin" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_navigation_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_navigation_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_footer_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_footer_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_socials_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_locales" (
  	"version_brand_name" varchar,
  	"version_tagline" varchar,
  	"version_footer_text" varchar,
  	"version_copyright" varchar,
  	"version_hours" varchar,
  	"version_translation_origin" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "_articles_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_articles_v" ADD COLUMN "published_locale" "enum__articles_v_published_locale";
  ALTER TABLE "_reports_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_reports_v" ADD COLUMN "published_locale" "enum__reports_v_published_locale";
  ALTER TABLE "_books_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_books_v" ADD COLUMN "published_locale" "enum__books_v_published_locale";
  ALTER TABLE "_pages_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "published_locale" "enum__pages_v_published_locale";
  ALTER TABLE "_site_settings_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_site_settings_v" ADD COLUMN "published_locale" "enum__site_settings_v_published_locale";
  ALTER TABLE "articles_locales" ADD CONSTRAINT "articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_locales" ADD CONSTRAINT "_articles_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reports_locales" ADD CONSTRAINT "reports_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reports_v_locales" ADD CONSTRAINT "_reports_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books_locales" ADD CONSTRAINT "books_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_books_v_locales" ADD CONSTRAINT "_books_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_books_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_sections_items_locales" ADD CONSTRAINT "pages_sections_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_sections_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_sections_locales" ADD CONSTRAINT "pages_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_sections_items_locales" ADD CONSTRAINT "_pages_v_version_sections_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_sections_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_sections_locales" ADD CONSTRAINT "_pages_v_version_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_navigation_items_locales" ADD CONSTRAINT "site_settings_navigation_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_navigation_locales" ADD CONSTRAINT "site_settings_navigation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_columns_links_locales" ADD CONSTRAINT "site_settings_footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_columns_locales" ADD CONSTRAINT "site_settings_footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_socials_locales" ADD CONSTRAINT "site_settings_socials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_socials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_navigation_items_locales" ADD CONSTRAINT "_site_settings_v_version_navigation_items_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v_version_navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_navigation_locales" ADD CONSTRAINT "_site_settings_v_version_navigation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v_version_navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_footer_columns_links_locales" ADD CONSTRAINT "_site_settings_v_version_footer_columns_links_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v_version_footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_footer_columns_locales" ADD CONSTRAINT "_site_settings_v_version_footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v_version_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_socials_locales" ADD CONSTRAINT "_site_settings_v_version_socials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v_version_socials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_locales" ADD CONSTRAINT "_site_settings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "articles_locales_locale_parent_id_unique" ON "articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_locales_parent_id_idx" ON "articles_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_articles_v_locales_locale_parent_id_unique" ON "_articles_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_locales_parent_id_idx" ON "_articles_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "reports_locales_locale_parent_id_unique" ON "reports_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "reports_locales_parent_id_idx" ON "reports_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_reports_v_locales_locale_parent_id_unique" ON "_reports_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_reports_v_locales_parent_id_idx" ON "_reports_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "books_locales_locale_parent_id_unique" ON "books_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "books_locales_parent_id_idx" ON "books_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_books_v_locales_locale_parent_id_unique" ON "_books_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_books_v_locales_parent_id_idx" ON "_books_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_sections_items_locales_locale_parent_id_unique" ON "pages_sections_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_sections_items_locales_parent_id_idx" ON "pages_sections_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_sections_locales_locale_parent_id_unique" ON "pages_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_sections_locales_parent_id_idx" ON "pages_sections_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_sections_items_locales_locale_parent_id_uni" ON "_pages_v_version_sections_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_sections_items_locales_parent_id_idx" ON "_pages_v_version_sections_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_sections_locales_locale_parent_id_unique" ON "_pages_v_version_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_sections_locales_parent_id_idx" ON "_pages_v_version_sections_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_navigation_items_locales_locale_parent_id_uniq" ON "site_settings_navigation_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_navigation_items_locales_parent_id_idx" ON "site_settings_navigation_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_navigation_locales_locale_parent_id_unique" ON "site_settings_navigation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_navigation_locales_parent_id_idx" ON "site_settings_navigation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_columns_links_locales_locale_parent_id_" ON "site_settings_footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_columns_links_locales_parent_id_idx" ON "site_settings_footer_columns_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_columns_locales_locale_parent_id_unique" ON "site_settings_footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_columns_locales_parent_id_idx" ON "site_settings_footer_columns_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_socials_locales_locale_parent_id_unique" ON "site_settings_socials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_socials_locales_parent_id_idx" ON "site_settings_socials_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_site_settings_v_version_navigation_items_locales_locale_par" ON "_site_settings_v_version_navigation_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_navigation_items_locales_parent_idx" ON "_site_settings_v_version_navigation_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_site_settings_v_version_navigation_locales_locale_parent_id" ON "_site_settings_v_version_navigation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_navigation_locales_parent_id_idx" ON "_site_settings_v_version_navigation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_site_settings_v_version_footer_columns_links_locales_locale" ON "_site_settings_v_version_footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_footer_columns_links_locales_pa_idx" ON "_site_settings_v_version_footer_columns_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_site_settings_v_version_footer_columns_locales_locale_paren" ON "_site_settings_v_version_footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_footer_columns_locales_parent_i_idx" ON "_site_settings_v_version_footer_columns_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_site_settings_v_version_socials_locales_locale_parent_id_un" ON "_site_settings_v_version_socials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_socials_locales_parent_id_idx" ON "_site_settings_v_version_socials_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_site_settings_v_locales_locale_parent_id_unique" ON "_site_settings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_locales_parent_id_idx" ON "_site_settings_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_snapshot_idx" ON "_articles_v" USING btree ("snapshot");
  CREATE INDEX "_articles_v_published_locale_idx" ON "_articles_v" USING btree ("published_locale");
  CREATE INDEX "_reports_v_snapshot_idx" ON "_reports_v" USING btree ("snapshot");
  CREATE INDEX "_reports_v_published_locale_idx" ON "_reports_v" USING btree ("published_locale");
  CREATE INDEX "_books_v_snapshot_idx" ON "_books_v" USING btree ("snapshot");
  CREATE INDEX "_books_v_published_locale_idx" ON "_books_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_site_settings_v_snapshot_idx" ON "_site_settings_v" USING btree ("snapshot");
  CREATE INDEX "_site_settings_v_published_locale_idx" ON "_site_settings_v" USING btree ("published_locale");
  -- Keep every existing text: copy it into the new tables as the French version before the old columns are removed.
  INSERT INTO "articles_locales" ("title", "summary", "content", "seo_title", "seo_description", "_locale", "_parent_id") SELECT "title", "summary", "content", "seo_title", "seo_description", 'fr', "id" FROM "articles";
  INSERT INTO "_articles_v_locales" ("version_title", "version_summary", "version_content", "version_seo_title", "version_seo_description", "_locale", "_parent_id") SELECT "version_title", "version_summary", "version_content", "version_seo_title", "version_seo_description", 'fr', "id" FROM "_articles_v";
  INSERT INTO "reports_locales" ("title", "summary", "content", "seo_title", "seo_description", "_locale", "_parent_id") SELECT "title", "summary", "content", "seo_title", "seo_description", 'fr', "id" FROM "reports";
  INSERT INTO "_reports_v_locales" ("version_title", "version_summary", "version_content", "version_seo_title", "version_seo_description", "_locale", "_parent_id") SELECT "version_title", "version_summary", "version_content", "version_seo_title", "version_seo_description", 'fr', "id" FROM "_reports_v";
  INSERT INTO "books_locales" ("title", "summary", "_locale", "_parent_id") SELECT "title", "summary", 'fr', "id" FROM "books";
  INSERT INTO "_books_v_locales" ("version_title", "version_summary", "_locale", "_parent_id") SELECT "version_title", "version_summary", 'fr', "id" FROM "_books_v";
  INSERT INTO "pages_sections_items_locales" ("title", "text", "label", "_locale", "_parent_id") SELECT "title", "text", "label", 'fr', "id" FROM "pages_sections_items";
  INSERT INTO "pages_sections_locales" ("kicker", "title", "text", "button_label", "_locale", "_parent_id") SELECT "kicker", "title", "text", "button_label", 'fr', "id" FROM "pages_sections";
  INSERT INTO "pages_locales" ("title", "summary", "content", "kicker", "button_label", "secondary_label", "edition", "seo_title", "seo_description", "_locale", "_parent_id") SELECT "title", "summary", "content", "kicker", "button_label", "secondary_label", "edition", "seo_title", "seo_description", 'fr', "id" FROM "pages";
  INSERT INTO "_pages_v_version_sections_items_locales" ("title", "text", "label", "_locale", "_parent_id") SELECT "title", "text", "label", 'fr', "id" FROM "_pages_v_version_sections_items";
  INSERT INTO "_pages_v_version_sections_locales" ("kicker", "title", "text", "button_label", "_locale", "_parent_id") SELECT "kicker", "title", "text", "button_label", 'fr', "id" FROM "_pages_v_version_sections";
  INSERT INTO "_pages_v_locales" ("version_title", "version_summary", "version_content", "version_kicker", "version_button_label", "version_secondary_label", "version_edition", "version_seo_title", "version_seo_description", "_locale", "_parent_id") SELECT "version_title", "version_summary", "version_content", "version_kicker", "version_button_label", "version_secondary_label", "version_edition", "version_seo_title", "version_seo_description", 'fr', "id" FROM "_pages_v";
  INSERT INTO "site_settings_navigation_items_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_navigation_items";
  INSERT INTO "site_settings_navigation_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_navigation";
  INSERT INTO "site_settings_footer_columns_links_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_footer_columns_links";
  INSERT INTO "site_settings_footer_columns_locales" ("title", "_locale", "_parent_id") SELECT "title", 'fr', "id" FROM "site_settings_footer_columns";
  INSERT INTO "site_settings_socials_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "site_settings_socials";
  INSERT INTO "site_settings_locales" ("brand_name", "tagline", "footer_text", "copyright", "hours", "_locale", "_parent_id") SELECT "brand_name", "tagline", "footer_text", "copyright", "hours", 'fr', "id" FROM "site_settings";
  INSERT INTO "_site_settings_v_version_navigation_items_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "_site_settings_v_version_navigation_items";
  INSERT INTO "_site_settings_v_version_navigation_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "_site_settings_v_version_navigation";
  INSERT INTO "_site_settings_v_version_footer_columns_links_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "_site_settings_v_version_footer_columns_links";
  INSERT INTO "_site_settings_v_version_footer_columns_locales" ("title", "_locale", "_parent_id") SELECT "title", 'fr', "id" FROM "_site_settings_v_version_footer_columns";
  INSERT INTO "_site_settings_v_version_socials_locales" ("label", "_locale", "_parent_id") SELECT "label", 'fr', "id" FROM "_site_settings_v_version_socials";
  INSERT INTO "_site_settings_v_locales" ("version_brand_name", "version_tagline", "version_footer_text", "version_copyright", "version_hours", "_locale", "_parent_id") SELECT "version_brand_name", "version_tagline", "version_footer_text", "version_copyright", "version_hours", 'fr', "id" FROM "_site_settings_v";
  ALTER TABLE "articles" DROP COLUMN "title";
  ALTER TABLE "articles" DROP COLUMN "summary";
  ALTER TABLE "articles" DROP COLUMN "content";
  ALTER TABLE "articles" DROP COLUMN "seo_title";
  ALTER TABLE "articles" DROP COLUMN "seo_description";
  ALTER TABLE "_articles_v" DROP COLUMN "version_title";
  ALTER TABLE "_articles_v" DROP COLUMN "version_summary";
  ALTER TABLE "_articles_v" DROP COLUMN "version_content";
  ALTER TABLE "_articles_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "_articles_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "reports" DROP COLUMN "title";
  ALTER TABLE "reports" DROP COLUMN "summary";
  ALTER TABLE "reports" DROP COLUMN "content";
  ALTER TABLE "reports" DROP COLUMN "seo_title";
  ALTER TABLE "reports" DROP COLUMN "seo_description";
  ALTER TABLE "_reports_v" DROP COLUMN "version_title";
  ALTER TABLE "_reports_v" DROP COLUMN "version_summary";
  ALTER TABLE "_reports_v" DROP COLUMN "version_content";
  ALTER TABLE "_reports_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "_reports_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "books" DROP COLUMN "title";
  ALTER TABLE "books" DROP COLUMN "summary";
  ALTER TABLE "_books_v" DROP COLUMN "version_title";
  ALTER TABLE "_books_v" DROP COLUMN "version_summary";
  ALTER TABLE "pages_sections_items" DROP COLUMN "title";
  ALTER TABLE "pages_sections_items" DROP COLUMN "text";
  ALTER TABLE "pages_sections_items" DROP COLUMN "label";
  ALTER TABLE "pages_sections" DROP COLUMN "kicker";
  ALTER TABLE "pages_sections" DROP COLUMN "title";
  ALTER TABLE "pages_sections" DROP COLUMN "text";
  ALTER TABLE "pages_sections" DROP COLUMN "button_label";
  ALTER TABLE "pages" DROP COLUMN "title";
  ALTER TABLE "pages" DROP COLUMN "summary";
  ALTER TABLE "pages" DROP COLUMN "content";
  ALTER TABLE "pages" DROP COLUMN "kicker";
  ALTER TABLE "pages" DROP COLUMN "button_label";
  ALTER TABLE "pages" DROP COLUMN "secondary_label";
  ALTER TABLE "pages" DROP COLUMN "edition";
  ALTER TABLE "pages" DROP COLUMN "seo_title";
  ALTER TABLE "pages" DROP COLUMN "seo_description";
  ALTER TABLE "_pages_v_version_sections_items" DROP COLUMN "title";
  ALTER TABLE "_pages_v_version_sections_items" DROP COLUMN "text";
  ALTER TABLE "_pages_v_version_sections_items" DROP COLUMN "label";
  ALTER TABLE "_pages_v_version_sections" DROP COLUMN "kicker";
  ALTER TABLE "_pages_v_version_sections" DROP COLUMN "title";
  ALTER TABLE "_pages_v_version_sections" DROP COLUMN "text";
  ALTER TABLE "_pages_v_version_sections" DROP COLUMN "button_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_summary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_content";
  ALTER TABLE "_pages_v" DROP COLUMN "version_kicker";
  ALTER TABLE "_pages_v" DROP COLUMN "version_button_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_secondary_label";
  ALTER TABLE "_pages_v" DROP COLUMN "version_edition";
  ALTER TABLE "_pages_v" DROP COLUMN "version_seo_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_seo_description";
  ALTER TABLE "site_settings_navigation_items" DROP COLUMN "label";
  ALTER TABLE "site_settings_navigation" DROP COLUMN "label";
  ALTER TABLE "site_settings_footer_columns_links" DROP COLUMN "label";
  ALTER TABLE "site_settings_footer_columns" DROP COLUMN "title";
  ALTER TABLE "site_settings_socials" DROP COLUMN "label";
  ALTER TABLE "site_settings" DROP COLUMN "brand_name";
  ALTER TABLE "site_settings" DROP COLUMN "tagline";
  ALTER TABLE "site_settings" DROP COLUMN "footer_text";
  ALTER TABLE "site_settings" DROP COLUMN "copyright";
  ALTER TABLE "site_settings" DROP COLUMN "hours";
  ALTER TABLE "_site_settings_v_version_navigation_items" DROP COLUMN "label";
  ALTER TABLE "_site_settings_v_version_navigation" DROP COLUMN "label";
  ALTER TABLE "_site_settings_v_version_footer_columns_links" DROP COLUMN "label";
  ALTER TABLE "_site_settings_v_version_footer_columns" DROP COLUMN "title";
  ALTER TABLE "_site_settings_v_version_socials" DROP COLUMN "label";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_brand_name";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_tagline";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_footer_text";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_copyright";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_hours";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "articles_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reports_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reports_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "books_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_books_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_sections_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_sections_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_sections_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_sections_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_navigation_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_navigation_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_columns_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_socials_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_navigation_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_navigation_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_footer_columns_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_footer_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_version_socials_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_settings_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "articles_locales" CASCADE;
  DROP TABLE "_articles_v_locales" CASCADE;
  DROP TABLE "reports_locales" CASCADE;
  DROP TABLE "_reports_v_locales" CASCADE;
  DROP TABLE "books_locales" CASCADE;
  DROP TABLE "_books_v_locales" CASCADE;
  DROP TABLE "pages_sections_items_locales" CASCADE;
  DROP TABLE "pages_sections_locales" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "_pages_v_version_sections_items_locales" CASCADE;
  DROP TABLE "_pages_v_version_sections_locales" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "site_settings_navigation_items_locales" CASCADE;
  DROP TABLE "site_settings_navigation_locales" CASCADE;
  DROP TABLE "site_settings_footer_columns_links_locales" CASCADE;
  DROP TABLE "site_settings_footer_columns_locales" CASCADE;
  DROP TABLE "site_settings_socials_locales" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "_site_settings_v_version_navigation_items_locales" CASCADE;
  DROP TABLE "_site_settings_v_version_navigation_locales" CASCADE;
  DROP TABLE "_site_settings_v_version_footer_columns_links_locales" CASCADE;
  DROP TABLE "_site_settings_v_version_footer_columns_locales" CASCADE;
  DROP TABLE "_site_settings_v_version_socials_locales" CASCADE;
  DROP TABLE "_site_settings_v_locales" CASCADE;
  DROP INDEX "_articles_v_snapshot_idx";
  DROP INDEX "_articles_v_published_locale_idx";
  DROP INDEX "_reports_v_snapshot_idx";
  DROP INDEX "_reports_v_published_locale_idx";
  DROP INDEX "_books_v_snapshot_idx";
  DROP INDEX "_books_v_published_locale_idx";
  DROP INDEX "_pages_v_snapshot_idx";
  DROP INDEX "_pages_v_published_locale_idx";
  DROP INDEX "_site_settings_v_snapshot_idx";
  DROP INDEX "_site_settings_v_published_locale_idx";
  ALTER TABLE "articles" ADD COLUMN "title" varchar;
  ALTER TABLE "articles" ADD COLUMN "summary" varchar;
  ALTER TABLE "articles" ADD COLUMN "content" jsonb;
  ALTER TABLE "articles" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "articles" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_articles_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_articles_v" ADD COLUMN "version_summary" varchar;
  ALTER TABLE "_articles_v" ADD COLUMN "version_content" jsonb;
  ALTER TABLE "_articles_v" ADD COLUMN "version_seo_title" varchar;
  ALTER TABLE "_articles_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "reports" ADD COLUMN "title" varchar;
  ALTER TABLE "reports" ADD COLUMN "summary" varchar;
  ALTER TABLE "reports" ADD COLUMN "content" jsonb;
  ALTER TABLE "reports" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "reports" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_reports_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_reports_v" ADD COLUMN "version_summary" varchar;
  ALTER TABLE "_reports_v" ADD COLUMN "version_content" jsonb;
  ALTER TABLE "_reports_v" ADD COLUMN "version_seo_title" varchar;
  ALTER TABLE "_reports_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "books" ADD COLUMN "title" varchar;
  ALTER TABLE "books" ADD COLUMN "summary" varchar;
  ALTER TABLE "_books_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_books_v" ADD COLUMN "version_summary" varchar;
  ALTER TABLE "pages_sections_items" ADD COLUMN "title" varchar;
  ALTER TABLE "pages_sections_items" ADD COLUMN "text" varchar;
  ALTER TABLE "pages_sections_items" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_sections" ADD COLUMN "kicker" varchar;
  ALTER TABLE "pages_sections" ADD COLUMN "title" varchar;
  ALTER TABLE "pages_sections" ADD COLUMN "text" varchar;
  ALTER TABLE "pages_sections" ADD COLUMN "button_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "title" varchar;
  ALTER TABLE "pages" ADD COLUMN "summary" varchar;
  ALTER TABLE "pages" ADD COLUMN "content" jsonb;
  ALTER TABLE "pages" ADD COLUMN "kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN "button_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "secondary_label" varchar;
  ALTER TABLE "pages" ADD COLUMN "edition" varchar;
  ALTER TABLE "pages" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_pages_v_version_sections_items" ADD COLUMN "title" varchar;
  ALTER TABLE "_pages_v_version_sections_items" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_version_sections_items" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_version_sections" ADD COLUMN "kicker" varchar;
  ALTER TABLE "_pages_v_version_sections" ADD COLUMN "title" varchar;
  ALTER TABLE "_pages_v_version_sections" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_version_sections" ADD COLUMN "button_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_summary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_content" jsonb;
  ALTER TABLE "_pages_v" ADD COLUMN "version_kicker" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_button_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_secondary_label" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_edition" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_seo_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "site_settings_navigation_items" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings_navigation" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings_footer_columns_links" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings_footer_columns" ADD COLUMN "title" varchar;
  ALTER TABLE "site_settings_socials" ADD COLUMN "label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "brand_name" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "tagline" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "footer_text" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "copyright" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "hours" varchar;
  ALTER TABLE "_site_settings_v_version_navigation_items" ADD COLUMN "label" varchar;
  ALTER TABLE "_site_settings_v_version_navigation" ADD COLUMN "label" varchar;
  ALTER TABLE "_site_settings_v_version_footer_columns_links" ADD COLUMN "label" varchar;
  ALTER TABLE "_site_settings_v_version_footer_columns" ADD COLUMN "title" varchar;
  ALTER TABLE "_site_settings_v_version_socials" ADD COLUMN "label" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_brand_name" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_tagline" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_footer_text" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_copyright" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_hours" varchar;
  ALTER TABLE "_articles_v" DROP COLUMN "snapshot";
  ALTER TABLE "_articles_v" DROP COLUMN "published_locale";
  ALTER TABLE "_reports_v" DROP COLUMN "snapshot";
  ALTER TABLE "_reports_v" DROP COLUMN "published_locale";
  ALTER TABLE "_books_v" DROP COLUMN "snapshot";
  ALTER TABLE "_books_v" DROP COLUMN "published_locale";
  ALTER TABLE "_pages_v" DROP COLUMN "snapshot";
  ALTER TABLE "_pages_v" DROP COLUMN "published_locale";
  ALTER TABLE "_site_settings_v" DROP COLUMN "snapshot";
  ALTER TABLE "_site_settings_v" DROP COLUMN "published_locale";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum__articles_v_published_locale";
  DROP TYPE "public"."enum__reports_v_published_locale";
  DROP TYPE "public"."enum__books_v_published_locale";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum__site_settings_v_published_locale";`)
}
