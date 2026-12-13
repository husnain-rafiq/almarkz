import { business } from '@/config/business';
import { cn } from '@/lib/utils';

/** Brand mark: a gold arch over a cream arch — a nod to architecture and to Madinah. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn('h-10 w-10 shrink-0', className)} aria-hidden>
      <path d="M8 42V19.5C8 11 15.2 5 24 5s16 6 16 14.5V42" fill="none" stroke="#C5A66C" strokeWidth="2" />
      <path d="M15 42V24c0-5.2 4-9 9-9s9 3.8 9 9v18" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 42h40" stroke="#C5A66C" strokeWidth="2" />
      <circle cx="24" cy="10.5" r="1.6" fill="#C5A66C" />
    </svg>
  );
}

export function Logo({ locale, className }: { locale: string; className?: string }) {
  const ar = locale === 'ar';
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={cn('font-display text-[1.35rem] font-semibold tracking-wide', ar && 'text-[1.3rem] font-bold')}>{ar ? business.name.ar : business.name.en}</span>
        <span className={cn('mt-1 text-[11px] font-medium opacity-70', ar ? 'font-sans' : '')} lang={ar ? 'en' : 'ar'}>{ar ? business.name.en : business.name.ar}</span>
      </span>
    </span>
  );
}
