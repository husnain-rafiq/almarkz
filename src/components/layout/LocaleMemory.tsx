'use client';
import { useEffect } from 'react';

/** Remembers the current language so returning visitors to "/" land in it. */
export function LocaleMemory({ locale }: { locale: string }) {
  useEffect(() => { try { localStorage.setItem('amm-locale', locale); } catch {} }, [locale]);
  return null;
}
