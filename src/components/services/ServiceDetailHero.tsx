import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Photo } from '@/components/ui/Photo';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Reveal, ClipReveal } from '@/components/motion/Reveal';
import type { Service } from '@/content/services';

type Props = {
  service: Service; locale: string; title: string; headline: string; intro: string;
  crumbs: { label: string; href: string }[]; waHref: string; labels: { quote: string; whatsapp: string; count: string };
};

/** Four hero compositions — each service page picks one to keep the site from feeling templated. */
export function ServiceDetailHero({ service: s, locale, title, headline, intro, crumbs, waHref, labels }: Props) {
  const buttons = (light?: boolean) => (
    <div className="mt-9 flex flex-wrap gap-4">
      <Link href="/contact" className={`btn ${light ? 'btn-royal' : 'btn-gold'}`}>{labels.quote} <ArrowRight className="arrow h-4 w-4" /></Link>
      <a href={waHref} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon /> {labels.whatsapp}</a>
    </div>
  );
  const kicker = (
    <p className="eyebrow"><ServiceIcon name={s.icon} className="h-4 w-4" /> {title}</p>
  );

  if (s.heroVariant === 'split') {
    return (
      <section className="bg-cream pt-28 sm:pt-32">
        <div className="container-site grid items-center gap-12 pb-16 lg:grid-cols-12 lg:pb-24">
          <Reveal className="lg:col-span-6">
            <Breadcrumbs items={crumbs} locale={locale} light />
            <div className="mt-10">{kicker}</div>
            <h1 className="h-display mt-5 text-royal">{headline}</h1>
            <p className="lead mt-6 max-w-xl">{intro}</p>
            {buttons(true)}
          </Reveal>
          <div className="relative lg:col-span-6">
            <ClipReveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/5]">
              <Photo k={s.hero} locale={locale} priority className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" />
            </ClipReveal>
            <div className="absolute -bottom-6 start-6 hidden rounded-2xl bg-royal px-6 py-5 text-cream shadow-2xl sm:block">
              <p className="font-display text-4xl text-gold">{s.subs.length}</p>
              <p className="text-sm text-cream/70">{labels.count}</p>
            </div>
            <div className="absolute -end-4 -top-4 -z-10 hidden h-40 w-40 rounded-full border border-gold/50 lg:block" aria-hidden />
          </div>
        </div>
      </section>
    );
  }

  if (s.heroVariant === 'framed') {
    return (
      <section className="on-dark bg-royal pt-28 text-cream sm:pt-32">
        <div className="container-site">
          <Breadcrumbs items={crumbs} locale={locale} />
          <div className="mt-10 grid gap-10 pb-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              {kicker}
              <h1 className="h-display mt-5">{headline}</h1>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.15}>
              <p className="lead">{intro}</p>
              {buttons()}
            </Reveal>
          </div>
          <ClipReveal className="relative aspect-[16/9] overflow-hidden rounded-t-[2rem] sm:aspect-[21/9]">
            <Photo k={s.hero} locale={locale} priority className="absolute inset-0" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-royal/50 to-transparent" />
          </ClipReveal>
        </div>
      </section>
    );
  }

  if (s.heroVariant === 'panel') {
    return (
      <section className="on-dark relative isolate overflow-hidden bg-royal-900 text-cream">
        <div className="grid min-h-[88svh] lg:grid-cols-2">
          <div className="relative min-h-[46svh] lg:order-2 lg:min-h-0">
            <Photo k={s.hero} locale={locale} priority className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-900/70 to-transparent lg:bg-gradient-to-r lg:from-royal-900/40 rtl:lg:bg-gradient-to-l" />
          </div>
          <div className="flex flex-col justify-end px-5 pb-16 pt-10 sm:px-10 lg:px-16 lg:pb-24 lg:pt-36">
            <Breadcrumbs items={crumbs} locale={locale} />
            <Reveal className="mt-10">
              {kicker}
              <h1 className="h-display mt-5">{headline}</h1>
              <p className="lead mt-6 max-w-xl">{intro}</p>
              {buttons()}
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  // immersive
  return (
    <section className="on-dark relative isolate flex min-h-[92svh] items-end overflow-hidden bg-royal-900 text-cream">
      <div className="absolute inset-0 -z-10 animate-kenburns">
        <Photo k={s.hero} locale={locale} priority className="absolute inset-0" sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-royal-900 via-royal-900/50 to-royal-900/20" />
      <div className="container-site pb-16 pt-36 sm:pb-24">
        <Breadcrumbs items={crumbs} locale={locale} />
        <Reveal className="mt-10 max-w-4xl">
          {kicker}
          <h1 className="h-display mt-5">{headline}</h1>
          <p className="lead mt-6 max-w-2xl">{intro}</p>
          {buttons()}
        </Reveal>
      </div>
    </section>
  );
}
