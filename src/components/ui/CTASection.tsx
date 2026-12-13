import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Reveal } from '@/components/motion/Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Photo } from './Photo';
import { whatsappHref, telHref } from '@/lib/whatsapp';
import { business } from '@/config/business';
import type { ImageKey } from '@/content/images';

/** Purple conversion band with champagne-gold details. */
export async function CTASection({ title, text, waMessage, image = 'home-villa-night', locale }: { title: string; text: string; waMessage: string; image?: ImageKey; locale: string }) {
  const c = await getTranslations('cta');
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-royal text-cream">
      <Photo k={image} locale={locale} className="absolute inset-0 -z-10 opacity-25" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-royal via-royal/90 to-plum/70 rtl:bg-gradient-to-l" />
      <div className="pointer-events-none absolute -bottom-32 start-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-[50%] border border-gold/20 rtl:translate-x-1/2" aria-hidden />
      <div className="container-site relative py-24 text-center sm:py-32">
        <Reveal>
          <div className="mx-auto mb-8 flex items-center justify-center gap-4 text-gold" aria-hidden>
            <span className="h-px w-16 bg-gold/60" /><span className="h-2 w-2 rotate-45 bg-gold" /><span className="h-px w-16 bg-gold/60" />
          </div>
          <h2 className="h-display mx-auto max-w-4xl">{title}</h2>
          <p className="lead mx-auto mt-6 max-w-2xl">{text}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn btn-gold">{c('quote')} <ArrowRight className="arrow h-4 w-4" /></Link>
            <a href={whatsappHref(waMessage)} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon /> {c('whatsappShort')}</a>
          </div>
          <a href={telHref()} className="mt-8 inline-block text-cream/70 hover:text-gold" dir="ltr">{business.phoneDisplay}</a>
        </Reveal>
      </div>
    </section>
  );
}
