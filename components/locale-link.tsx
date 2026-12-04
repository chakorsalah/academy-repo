import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { getLocale, localizePath } from '@/lib/i18n';

/** next/link that keeps the visitor in their language: "/academie" becomes "/en/academie" on the English site. */
export default async function Link({ href, ...props }: ComponentProps<typeof NextLink> & { href: string }) {
  return <NextLink href={localizePath(href, await getLocale())} {...props} />;
}
