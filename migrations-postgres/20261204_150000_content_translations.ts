import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { importBundledTranslations } from '../cms/translate'

// Fills the English and Spanish versions of the published content from cms/translations/content.json.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await importBundledTranslations(payload, req)
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
