'use client';
import { useId } from 'react';
import { usePathname } from 'next/navigation';
import { localeNames, locales, localizePath, stripLocale, type Locale } from '@/lib/i18n-shared';

// Small drawn flags: emoji flags do not show on Windows.
function Flag({ locale }: { locale: Locale }) {
  if (locale === 'fr') return <svg viewBox="0 0 3 2" aria-hidden="true"><path fill="#0055a4" d="M0 0h1v2H0z" /><path fill="#fff" d="M1 0h1v2H1z" /><path fill="#ef4135" d="M2 0h1v2H2z" /></svg>;
  if (locale === 'es') return <svg viewBox="0 0 3 2" aria-hidden="true"><path fill="#aa151b" d="M0 0h3v2H0z" /><path fill="#f1bf00" d="M0 .5h3v1H0z" /></svg>;
  return <UkFlag />;
}
function UkFlag() {
  const clip = useId();
  return <svg viewBox="0 0 60 40" aria-hidden="true"><clipPath id={clip}><path d="M0 0h60v40H0z" /></clipPath><g clipPath={`url(#${clip})`}><path fill="#012169" d="M0 0h60v40H0z" /><path stroke="#fff" strokeWidth="8" d="m0 0 60 40m0-40L0 40" /><path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40m0-40L0 40" /><path stroke="#fff" strokeWidth="12" d="M30 0v40M0 20h60" /><path stroke="#c8102e" strokeWidth="7" d="M30 0v40M0 20h60" /></g></svg>;
}

export function LanguageSwitcher({ label, current, className = '' }: { label: string; current: Locale; className?: string }) {
  // usePathname may give the rewritten path (without /en); stripLocale handles both.
  const pathname = usePathname() || '/';
  const base = stripLocale(pathname);
  return (
    <nav className={`language-switcher ${className}`} aria-label={label}>
      {locales.map(locale => (
        <a key={locale} href={localizePath(base, locale)} hrefLang={locale} lang={locale}
          aria-current={locale === current ? 'true' : undefined} title={localeNames[locale]}>
          <Flag locale={locale} />
          <span>{locale.toUpperCase()}</span>
        </a>
      ))}
    </nav>
  );
}
