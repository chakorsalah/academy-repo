// Languages of the public site. French is the original and lives at the root (/academie);
// English and Spanish live under a prefix (/en/academie, /es/academie). Safe for client components.
export const locales = ['fr', 'en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';
export const localeNames: Record<Locale, string> = { fr: 'Français', en: 'English', es: 'Español' };
export const ogLocales: Record<Locale, string> = { fr: 'fr_MA', en: 'en_US', es: 'es_ES' };

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

// Paths that belong to the CMS or to files never get a language prefix.
const unprefixed = /^\/(admin|api|assets|media|_next|preview)(\/|$)|^\/[^/?#]+\.[a-z0-9]+$/i;

/** "/academie" → "/en/academie" for English; French and external links are left as they are. */
export function localizePath(href: string, locale: Locale): string {
  if (locale === defaultLocale || !href.startsWith('/') || href.startsWith('//') || unprefixed.test(href)) return href;
  const current = stripLocale(href);
  return current === '/' ? `/${locale}/` : `/${locale}${current}`;
}

/** "/en/academie/" → "/academie/" */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(en|es)(?=\/|$|\?|#)(.*)$/);
  if (!match) return pathname;
  return match[2] && !match[2].startsWith('?') && !match[2].startsWith('#') ? match[2] : `/${match[2] || ''}`;
}

export function localeFromPath(pathname: string): Locale {
  const match = pathname.match(/^\/(en|es)(?=\/|$)/);
  return match ? (match[1] as Locale) : defaultLocale;
}
