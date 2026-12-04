import 'server-only';
import { cache } from 'react';
import { headers } from 'next/headers';
import { dictionaries } from './dictionary';
import { defaultLocale, isLocale, locales, localizePath, type Locale } from './i18n-shared';

export * from './i18n-shared';

/** The language of the current request, set by proxy.ts from the /en or /es prefix. */
export const getLocale = cache(async (): Promise<Locale> => {
  const value = (await headers()).get('x-locale');
  return isLocale(value) ? value : defaultLocale;
});

export async function getDictionary() {
  return dictionaries[await getLocale()];
}

/** Canonical address and hreflang alternates of a French path, for page metadata. */
export async function languageAlternates(path: string) {
  const locale = await getLocale();
  const withSlash = (href: string) => (href.endsWith('/') ? href : `${href}/`);
  return {
    canonical: withSlash(localizePath(path, locale)),
    languages: { ...Object.fromEntries(locales.map(l => [l, withSlash(localizePath(path, l))])), 'x-default': withSlash(path) },
  };
}
