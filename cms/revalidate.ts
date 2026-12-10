import { revalidateTag } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload';

/** Tag of every public CMS query cached in lib/cms.ts. */
export const CMS_CACHE_TAG = 'cms';

/** Drop the cached public content so the next visit reads the database again. */
export function revalidateSite() {
  // Outside a Next.js request (payload migrate, seeding at start-up) there is no cache to clear: ignore.
  try { revalidateTag(CMS_CACHE_TAG, { expire: 0 }); } catch { /* not in a Next.js request */ }
}

export const revalidateAfterChange: CollectionAfterChangeHook & GlobalAfterChangeHook = ({ doc }) => { revalidateSite(); return doc; };
export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc }) => { revalidateSite(); return doc; };
