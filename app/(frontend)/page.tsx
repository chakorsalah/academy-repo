import { notFound } from 'next/navigation';
import { ManagedPage } from '@/components/managed-page';
import { publishedPageAt, mediaURL } from '@/lib/cms';
import { getDictionary, languageAlternates } from '@/lib/i18n';
export const dynamic='force-dynamic';
export async function generateMetadata(){const [page,t]=await Promise.all([publishedPageAt('/'),getDictionary()]);return {title:page?.seoTitle||t.home,description:page?.seoDescription||page?.summary,alternates:await languageAlternates('/'),openGraph:{title:page?.seoTitle||page?.title,description:page?.seoDescription||page?.summary,images:page?[{url:mediaURL(page.cover)||page.legacyImage||'/favicon.svg'}]:[]}};}
export default async function Page(){const doc=await publishedPageAt('/');if(!doc)notFound();return <ManagedPage doc={doc}/>;}
