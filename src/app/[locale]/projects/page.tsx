import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Info } from 'lucide-react';
import { projects, projectCategories } from '@/content/projects';
import { getService } from '@/content/services';
import { img } from '@/content/images';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { Reveal } from '@/components/motion/Reveal';
import { pageMetadata } from '@/lib/seo';
import { t as tr } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({ locale, path: '/projects', title: t('projectsTitle'), description: t('projectsDescription'), image: '/images/project-01.webp' });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');
  const n = await getTranslations('nav');
  const s = await getTranslations('sample');
  const c = await getTranslations('cta');
  const h = await getTranslations('home');
  const w = await getTranslations('whatsapp');

  const view = projects.map((p) => ({
    id: p.id, sample: p.sample, title: tr(p.title, locale), location: tr(p.location, locale), summary: tr(p.summary, locale),
    scope: p.scope.map((x) => tr(x, locale)), categories: p.categories,
    services: p.services.map((slug) => ({ slug, title: tr(getService(slug)!.title, locale) })),
    images: p.images.map((k) => { const i = img(k); return { src: i.src, alt: tr(i.alt, locale), width: i.width, height: i.height }; }),
  }));

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-royal pb-16 pt-36 text-cream sm:pt-44">
        <div className="pointer-events-none absolute -start-40 -top-20 h-[480px] w-[480px] rounded-full border border-gold/15" aria-hidden />
        <div className="container-site relative">
          <Breadcrumbs items={[{ label: n('breadcrumbHome'), href: '/' }, { label: n('projects'), href: '/projects' }]} locale={locale} />
          <Reveal className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">{t('eyebrow')}</p>
              <h1 className="h-display mt-5">{t('title')}</h1>
            </div>
            <p className="lead lg:col-span-5">{t('text')}</p>
          </Reveal>
        </div>
      </section>
      <section className="container-site py-16 sm:py-20">
        <p className="mb-10 flex items-start gap-3 rounded-xl border border-gold/50 bg-beige/50 px-5 py-4 text-sm text-ink/70"><Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{s('note')}</p>
        <ProjectGallery
          projects={view}
          categories={projectCategories.map((x) => ({ id: x.id, label: tr(x.label, locale) }))}
          rtl={locale === 'ar'}
          labels={{ all: t('all'), scope: t('scope'), services: t('services'), empty: t('empty'), close: t('close'), prev: t('prev'), next: t('next'), sample: s('badge'), enquire: t('enquire'), view: c('viewProject') }}
        />
      </section>
      <CTASection title={h('ctaTitle')} text={h('ctaText')} waMessage={w('general')} image="project-06" locale={locale} />
    </>
  );
}
