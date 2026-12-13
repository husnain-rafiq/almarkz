import { business } from '@/config/business';

/**
 * "/" — sends visitors to their remembered language (localStorage), otherwise
 * Arabic browsers to /ar and everyone else to the default /en.
 * Works on static hosting (no server middleware needed).
 */
export const metadata = { title: business.name.en, robots: { index: false } };

const script = `(function(){var l='en';try{var s=localStorage.getItem('amm-locale');if(s==='ar'||s==='en'){l=s}else if((navigator.language||'').toLowerCase().indexOf('ar')===0){l='ar'}}catch(e){}location.replace('/'+l+'/')})();`;

export default function RootRedirect() {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="2;url=/en/" />
        <script dangerouslySetInnerHTML={{ __html: script }} />
      </head>
      <body style={{ background: '#35113F', color: '#F8F3EC', fontFamily: 'system-ui', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0 }}>
        <p>
          <a href="/en/" style={{ color: '#C5A66C' }}>{business.name.en}</a> · <a href="/ar/" style={{ color: '#C5A66C' }} lang="ar">{business.name.ar}</a>
        </p>
      </body>
    </html>
  );
}
