import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { services, serviceOrder } from '@/content/services';
import { Photo } from '@/components/ui/Photo';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { CeilingCompare } from '@/components/ceilings/CeilingCompare';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, ClipReveal } from '@/components/motion/Reveal';
import { pageMetadata } from '@/lib/seo';
import { t as tr, cn } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale, path: '/services', title: t('servicesTitle'), description: t('servicesDescription') });
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');
  const n = await getTranslations('nav');
  const c = await getTranslations('cta');
  const h = await getTranslations('home');
  const w = await getTranslations('whatsapp');
  const list = serviceOrder.map((s) => services.find((x) => x.slug === s)!);

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-royal pb-20 pt-36 text-cream sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute -end-32 -top-32 h-[520px] w-[520px] rounded-full border border-gold/15" aria-hidden />
        <div className="container-site relative">
          <Breadcrumbs items={[{ label: n('breadcrumbHome'), href: '/' }, { label: n('services'), href: '/services' }]} locale={locale} />
          <Reveal className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">{t('eyebrow')}</p>
              <h1 className="h-display mt-5">{t('title')}</h1>
            </div>
            <p className="lead lg:col-span-5">{t('text')}</p>
          </Reveal>
          <nav className="no-scrollbar mt-14 flex gap-3 overflow-x-auto pb-2" aria-label={n('services')}>
            {list.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-cream/20 px-4 text-sm hover:border-gold hover:text-gold">
                <ServiceIcon name={s.icon} className="h-4 w-4 text-gold" /> {tr(s.title, locale)}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="container-site py-20 sm:py-28">
        {list.map((s, i) => (
          <article key={s.slug} id={s.slug} className={cn('grid items-center gap-10 border-b border-royal/10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20', i === 0 && 'pt-0')}>
            <ClipReveal className={cn('img-zoom relative overflow-hidden rounded-3xl lg:col-span-6', i % 2 ? 'lg:order-2' : '', i % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[5/4]')}>
              <Link href={`/services/${s.slug}`} aria-label={tr(s.title, locale)} className="absolute inset-0">
                <Photo k={s.hero} locale={locale} className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" />
              </Link>
            </ClipReveal>
            <Reveal className="lg:col-span-6">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-royal text-gold"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
                <span className="font-display text-lg text-gold-dark" dir="ltr">{String(i + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
              </div>
              <h2 className="h-section mt-6 text-royal"><Link href={`/services/${s.slug}`} className="hover:text-plum">{tr(s.title, locale)}</Link></h2>
              <p className="lead mt-4">{tr(s.short, locale)}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {s.subs.slice(0, 6).map((x, j) => (
                  <li key={j} className="rounded-full bg-beige px-3.5 py-1.5 text-sm text-ink/75">{tr(x.title, locale)}</li>
                ))}
                {s.subs.length > 6 && <li className="rounded-full border border-royal/15 px-3.5 py-1.5 text-sm text-royal" dir="ltr">+{s.subs.length - 6}</li>}
              </ul>
              <Link href={`/services/${s.slug}`} className="btn btn-royal mt-9">{c('learnMore')} <ArrowRight className="arrow h-4 w-4" /></Link>
            </Reveal>
          </article>
        ))}
      </section>

      {/* Ceiling material guide */}
      <section className="bg-beige/50 py-24 sm:py-28">
        <div className="container-site">
          <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading eyebrow={t('guideEyebrow')} title={t('guideTitle')} className="lg:col-span-7" />
            <Reveal className="lg:col-span-5" delay={0.1}><p className="lead">{t('guideText')}</p></Reveal>
          </div>
          <CeilingCompare
            locale={locale}
            labels={{ material: t('gMaterial'), look: t('gLook'), moisture: t('gMoisture'), acoustics: t('gAcoustics'), access: t('gAccess'), bestFor: t('gBestFor'), note: t('gNote'), scale: t('gScale') }}
          />
        </div>
      </section>

      <CTASection title={h('ctaTitle')} text={h('ctaText')} waMessage={w('general')} locale={locale} />
    </>
  );
}
