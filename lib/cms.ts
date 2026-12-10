import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import config from '@payload-config';
import type { Article as CMSArticle, Report, Book, Page, Media } from '@/payload-types';
import { CMS_CACHE_TAG } from '@/cms/revalidate';
import { images, type Article } from './content';
import { getLocale, type Locale } from './i18n';

export const cms = cache(async () => getPayload({ config }));
export function mediaURL(media: number | Media | null | undefined) {
  return media && typeof media === 'object' ? media.url || undefined : undefined;
}
export function articleView(doc: CMSArticle): Article {
  return { path: `/gastronomie-marocaine/${doc.slug}`, sourceUrl: doc.sourceUrl || '', title: doc.title,
    category: 'Gastronomie Marocaine', magazineCategory: doc.category, author: doc.author || undefined,
    date: doc.publishedAt || undefined, hero: mediaURL(doc.cover) || doc.legacyImage || images.hero,
    summary: doc.summary, seoTitle: doc.seoTitle||undefined, seoDescription: doc.seoDescription||undefined, lines: [], body: doc.content };
}
export function pagePath(doc: Page) { return doc.originalPath || `/pages/${doc.slug}`; }

// Published content is kept in Next.js's data cache, one entry per query and language, so visits do not
// reach the database: every page used to load all articles, pages and settings on each request, which used up
// the free database's monthly transfer. Publishing or deleting in the CMS clears the cache (cms/revalidate.ts);
// the daily expiry is only a safety net.
function cachedQuery<T>(name: string, load: (locale: Locale) => Promise<T>) {
  const stored = unstable_cache(load, ['cms-v1', name], { tags: [CMS_CACHE_TAG], revalidate: 60 * 60 * 24 });
  return cache(async (): Promise<T> => stored(await getLocale()));
}
export const publishedArticles = cachedQuery('articles', async (locale) => {
  const payload = await cms();
  const result = await payload.find({ collection: 'articles', locale, overrideAccess: false, draft: false, where: { _status: { equals: 'published' } }, depth: 1, limit: 1000, sort: '-publishedAt' });
  return result.docs.map(articleView);
});
export const publishedReports = cachedQuery('reports', async (locale): Promise<Report[]> => {
  const payload = await cms();
  return (await payload.find({ collection: 'reports', locale, overrideAccess: false, draft: false, where: { _status: { equals: 'published' } }, depth: 1, limit: 1000, sort: '-publishedAt' })).docs;
});
export const publishedBooks = cachedQuery('books', async (locale): Promise<Book[]> => {
  const payload = await cms();
  return (await payload.find({ collection: 'books', locale, overrideAccess: false, draft: false, where: { _status: { equals: 'published' } }, depth: 1, limit: 1000, sort: 'order' })).docs;
});
export const publishedPages = cachedQuery('pages', async (locale): Promise<Page[]> => {
  const payload = await cms();
  return (await payload.find({ collection: 'pages', locale, overrideAccess: false, draft: false, where: { _status: { equals: 'published' } }, depth: 1, limit: 1000 })).docs;
});

export const publishedSettings = cachedQuery('settings', async (locale) => (await cms()).findGlobal({ slug: 'site-settings', locale, depth: 1, draft: false, overrideAccess: false }));
export const publishedPageAt = cache(async (path: string) => (await publishedPages()).find(doc => pagePath(doc) === path));
