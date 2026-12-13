import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { services, getService } from '@/content/services';
import { img } from '@/content/images';
import { ServiceDetailHero } from '@/components/services/ServiceDetailHero';
import { SubServices } from '@/components/services/SubServices';
import { GalleryGrid } from '@/components/ui/GalleryGrid';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { CTASection } from '@/components/ui/CTASection';
import { Photo } from '@/components/ui/Photo';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { JsonLd } from '@/components/ui/JsonLd';
import { Reveal, Stagger, StaggerItem, ClipReveal } from '@/components/motion/Reveal';
import { Parallax } from '@/components/motion/Parallax';
import { business } from '@/config/business';
import { whatsappHref } from '@/lib/whatsapp';
import { pageMetadata } from '@/lib/seo';
import { t as tr, cn } from '@/lib/utils';

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params) {
  const { locale, slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    ...pageMetadata({ locale, path: `/services/${slug}`, title: tr(s.meta.title, locale), description: tr(s.meta.description, locale), image: img(s.hero).src }),
    keywords: s.keywords[locale === 'ar' ? 'ar' : 'en'],
  };
}

export default async function ServicePage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const s = getService(slug);
  if (!s) notFound();
  const t = await getTranslations('services');
  const c = await getTranslations('cta');
  const n = await getTranslations('nav');
  const w = await getTranslations('whatsapp');
  const sm = await getTranslations('sample');
  const p = await getTranslations('projects');
  const a = await getTranslations('a11y');
  const ar = locale === 'ar';
  const title = tr(s.title, locale);
  const waMsg = w('service', { service: title });
  const dark = s.tone === 'royal';
  const toneClass = s.tone === 'royal' ? 'on-dark bg-royal text-cream' : s.tone === 'beige' ? 'bg-beige/60' : 'bg-cream';
  const galleryImgs = s.gallery.map((k) => { const i = img(k); return { src: i.src, alt: tr(i.alt, locale), width: i.width, height: i.height }; });
  const crumbs = [{ label: n('breadcrumbHome'), href: '/' }, { label: n('services'), href: '/services' }, { label: title, href: `/services/${s.slug}` }];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: title,
          serviceType: title,
          description: tr(s.meta.description, locale),
          url: `${business.siteUrl}/${locale}/services/${s.slug}`,
          areaServed: { '@type': 'City', name: ar ? 'الرياض' : 'Riyadh' },
          provider: { '@id': `${business.siteUrl}/#business` },
          hasOfferCatalog: { '@type': 'OfferCatalog', name: title, itemListElement: s.subs.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: tr(x.title, locale) } })) },
        }}
      />

      <ServiceDetailHero
        service={s}
        locale={locale}
        title={title}
        headline={tr(s.headline, locale)}
        intro={tr(s.intro, locale)}
        crumbs={crumbs}
        waHref={whatsappHref(waMsg)}
        labels={{ quote: c('quote'), whatsapp: c('whatsappShort'), count: t('included') }}
      />

      {/* Overview */}
      <section className="container-site py-24 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><p className="eyebrow">{t('overview')}</p></Reveal>
          <div className="space-y-6 lg:col-span-8">
            {s.body.map((b, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className={cn(i === 0 ? 'font-display text-2xl leading-snug text-royal sm:text-[2rem]' : 'lead')}>{tr(b, locale)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className={cn('py-24 sm:py-28', toneClass)}>
        <div className="container-site"><SubServices service={s} locale={locale} heading={t('included')} /></div>
      </section>

      {/* Where it works */}
      {s.applications && (
        <section className="container-site pt-24 sm:pt-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t('applicationsEyebrow')}</p>
              <h2 className="h-section mt-4 max-w-2xl text-royal">{t('applicationsTitle')}</h2>
            </div>
          </Reveal>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.applications.map((ap, i) => (
              <StaggerItem key={i} className="group">
                <div className={cn('img-zoom relative overflow-hidden rounded-2xl', i % 2 ? 'aspect-[3/4] lg:mt-10' : 'aspect-[3/4]')}>
                  <Photo k={ap.image} locale={locale} className="absolute inset-0" sizes="(min-width:1024px) 25vw, 50vw" />
                  <span className="absolute inset-0 bg-gradient-to-t from-royal-900/85 via-royal-900/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                    <h3 className="h-card">{tr(ap.title, locale)}</h3>
                    <p className="mt-2 text-sm text-cream/75">{tr(ap.text, locale)}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* Feature band */}
      {s.feature && (
        <section className="container-site py-24 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className={cn('relative lg:col-span-7', s.heroVariant === 'split' && 'lg:order-2')}>
              <Parallax className="aspect-[4/3] rounded-3xl" strength={50}>
                <Photo k={s.feature.image} locale={locale} className="h-full w-full" sizes="(min-width:1024px) 58vw, 100vw" />
              </Parallax>
            </div>
            <Reveal className="lg:col-span-5">
              <h2 className="h-section text-royal">{tr(s.feature.title, locale)}</h2>
              <p className="lead mt-6">{tr(s.feature.text, locale)}</p>
              <ul className="mt-8 space-y-4">
                {s.feature.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3"><span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-royal text-gold"><Check className="h-3.5 w-3.5" /></span>{tr(pt, locale)}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className={cn('py-24 sm:py-28', s.feature ? 'bg-beige/50' : '')}>
        <div className="container-site">
          <Reveal><p className="eyebrow">{t('benefits')}</p></Reveal>
          <Stagger className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {s.benefits.map((b, i) => (
              <StaggerItem key={i}>
                <div className="h-px w-full bg-gradient-to-r from-gold to-transparent rtl:bg-gradient-to-l" />
                <h3 className="h-card mt-6 text-royal">{tr(b.title, locale)}</h3>
                <p className="mt-3 text-ink/65">{tr(b.text, locale)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Process */}
      <section className="on-dark bg-royal-900 py-24 text-cream sm:py-28">
        <div className="container-site">
          <Reveal><h2 className="h-section">{t('process')}</h2></Reveal>
          <Stagger as="ol" className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {s.process.map((st, i) => (
              <StaggerItem as="li" key={i} className="relative bg-royal-900 p-8">
                <span className="font-display text-6xl text-gold/30" dir="ltr">{i + 1}</span>
                <h3 className="h-card mt-4">{tr(st.title, locale)}</h3>
                <p className="mt-3 text-cream/70">{tr(st.text, locale)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-site py-24 sm:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <Reveal><h2 className="h-section text-royal">{t('gallery')}</h2></Reveal>
          <p className="text-sm text-ink/50">{t('galleryNote')}</p>
        </div>
        <GalleryGrid images={galleryImgs} rtl={ar} variant="editorial" labels={{ close: p('close'), prev: p('prev'), next: p('next'), open: a('openImage') }} />
      </section>

      {/* Before & after */}
      {s.beforeAfter && (
        <section className="bg-beige/50 py-24 sm:py-28">
          <div className="container-site grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="h-section text-royal">{t('beforeAfter')}</h2>
              <p className="mt-5 text-sm text-ink/55">{sm('illustrative')}</p>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.1}>
              <BeforeAfterSlider
                rtl={ar}
                before={{ src: img(s.beforeAfter.before).src, alt: tr(img(s.beforeAfter.before).alt, locale) }}
                after={{ src: img(s.beforeAfter.after).src, alt: tr(img(s.beforeAfter.after).alt, locale) }}
                labels={{ before: t('before'), after: t('after'), drag: a('dragCompare') }}
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={cn('py-24 sm:py-28', dark ? 'on-dark bg-royal text-cream' : '')}>
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><h2 className="h-section">{t('faq')}</h2></Reveal>
          <div className="lg:col-span-8">
            <FAQAccordion dark={dark} items={s.faqs.map((f) => ({ q: tr(f.q, locale), a: tr(f.a, locale) }))} />
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="container-site py-24 sm:py-28">
        <Reveal><h2 className="h-section text-royal">{t('related')}</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {s.related.map((r, i) => {
            const rs = getService(r.slug);
            if (!rs) return null;
            return (
              <Reveal key={r.slug} delay={i * 0.1}>
                <Link href={`/services/${rs.slug}`} className="group block">
                  <ClipReveal className="img-zoom relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Photo k={rs.hero} locale={locale} className="absolute inset-0" sizes="33vw" />
                    <span className="absolute start-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream text-royal"><ServiceIcon name={rs.icon} className="h-5 w-5" /></span>
                  </ClipReveal>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="h-card text-royal">{tr(rs.title, locale)}</h3>
                      <p className="mt-1 text-ink/60">{tr(r.reason, locale)}</p>
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-gold-dark transition-transform duration-500 group-hover:-translate-y-1 rtl:-scale-x-100" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTASection title={t('ctaTitle', { service: title })} text={t('ctaText')} waMessage={waMsg} image={s.gallery[1] ?? s.hero} locale={locale} />
    </>
  );
}
