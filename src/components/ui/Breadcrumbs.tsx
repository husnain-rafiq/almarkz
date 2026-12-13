import { ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { JsonLd } from './JsonLd';
import { breadcrumbLd } from '@/lib/seo';
import { business } from '@/config/business';

export function Breadcrumbs({ items, locale, light }: { items: { label: string; href: string }[]; locale: string; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={light ? 'text-ink/60' : 'text-cream/70'}>
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-50 rtl:-scale-x-100" aria-hidden />}
            {i === items.length - 1 ? <span aria-current="page" className={light ? 'text-royal' : 'text-cream'}>{it.label}</span> : <Link href={it.href} className="link-underline">{it.label}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbLd(items.map((it) => ({ name: it.label, url: `${business.siteUrl}/${locale}${it.href === '/' ? '' : it.href}` })))} />
    </nav>
  );
}
