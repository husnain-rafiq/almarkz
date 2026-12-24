import type { Metadata } from 'next';
import { business } from '@/config/business';
import { routing } from '@/i18n/routing';

/** Path without locale, e.g. '' | '/about' | '/services/ceilings' */
export function pageMetadata({ locale, path, title, description, image }: {
  locale: string; path: string; title: string; description: string; image?: string;
}): Metadata {
  const url = `${business.siteUrl}/${locale}${path}`;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l === 'ar' ? 'ar-SA' : 'en-SA'] = `${business.siteUrl}/${l}${path}`;
  languages['x-default'] = `${business.siteUrl}/${routing.defaultLocale}${path}`;
  const ogImage = `${business.siteUrl}${image ?? '/images/home-hero.webp'}`;
  const siteName = locale === 'ar' ? business.name.ar : business.name.en;
  return {
    title,
    description,
    metadataBase: new URL(business.siteUrl),
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website', url, title, description, siteName,
      locale: locale === 'ar' ? 'ar_SA' : 'en_SA',
      alternateLocale: locale === 'ar' ? ['en_SA'] : ['ar_SA'],
      images: [{ url: ogImage, width: 1920, height: 1280, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  };
}

/** LocalBusiness — only real, supplied details. No ratings, reviews or invented address. */
export function localBusinessLd(locale: string) {
  const ar = locale === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${business.siteUrl}/#business`,
    name: ar ? business.name.ar : business.name.en,
    alternateName: ar ? business.name.en : business.name.ar,
    url: `${business.siteUrl}/${locale}`,
    telephone: business.phoneDisplay,
    image: `${business.siteUrl}/images/home-hero.webp`,
    ...(business.email ? { email: business.email } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: ar ? business.location.city.ar : business.location.city.en,
      addressCountry: business.location.countryCode,
      ...(business.location.streetAddress ? { streetAddress: business.location.streetAddress } : {}),
    },
    areaServed: { '@type': 'City', name: 'Riyadh' },
    sameAs: Object.values(business.social).filter(Boolean),
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}
