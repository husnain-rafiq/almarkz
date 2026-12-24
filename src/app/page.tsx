import { business } from '@/config/business';
import { LOCALE_STORAGE_KEY, routing } from '@/i18n/routing';

/**
 * "/" — sends visitors to their remembered language (localStorage), otherwise
 * to the default language (Arabic), whatever the browser language is.
 * Works on static hosting (no server middleware needed).
 */
export const metadata = { title: business.name.ar, robots: { index: false } };

const script = `(function(){var l='${routing.defaultLocale}';try{var s=localStorage.getItem('${LOCALE_STORAGE_KEY}');if(s==='ar'||s==='en'){l=s}}catch(e){}location.replace('/'+l+'/')})();`;

export default function RootRedirect() {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta httpEquiv="refresh" content={`2;url=/${routing.defaultLocale}/`} />
        <script dangerouslySetInnerHTML={{ __html: script }} />
      </head>
      <body style={{ background: '#35113F', color: '#F8F3EC', fontFamily: 'system-ui', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0 }}>
        <p>
          <a href="/ar/" style={{ color: '#C5A66C' }}>{business.name.ar}</a> · <a href="/en/" style={{ color: '#C5A66C' }} lang="en">{business.name.en}</a>
        </p>
      </body>
    </html>
  );
}
