import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';
import { locales, localizePath, type Locale } from '@/lib/i18n-shared';
import { publishedArticles,publishedReports,publishedPages,pagePath } from '@/lib/cms';
export const dynamic='force-dynamic';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const [articles,reports,pages]=await Promise.all([publishedArticles(),publishedReports(),publishedPages()]);const paths=new Set([...pages.map(pagePath),...articles.map(a=>a.path),...reports.map(r=>`/rapports/${r.slug}`)]);const url=(path:string,locale:Locale)=>`${site.url}${localizePath(path,locale).replace(/\/$/,'')}/`;
 return [...paths].flatMap(path=>locales.map(locale=>({url:url(path,locale),changeFrequency:'weekly' as const,priority:path==='/'?1:0.7,alternates:{languages:Object.fromEntries(locales.map(l=>[l,url(path,l)]))}})));}
