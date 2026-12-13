import type { L, Locale } from '@/config/business';

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
export const t = (v: L, locale: string) => v[(locale === 'ar' ? 'ar' : 'en') as Locale];
/** Western digits are kept for phone numbers so they can be read and dialled reliably. */
export const pad = (n: number) => String(n).padStart(2, '0');
