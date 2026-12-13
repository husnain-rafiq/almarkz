import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Photo } from '@/components/ui/Photo';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { Reveal } from '@/components/motion/Reveal';
import type { Service } from '@/content/services';
import { t } from '@/lib/utils';
import { cn } from '@/lib/utils';

/**
 * Bento-style service grid. Tiles deliberately differ in size, ratio and text placement
 * so the services never read as a row of identical cards.
 */
type Tile = { span: string; h: string; mode: 'overlay' | 'panel' | 'below' };
const layout: Tile[] = [
  { span: 'lg:col-span-7 lg:row-span-2', h: 'min-h-[420px] lg:min-h-[640px]', mode: 'overlay' },
  { span: 'lg:col-span-5', h: 'min-h-[300px]', mode: 'overlay' },
  { span: 'lg:col-span-5', h: 'min-h-[300px]', mode: 'panel' },
  { span: 'lg:col-span-12', h: 'min-h-[380px]', mode: 'overlay' },
];

export function ServiceShowcase({ services, locale, learnMore }: { services: Service[]; locale: string; learnMore: string }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
      {services.map((s, i) => {
        const L = layout[i % layout.length];
        const href = `/services/${s.slug}`;
        if (L.mode === 'below') {
          return (
            <Reveal key={s.slug} delay={(i % 3) * 0.08} className={cn(L.span)}>
              <Link href={href} className="group flex h-full flex-col">
                <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Photo k={s.hero} locale={locale} className="absolute inset-0" sizes="(min-width:1024px) 33vw, 100vw" />
                </div>
                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <h3 className="h-card text-royal">{t(s.title, locale)}</h3>
                    <p className="mt-2 text-ink/65">{t(s.short, locale)}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-royal/15 text-royal transition-all duration-500 group-hover:border-royal group-hover:bg-royal group-hover:text-gold"><ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" /></span>
                </div>
              </Link>
            </Reveal>
          );
        }
        if (L.mode === 'panel') {
          return (
            <Reveal key={s.slug} delay={(i % 3) * 0.08} className={cn(L.span)}>
              <Link href={href} className={cn('group grid h-full overflow-hidden rounded-2xl bg-beige sm:grid-cols-2', L.h)}>
                <div className="flex flex-col justify-between gap-6 p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-royal text-gold"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
                  <div>
                    <h3 className="h-card text-royal">{t(s.title, locale)}</h3>
                    <p className="mt-2 text-ink/65">{t(s.short, locale)}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">{learnMore} <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 rtl:-scale-x-100" /></span>
                  </div>
                </div>
                <div className="img-zoom relative min-h-[220px] overflow-hidden">
                  <Photo k={s.gallery[0] ?? s.hero} locale={locale} className="absolute inset-0" sizes="(min-width:1024px) 25vw, 100vw" />
                </div>
              </Link>
            </Reveal>
          );
        }
        return (
          <Reveal key={s.slug} delay={(i % 3) * 0.08} className={cn(L.span)}>
            <Link href={href} className={cn('group img-zoom relative flex h-full flex-col justify-end overflow-hidden rounded-2xl text-cream', L.h)}>
              <Photo k={s.hero} locale={locale} className="absolute inset-0" sizes={i === 0 ? '(min-width:1024px) 58vw, 100vw' : '(min-width:1024px) 42vw, 100vw'} />
              <span className="absolute inset-0 bg-gradient-to-t from-royal-900/95 via-royal-900/45 to-royal-900/5 transition-opacity duration-700 group-hover:opacity-90" />
              <div className="relative p-7 sm:p-9">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-full border border-gold/50 text-gold backdrop-blur-sm"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
                <h3 className={cn('font-display font-medium leading-tight', i === 0 ? 'text-4xl sm:text-5xl' : 'text-3xl')}>{t(s.title, locale)}</h3>
                <p className="mt-3 max-w-md text-cream/75">{t(s.short, locale)}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-light">{learnMore} <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 rtl:-scale-x-100" /></span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
