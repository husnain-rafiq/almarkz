import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Check, Home, Building2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { HeroSection } from '@/components/home/HeroSection';
import { ServiceShowcase } from '@/components/home/ServiceShowcase';
import { ProcessSteps } from '@/components/home/ProcessSteps';
import { CeilingStyles } from '@/components/ceilings/CeilingStyles';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { CTASection } from '@/components/ui/CTASection';
import { Photo } from '@/components/ui/Photo';
import { TestimonialSlider } from '@/components/ui/TestimonialSlider';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { Reveal, Stagger, StaggerItem, ClipReveal } from '@/components/motion/Reveal';
import { Parallax } from '@/components/motion/Parallax';
import { services, serviceOrder, totalSubServices } from '@/content/services';
import { projects } from '@/content/projects';
import { testimonials } from '@/content/testimonials';
import { img } from '@/content/images';
import { business } from '@/config/business';
import { whatsappHref } from '@/lib/whatsapp';
import { pageMetadata } from '@/lib/seo';
import { t as tr } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale, path: '', title: t('siteTitle'), description: t('siteDescription') });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const c = await getTranslations('cta');
  const w = await getTranslations('whatsapp');
  const s = await getTranslations('sample');
  const f = await getTranslations('faq');
  const p = await getTranslations('projects');
  const ar = locale === 'ar';
  const hero = img('home-hero');
  const ordered = serviceOrder.map((slug) => services.find((x) => x.slug === slug)!);
  const featured = projects.filter((x) => x.featured).slice(0, 4);
  const why = t.raw('why') as { title: string; text: string }[];
  const steps = t.raw('process') as { title: string; text: string }[];

  return (
    <>
      {/* B — Hero */}
      <HeroSection
        image={{ src: hero.src, alt: tr(hero.alt, locale) }}
        eyebrow={t('heroEyebrow')}
        line1={t('heroTitle1')}
        line2={t('heroTitle2')}
        text={t('heroText')}
        cta={{ explore: c('explore'), whatsapp: c('whatsapp'), scroll: t('scroll') }}
        waHref={whatsappHref(w('general'))}
        rtl={ar}
        nameAlt={ar ? business.name.en : business.name.ar}
      />

      {/* Intro & figures (counts come from the site's own service data, not invented claims) */}
      <section className="container-site py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="h-section text-royal">{t('introTitle')}</h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="lead">{t('introText')}</p>
          </Reveal>
        </div>
        <Stagger className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-royal/10 lg:grid-cols-4">
          {[
            { v: services.length, l: t('stat1') },
            { v: totalSubServices, l: t('stat2'), suffix: '+' },
            { v: 1, l: t('stat3') },
            { v: 2, l: t('stat4') },
          ].map((x, i) => (
            <StaggerItem key={i} className="bg-cream p-7 sm:p-9">
              <AnimatedCounter value={x.v} suffix={x.suffix} className="font-display text-5xl text-royal sm:text-6xl" />
              <p className="mt-2 text-ink/65">{x.l}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* C — Services */}
      <section className="bg-beige/50 py-24 sm:py-32">
        <div className="container-site">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading eyebrow={t('servicesEyebrow')} title={t('servicesTitle')} text={t('servicesText')} />
            <Reveal><Link href="/services" className="btn btn-ghost">{c('viewAll')} <ArrowRight className="arrow h-4 w-4" /></Link></Reveal>
          </div>
          <ServiceShowcase services={ordered} locale={locale} learnMore={c('learnMore')} />
        </div>
      </section>

      {/* C2 — Ceiling style library */}
      <section className="container-site py-24 sm:py-32">
        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading eyebrow={t('stylesEyebrow')} title={t('stylesTitle')} className="lg:col-span-7" />
          <Reveal className="lg:col-span-5" delay={0.1}><p className="lead">{t('stylesText')}</p></Reveal>
        </div>
        <CeilingStyles locale={locale} bestForLabel={t('bestFor')} />
      </section>

      {/* C3 — Craft: what goes into a good ceiling */}
      <section className="on-dark relative overflow-hidden bg-royal-900 py-24 text-cream sm:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <Parallax className="aspect-[4/5] rounded-3xl sm:aspect-[5/4] lg:aspect-[4/5]" strength={50}>
              <Photo k="ceil-install-lift" locale={locale} className="h-full w-full" sizes="(min-width:1024px) 50vw, 100vw" />
            </Parallax>
            <ClipReveal className="absolute -bottom-8 end-4 hidden aspect-square w-48 overflow-hidden rounded-2xl border-4 border-royal-900 sm:block lg:-end-8 lg:w-56">
              <Photo k="ceil-rosette" locale={locale} className="absolute inset-0" sizes="15vw" />
            </ClipReveal>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={t('craftEyebrow')} title={t('craftTitle')} />
            <Reveal delay={0.1}><p className="lead mt-6">{t('craftText')}</p></Reveal>
            <Stagger as="ol" className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-cream/10 sm:grid-cols-2">
              {(t.raw('craft') as { title: string; text: string }[]).map((x, i) => (
                <StaggerItem as="li" key={i} className="bg-royal-900 p-6">
                  <span className="font-display text-3xl text-gold/60" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-sans text-lg font-semibold">{x.title}</h3>
                  <p className="mt-1.5 text-[15px] text-cream/65">{x.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* D — Why choose us */}
      <section className="container-site py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow={t('whyEyebrow')} title={t('whyTitle')} />
              <ClipReveal className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-2xl lg:block">
                <Photo k="home-living" locale={locale} className="absolute inset-0" sizes="40vw" />
              </ClipReveal>
            </div>
          </div>
          <Stagger as="ol" className="lg:col-span-7 lg:ps-8">
            {why.map((x, i) => (
              <StaggerItem as="li" key={i} className="group grid grid-cols-[auto_1fr] gap-6 border-b border-royal/10 py-8 first:pt-0">
                <span className="font-display text-xl text-gold" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="h-card text-royal transition-colors group-hover:text-plum">{x.title}</h3>
                  <p className="mt-2 max-w-xl text-ink/65">{x.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* E — Featured projects */}
      <section className="on-dark bg-royal py-24 text-cream sm:py-32">
        <div className="container-site">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="eyebrow">{t('projectsEyebrow')}</p>
              <h2 className="h-section mt-4 max-w-2xl">{t('projectsTitle')}</h2>
              <p className="mt-4 max-w-xl text-sm text-cream/55">{s('note')}</p>
            </div>
            <Link href="/projects" className="btn btn-ghost-light">{c('viewPortfolio')} <ArrowRight className="arrow h-4 w-4" /></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-12">
            {featured.map((pr, i) => (
              <Reveal key={pr.id} delay={(i % 2) * 0.12} className={i === 0 ? 'md:col-span-7' : i === 1 ? 'md:col-span-5 md:mt-24' : i === 2 ? 'md:col-span-5 md:mt-6' : 'md:col-span-7 md:mt-6'}>
                <Link href={`/projects#${pr.id}`} className="group block">
                  <div className={`img-zoom relative overflow-hidden rounded-2xl ${i % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'}`}>
                    <Photo k={pr.cover} locale={locale} className="absolute inset-0" sizes="(min-width:768px) 55vw, 100vw" />
                    <span className="absolute start-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-royal">{s('badge')}</span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="h-card">{tr(pr.title, locale)}</h3>
                      <p className="mt-1 text-sm text-cream/60">{pr.scope.map((x) => tr(x, locale)).join(' · ')}</p>
                    </div>
                    <span className="mt-1 text-sm text-gold-light opacity-0 transition-opacity group-hover:opacity-100">{c('viewProject')}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F — Process */}
      <section className="on-dark relative overflow-hidden bg-royal-900 py-24 text-cream sm:py-32">
        <div className="pointer-events-none absolute -end-40 top-10 h-[560px] w-[560px] rounded-full border border-gold/10" aria-hidden />
        <div className="container-site relative">
          <SectionHeading eyebrow={t('processEyebrow')} title={t('processTitle')} className="mb-16" />
          <ProcessSteps steps={steps} />
        </div>
      </section>

      {/* G — Residential & commercial */}
      <section className="py-24 sm:py-32">
        <div className="container-site">
          <SectionHeading eyebrow={t('sectorsEyebrow')} title={`${t('residentialTitle')} · ${t('commercialTitle')}`} align="center" className="mb-16" />
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { k: 'residential-villa' as const, icon: Home, title: t('residentialTitle'), text: t('residentialText'), list: t.raw('residential') as string[] },
              { k: 'commercial-office' as const, icon: Building2, title: t('commercialTitle'), text: t('commercialText'), list: t.raw('commercial') as string[] },
            ].map((x, i) => (
              <Reveal key={x.k} delay={i * 0.15} className="group relative overflow-hidden rounded-3xl text-cream">
                <Parallax className="absolute inset-0" strength={40}>
                  <Photo k={x.k} locale={locale} className="h-full w-full" sizes="(min-width:1024px) 50vw, 100vw" />
                </Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-royal-900 via-royal-900/70 to-royal-900/20" />
                <div className="relative flex min-h-[560px] flex-col justify-end p-8 sm:p-12">
                  <x.icon className="h-9 w-9 text-gold" strokeWidth={1.3} />
                  <h3 className="mt-5 font-display text-4xl font-medium sm:text-5xl">{x.title}</h3>
                  <p className="mt-3 max-w-md text-cream/75">{x.text}</p>
                  <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 sm:max-w-md">
                    {x.list.map((li) => (
                      <li key={li} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-gold" /> {li}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials — appears automatically once real testimonials are added */}
      {testimonials.length > 0 && (
        <section className="bg-beige/60 py-24">
          <div className="container-site">
            <SectionHeading eyebrow={t('testimonialsEyebrow')} title={t('testimonialsTitle')} align="center" className="mb-12" />
            <TestimonialSlider items={testimonials.map((x) => ({ name: tr(x.name, locale), role: tr(x.role, locale), quote: tr(x.quote, locale) }))} labels={{ prev: p('prev'), next: p('next') }} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-beige/50 py-24 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading title={f('title')} /></div>
          <div className="lg:col-span-8"><FAQAccordion items={f.raw('items') as { q: string; a: string }[]} /></div>
        </div>
      </section>

      {/* H — Final CTA */}
      <CTASection title={t('ctaTitle')} text={t('ctaText')} waMessage={w('general')} locale={locale} />
    </>
  );
}
