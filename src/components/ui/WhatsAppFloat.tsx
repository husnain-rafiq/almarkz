'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { whatsappHref } from '@/lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { usePathname } from '@/i18n/navigation';

/** Floating WhatsApp button on every page. On a service page the message names that service. */
export function WhatsAppFloat({ names }: { names: Record<string, string> }) {
  const t = useTranslations('whatsapp');
  const pathname = usePathname();
  const slug = pathname.match(/^\/services\/([^/]+)/)?.[1];
  const service = slug ? names[slug] : null;
  const msg = service ? t('service', { service }) : t('general');
  return (
    <motion.a
      href={whatsappHref(msg)}
      target="_blank"
      rel="noopener"
      aria-label={t('floating')}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 18 }}
      className="group fixed bottom-5 end-5 z-40 flex h-14 items-center gap-3 rounded-full bg-[#1f9d57] ps-4 pe-4 text-white shadow-[0_14px_40px_-12px_rgba(31,157,87,.8)] transition-all hover:pe-6 sm:bottom-7 sm:end-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1f9d57]/40 [animation-duration:2.6s]" aria-hidden />
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-[200px] sm:inline">{t('floating')}</span>
    </motion.a>
  );
}
