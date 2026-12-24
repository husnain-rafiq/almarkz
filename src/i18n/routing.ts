import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'ar'],
  defaultLocale: 'ar',
  localePrefix: 'always',
});

/** localStorage key for the visitor's language. Rename it to send everyone back to the default. */
export const LOCALE_STORAGE_KEY = 'amm-lang';

export type AppLocale = (typeof routing.locales)[number];
export const isLocale = (v: string): v is AppLocale => (routing.locales as readonly string[]).includes(v);
