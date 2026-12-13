import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Check, Target, Eye } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { services, serviceOrder } from '@/content/services';
import { Photo } from '@/components/ui/Photo';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { Reveal, Stagger, StaggerItem, ClipReveal } from '@/components/motion/Reveal';
import { Parallax } from '@/components/motion/Parallax';
import { pageMetadata } from '@/lib/seo';
import { t as tr } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale, path: '/about', title: t('aboutTitle'), description: t('aboutDescription'), image: '/images/about-hero.webp' });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const n = await getTranslations('nav');
  const h = await getTranslations('home');
  const w = await getTranslations('whatsapp');
  const c = await getTranslations('cta');
  const list = serviceOrder.map((s) => services.find((x) => x.slug === s)!);

  return (
    <>
      <section className="on-dark relative isolate flex min-h-[86svh] items-end overflow-hidden bg-royal-900 text-cream">
        <div className="absolute inset-0 -z-10 animate-kenburns"><Photo k="about-hero" locale={locale} priority className="absolute inset-0" sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-royal-900 via-royal-900/60 to-royal-900/25" />
        <div className="container-site pb-20 pt-40">
          <Breadcrumbs items={[{ label: n('breadcrumbHome'), href: '/' }, { label: n('about'), href: '/about' }]} locale={locale} />
          <Reveal className="mt-10 max-w-4xl">
            <p className="eyebrow">{t('eyebrow')}</p>
            <h1 className="h-display mt-5">{t('title')}</h1>
          </Reveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="container-site py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-display text-3xl leading-snug text-royal sm:text-4xl">{t('intro')}</p>
            <p className="mt-8 rounded-xl border border-dashed border-gold/60 bg-beige/40 px-5 py-4 text-sm text-ink/60">{t('placeholderNote')}</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <ClipReveal className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl"><Photo k="about-plans" locale={locale} className="absolute inset-0" sizes="40vw" /></ClipReveal>
            <ClipReveal delay={0.1} className="relative aspect-square overflow-hidden rounded-2xl"><Photo k="about-site" locale={locale} className="absolute inset-0" sizes="20vw" /></ClipReveal>
            <ClipReveal delay={0.2} className="relative aspect-square overflow-hidden rounded-2xl"><Photo k="ceil-install-ladder" locale={locale} className="absolute inset-0" sizes="20vw" /></ClipReveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="on-dark bg-royal py-24 text-cream sm:py-28">
        <div className="container-site"><div className="grid gap-px overflow-hidden rounded-3xl bg-cream/10 md:grid-cols-2">
          {[{ I: Target, title: t('missionTitle'), text: t('mission') }, { I: Eye, title: t('visionTitle'), text: t('vision') }].map((x, i) => (
            <Reveal key={i} delay={i * 0.12} className="bg-royal p-10 sm:p-14">
              <x.I className="h-9 w-9 text-gold" strokeWidth={1.3} />
              <h2 className="h-section mt-6">{x.title}</h2>
              <p className="lead mt-5">{x.text}</p>
            </Reveal>
          ))}
        </div></div>
      </section>

      {/* Quality approach */}
      <section className="container-site py-24 sm:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Parallax className="aspect-[4/5] rounded-3xl lg:col-span-5" strength={50}>
            <Photo k="home-living-wide" locale={locale} className="h-full w-full" sizes="(min-width:1024px) 40vw, 100vw" />
          </Parallax>
          <div className="lg:col-span-7">
            <Reveal><h2 className="h-section text-royal">{t('qualityTitle')}</h2></Reveal>
            <Stagger as="ol" className="mt-10 space-y-6">
              {(t.raw('quality') as string[]).map((q, i) => (
                <StaggerItem as="li" key={i} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-royal/10 pb-6">
                  <span className="font-display text-xl text-gold" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-lg text-ink/80">{q}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Commitment & expertise */}
      <section className="bg-beige/60 py-24 sm:py-28">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {[{ title: t('commitmentTitle'), text: t('commitment'), k: 'about-team' as const }, { title: t('expertiseTitle'), text: t('expertise'), k: 'commercial-lounge' as const }].map((x, i) => (
            <Reveal key={i} delay={i * 0.12} className="overflow-hidden rounded-3xl bg-cream">
              <div className="relative aspect-[16/9]"><Photo k={x.k} locale={locale} className="absolute inset-0" sizes="50vw" /></div>
              <div className="p-8 sm:p-10">
                <h2 className="h-card text-royal">{x.title}</h2>
                <p className="mt-3 text-ink/70">{x.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="container-site py-24 sm:py-28">
        <Reveal><h2 className="h-section text-royal">{t('capabilitiesTitle')}</h2></Reveal>
        <Stagger className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-royal/10 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((s) => (
            <StaggerItem key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col gap-5 bg-cream p-7 transition-colors hover:bg-royal hover:text-cream">
                <ServiceIcon name={s.icon} className="h-7 w-7 text-gold-dark group-hover:text-gold" />
                <span className="h-card">{tr(s.title, locale)}</span>
                <span className="mt-auto text-sm opacity-60" dir="auto">{s.subs.length} · {c('learnMore')}</span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Why contact us */}
      <section className="container-site pb-24 sm:pb-28">
        <div className="grid items-center gap-10 rounded-3xl border border-gold/40 p-8 sm:p-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><h2 className="h-section text-royal">{t('whyContactTitle')}</h2></Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {(t.raw('whyContact') as string[]).map((x, i) => (
              <li key={i} className="flex items-start gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-royal text-gold"><Check className="h-3.5 w-3.5" /></span>{x}</li>
            ))}
          </ul>
          <div className="lg:col-span-12"><Link href="/contact" className="btn btn-royal">{c('quote')} <ArrowRight className="arrow h-4 w-4" /></Link></div>
        </div>
      </section>

      <CTASection title={h('ctaTitle')} text={h('ctaText')} waMessage={w('general')} image="home-villa-pool" locale={locale} />
    </>
  );
}
