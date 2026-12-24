'use client';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LOCALE_STORAGE_KEY } from '@/i18n/routing';
import { cn } from '@/lib/utils';

/** EN | العربية — keeps the visitor on the equivalent page and remembers the choice. */
export function LanguageSwitcher({ className, dark }: { className?: string; dark?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('nav');
  const remember = (l: string) => { try { localStorage.setItem(LOCALE_STORAGE_KEY, l); } catch {} };
  const item = (l: 'en' | 'ar', label: string) => (
    <Link
      href={pathname}
      locale={l}
      onClick={() => remember(l)}
      hrefLang={l}
      lang={l}
      aria-current={locale === l ? 'true' : undefined}
      className={cn('rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors', locale === l ? 'bg-gold text-royal' : 'opacity-75 hover:opacity-100', l === 'ar' && 'font-[family-name:var(--font-body-ar)]')}
    >
      {label}
    </Link>
  );
  return (
    <div role="group" aria-label={t('language')} className={cn('flex items-center gap-1 rounded-full border p-1', dark ? 'w-fit border-cream/25' : 'border-current/20', className)}>
      {item('en', 'EN')}
      <span aria-hidden className="opacity-30">|</span>
      {item('ar', 'العربية')}
    </div>
  );
}
