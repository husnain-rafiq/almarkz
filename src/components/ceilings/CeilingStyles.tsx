import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Photo } from '@/components/ui/Photo';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { ceilingStyles } from '@/content/ceiling-guide';
import { t } from '@/lib/utils';
import { cn } from '@/lib/utils';

/** Style library: eight ceiling looks, each linking to the service that builds it. */
export function CeilingStyles({ locale, bestForLabel }: { locale: string; bestForLabel: string }) {
  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {ceilingStyles.map((s, i) => (
        <StaggerItem key={s.id} className={cn(i % 4 === 1 || i % 4 === 3 ? 'lg:mt-10' : '')}>
          <Link href={`/services/${s.service}`} className="group block">
            <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Photo k={s.image} locale={locale} className="absolute inset-0" sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
              <span className="absolute inset-0 bg-gradient-to-t from-royal-900/90 via-royal-900/20 to-transparent" />
              <span className="absolute start-4 top-4 font-display text-sm text-gold-light" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
              <span className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-royal opacity-0 transition-all duration-500 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                <h3 className="h-card">{t(s.name, locale)}</h3>
                <p className="mt-2 text-sm text-cream/75">{t(s.text, locale)}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink/60"><span className="font-semibold text-gold-dark">{bestForLabel}:</span> {t(s.bestFor, locale)}</p>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
