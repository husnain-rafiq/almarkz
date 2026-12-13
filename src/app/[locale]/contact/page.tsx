import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';
import { services, serviceOrder } from '@/content/services';
import { ContactForm } from '@/components/contact/ContactForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Photo } from '@/components/ui/Photo';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Reveal } from '@/components/motion/Reveal';
import { business } from '@/config/business';
import { whatsappHref, telHref } from '@/lib/whatsapp';
import { pageMetadata } from '@/lib/seo';
import { t as tr } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale, path: '/contact', title: t('contactTitle'), description: t('contactDescription'), image: '/images/contact-hero.webp' });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const n = await getTranslations('nav');
  const c = await getTranslations('cta');
  const w = await getTranslations('whatsapp');
  const f = await getTranslations('faq');
  const list = serviceOrder.map((s) => services.find((x) => x.slug === s)!).map((s) => ({ slug: s.slug, title: tr(s.title, locale) }));
  const mapSrc = business.location.mapEmbedUrl ?? `https://www.google.com/maps?q=${encodeURIComponent(business.location.mapQuery)}&hl=${locale}&z=11&output=embed`;

  const cards = [
    { I: Phone, label: t('phone'), value: business.phoneDisplay, href: telHref(), ltr: true, action: c('call') },
    { I: WhatsAppIcon, label: t('whatsapp'), value: business.whatsappDisplay, href: whatsappHref(w('general')), ltr: true, action: c('whatsappShort'), external: true },
    { I: MapPin, label: t('location'), value: `${tr(business.location.city, locale)}, ${tr(business.location.country, locale)}` },
    { I: Mail, label: t('email'), value: business.email ?? t('toBeConfirmed'), href: business.email ? `mailto:${business.email}` : undefined, muted: !business.email },
    { I: Clock, label: t('hours'), value: business.hours ? tr(business.hours, locale) : t('toBeConfirmed'), muted: !business.hours },
  ];

  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-royal-900 pb-20 pt-36 text-cream sm:pt-44">
        <Photo k="contact-hero" locale={locale} priority className="absolute inset-0 -z-10 opacity-35" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-royal-900 via-royal-900/80 to-royal/60" />
        <div className="container-site">
          <Breadcrumbs items={[{ label: n('breadcrumbHome'), href: '/' }, { label: n('contact'), href: '/contact' }]} locale={locale} />
          <Reveal className="mt-10 max-w-3xl">
            <p className="eyebrow">{t('eyebrow')}</p>
            <h1 className="h-display mt-5">{t('title')}</h1>
            <p className="lead mt-6">{t('text')}</p>
          </Reveal>
          <p className="mt-10 font-display text-2xl text-gold-light">{business.name.en} <span className="text-cream/40">/</span> <span lang="ar">{business.name.ar}</span></p>
        </div>
      </section>

      <section className="container-site -mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((x, i) => (
          <Reveal key={i} delay={i * 0.06} className="relative rounded-2xl bg-cream p-6 shadow-[0_20px_50px_-30px_rgba(53,17,63,.45)] ring-1 ring-royal/5">
            <x.I className="h-6 w-6 text-gold-dark" />
            <p className="mt-4 text-sm text-ink/55">{x.label}</p>
            {x.href ? (
              <a href={x.href} target={x.external ? '_blank' : undefined} rel={x.external ? 'noopener' : undefined} className="mt-1 block text-lg font-semibold text-royal hover:text-plum" dir={x.ltr ? 'ltr' : undefined}>{x.value}</a>
            ) : (
              <p className={`mt-1 text-lg font-semibold ${x.muted ? 'text-ink/40' : 'text-royal'}`}>{x.value}</p>
            )}
            {x.action && x.href && <a href={x.href} target={x.external ? '_blank' : undefined} rel={x.external ? 'noopener' : undefined} className="mt-3 inline-block text-sm font-semibold text-gold-dark">{x.action} →</a>}
          </Reveal>
        ))}
      </section>

      <section className="container-site grid gap-14 py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal><h2 className="h-section text-royal">{t('formTitle')}</h2></Reveal>
          <div className="mt-10"><ContactForm services={list} /></div>
        </div>
        <aside className="space-y-6 lg:col-span-5">
          <div id="whatsapp" className="on-dark rounded-3xl bg-[#14482d] p-8 text-cream">
            <WhatsAppIcon className="h-10 w-10 text-[#5fe08f]" />
            <h2 className="mt-5 font-display text-3xl">{t('whatsappTitle')}</h2>
            <p className="mt-3 text-cream/75">{t('whatsappText')}</p>
            <a href={whatsappHref(w('general'))} target="_blank" rel="noopener" className="btn btn-wa mt-7 w-full sm:w-auto"><WhatsAppIcon /> {c('whatsapp')}</a>
            <p className="mt-4 text-sm text-cream/60" dir="ltr">{business.whatsappDisplay}</p>
          </div>
          <div className="overflow-hidden rounded-3xl bg-beige">
            <iframe title={t('mapTitle')} src={mapSrc} className="h-[320px] w-full border-0 grayscale-[30%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="p-5">
              <p className="font-semibold text-royal">{t('mapTitle')}</p>
              <p className="mt-1 text-sm text-ink/55">{t('mapNote')}</p>
            </div>
          </div>
        </aside>
      </section>

      <section className="bg-beige/50 py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><h2 className="h-section text-royal">{f('title')}</h2></div>
          <div className="lg:col-span-8"><FAQAccordion items={f.raw('items') as { q: string; a: string }[]} /></div>
        </div>
      </section>
    </>
  );
}
