import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Manrope, IBM_Plex_Sans_Arabic, Tajawal } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import { routing } from '@/i18n/routing';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { JsonLd } from '@/components/ui/JsonLd';
import { LocaleMemory } from '@/components/layout/LocaleMemory';
import { localBusinessLd, pageMetadata } from '@/lib/seo';
import { services } from '@/content/services';

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display-en', display: 'swap' });
const body = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body-en', display: 'swap' });
const arBody = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['300', '400', '500', '600'], variable: '--font-body-ar', display: 'swap' });
const arDisplay = Tajawal({ subsets: ['arabic'], weight: ['500', '700', '800'], variable: '--font-display-ar', display: 'swap' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: '#35113F', width: 'device-width', initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    ...pageMetadata({ locale, path: '', title: t('siteTitle'), description: t('siteDescription') }),
    title: { default: t('siteTitle'), template: `%s | ${locale === 'ar' ? 'المركز مدینہ' : 'Al Markaz Madinah'}` },
    icons: { icon: '/favicon.svg' },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations('nav');
  const ar = locale === 'ar';
  const navServices = services.map((s) => ({ slug: s.slug, icon: s.icon, title: s.title[locale], short: s.short[locale], hero: s.hero, heroVariant: s.heroVariant }));

  return (
    <html lang={ar ? 'ar-SA' : 'en'} dir={ar ? 'rtl' : 'ltr'} className={`${display.variable} ${body.variable} ${arBody.variable} ${arDisplay.variable}`}>
      <body
        suppressHydrationWarning
        style={{
          ['--font-display' as string]: ar ? 'var(--font-display-ar)' : 'var(--font-display-en)',
          ['--font-body' as string]: ar ? 'var(--font-body-ar)' : 'var(--font-body-en)',
        }}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-royal">
          {t('skip')}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionProvider>
            <LocaleMemory locale={locale} />
            <Navbar services={navServices} />
            <main id="main">{children}</main>
            <Footer locale={locale} />
            <WhatsAppFloat names={Object.fromEntries(services.map((s) => [s.slug, s.title[locale]]))} />
          </MotionProvider>
        </NextIntlClientProvider>
        <JsonLd data={localBusinessLd(locale)} />
      </body>
    </html>
  );
}
