'use client';
import { useEffect } from 'react';
import { LOCALE_STORAGE_KEY } from '@/i18n/routing';

/** Remembers the current language so returning visitors to "/" land in it. */
export function LocaleMemory({ locale }: { locale: string }) {
  useEffect(() => { try { localStorage.setItem(LOCALE_STORAGE_KEY, locale); } catch {} }, [locale]);
  return null;
}
