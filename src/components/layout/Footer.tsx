import { getTranslations } from 'next-intl/server';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { business } from '@/config/business';
import { services } from '@/content/services';
import { Logo } from '@/components/ui/Logo';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { telHref, whatsappHref } from '@/lib/whatsapp';
import { t as tr } from '@/lib/utils';

const socialLabels: Record<string, string> = { instagram: 'Instagram', x: 'X', tiktok: 'TikTok', snapchat: 'Snapchat', linkedin: 'LinkedIn' };

export async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations('footer');
  const n = await getTranslations('nav');
  const c = await getTranslations('cta');
  const w = await getTranslations('whatsapp');
  const ct = await getTranslations('contact');
  const year = new Date().getFullYear();
  const socials = Object.entries(business.social);

  return (
    <footer className="on-dark relative overflow-hidden bg-royal-900 text-cream">
      <div className="pointer-events-none absolute -top-40 end-[-10%] h-[520px] w-[520px] rounded-full border border-gold/10" aria-hidden />
      <div className="pointer-events-none absolute -top-24 end-[-4%] h-[380px] w-[380px] rounded-full border border-gold/10" aria-hidden />
      <div className="container-site relative grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo locale={locale} />
          <p className="mt-6 max-w-sm text-cream/70">{t('intro')}</p>
          <p className="mt-6 font-display text-2xl text-gold" lang="ar">{business.name.ar}</p>
          <p className="font-display text-xl text-cream/80" lang="en">{business.name.en}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h2 className="font-sans text-sm font-semibold text-gold">{t('servicesTitle')}</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-cream/75">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="link-underline hover:text-cream">{tr(s.title, locale)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-sm font-semibold text-gold">{t('companyTitle')}</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-cream/75">
              {(['home', 'about', 'services', 'projects', 'contact'] as const).map((k) => (
                <li key={k}><Link href={k === 'home' ? '/' : `/${k}`} className="link-underline hover:text-cream">{n(k)}</Link></li>
              ))}
            </ul>
            <h2 className="mt-10 font-sans text-sm font-semibold text-gold">{t('languages')}</h2>
            <LanguageSwitcher dark className="mt-4" />
          </div>
          <div>
            <h2 className="font-sans text-sm font-semibold text-gold">{t('contactTitle')}</h2>
            <ul className="mt-5 space-y-4 text-[15px] text-cream/80">
              <li><a href={telHref()} className="flex items-center gap-3 hover:text-gold"><Phone className="h-4 w-4 text-gold" /><span dir="ltr">{business.phoneDisplay}</span></a></li>
              <li><a href={whatsappHref(w('general'))} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-gold"><WhatsAppIcon className="h-4 w-4 text-gold" /><span dir="ltr">{business.whatsappDisplay}</span></a></li>
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-gold" />{tr(business.location.city, locale)}, {tr(business.location.country, locale)}</li>
              {business.email && <li><a href={`mailto:${business.email}`} className="flex items-center gap-3 hover:text-gold"><Mail className="h-4 w-4 text-gold" />{business.email}</a></li>}
            </ul>
            <a href={whatsappHref(w('general'))} target="_blank" rel="noopener" className="btn btn-wa mt-6 !min-h-[44px] text-sm"><WhatsAppIcon className="h-4 w-4" /> {c('whatsappShort')}</a>

            <h2 className="mt-10 font-sans text-sm font-semibold text-gold">{t('followTitle')}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {socials.map(([k, url]) => (
                <li key={k}>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener" className="inline-flex h-9 items-center rounded-full border border-cream/20 px-3 text-xs hover:border-gold hover:text-gold">{socialLabels[k]}</a>
                  ) : (
                    <span className="inline-flex h-9 items-center rounded-full border border-dashed border-cream/15 px-3 text-xs text-cream/40" title={t('socialSoon')}>{socialLabels[k]}</span>
                  )}
                </li>
              ))}
            </ul>
            {socials.every(([, u]) => !u) && <p className="mt-2 text-xs text-cream/40">{t('socialSoon')}</p>}
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-site flex flex-col gap-2 py-6 text-[13px] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {locale === 'ar' ? business.name.ar : business.name.en}. {t('rights')}</p>
          <p>{t('imageCredit')} · {ct('location')}: {tr(business.location.city, locale)}</p>
        </div>
      </div>
    </footer>
  );
}
