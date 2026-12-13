import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('notFound');
  return (
    <section className="on-dark grid min-h-[80vh] place-items-center bg-royal px-6 pt-24 text-center text-cream">
      <div>
        <p className="font-display text-7xl text-gold">404</p>
        <h1 className="h-section mt-4">{t('title')}</h1>
        <p className="lead mx-auto mt-4 max-w-md">{t('text')}</p>
        <Link href="/" className="btn btn-gold mt-8">{t('back')}</Link>
      </div>
    </section>
  );
}
