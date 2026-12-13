'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { Logo } from '@/components/ui/Logo';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Photo } from '@/components/ui/Photo';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { business } from '@/config/business';
import { telHref, whatsappHref } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';
import type { Service } from '@/content/services';
import type { ImageKey } from '@/content/images';

type NavService = { slug: string; icon: Service['icon']; title: string; short: string; hero: ImageKey; heroVariant: Service['heroVariant'] };

export function Navbar({ services }: { services: NavService[] }) {
  const t = useTranslations('nav');
  const tw = useTranslations('whatsapp');
  const tc = useTranslations('cta');
  const locale = useLocale();
  const rawPath = usePathname();
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/$/, '') : rawPath;
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [preview, setPreview] = useState(services[0].slug);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(null);

  // Pages whose hero is light get a dark navbar from the start.
  const lightHero = services.some((s) => s.heroVariant === 'split' && pathname === `/services/${s.slug}`);
  const solid = scrolled || mega || lightHero;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { setMega(false); setDrawer(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && (setDrawer(false), setMega(false));
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [drawer]);

  const openMega = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setMega(true); };
  const closeMega = () => { closeTimer.current = setTimeout(() => setMega(false), 160); };

  const links = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/services', label: t('services'), mega: true },
    { href: '/projects', label: t('projects') },
    { href: '/contact', label: t('contact') },
  ] as const;
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const previewService = services.find((s) => s.slug === preview) ?? services[0];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-lux',
        solid ? 'bg-cream/90 text-royal shadow-[0_1px_0_rgba(53,17,63,.08)] backdrop-blur-xl' : 'bg-gradient-to-b from-royal-900/60 to-transparent text-cream',
      )}
    >
      <nav className={cn('container-site flex items-center justify-between gap-6 transition-all duration-700 ease-lux', scrolled ? 'h-[72px]' : 'h-[84px]')} aria-label="Main">
        <Link href="/" className="shrink-0" aria-label={locale === 'ar' ? business.name.ar : business.name.en}>
          <Logo locale={locale} />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href} className="relative" onMouseEnter={'mega' in l ? openMega : undefined} onMouseLeave={'mega' in l ? closeMega : undefined}>
              {'mega' in l ? (
                <div className="flex items-center gap-1">
                  <Link href={l.href} className="link-underline py-2 text-[15px] font-medium" aria-current={isActive(l.href) ? 'page' : undefined}>{l.label}</Link>
                  <button type="button" className="p-1" aria-expanded={mega} aria-controls="mega-menu" aria-label={t('allServices')} onClick={() => setMega((v) => !v)} onFocus={openMega}>
                    <ChevronDown className={cn('h-4 w-4 transition-transform duration-500', mega && 'rotate-180')} />
                  </button>
                </div>
              ) : (
                <Link href={l.href} className="link-underline py-2 text-[15px] font-medium" aria-current={isActive(l.href) ? 'page' : undefined}>{l.label}</Link>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden sm:flex" />
          <Link href="/contact" className={cn('btn hidden !min-h-[44px] !px-5 text-sm md:inline-flex', solid ? 'btn-royal' : 'btn-gold')}>{t('quote')}</Link>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-current/20 lg:hidden" onClick={() => setDrawer(true)} aria-label={t('menu')} aria-expanded={drawer} aria-controls="mobile-drawer">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* ── Mega menu ── */}
      <AnimatePresence>
        {mega && (
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
            className="absolute inset-x-0 top-full hidden border-t border-royal/10 bg-cream text-ink shadow-[0_30px_60px_-30px_rgba(53,17,63,.35)] lg:block"
          >
            <div className="container-site grid grid-cols-12 gap-10 py-10">
              <div className="col-span-3 flex flex-col justify-between border-e border-royal/10 pe-8">
                <div>
                  <p className="eyebrow">{t('services')}</p>
                  <p className="mt-4 font-display text-3xl leading-tight text-royal">{t('allServicesText')}</p>
                </div>
                <Link href="/services" className="btn btn-royal mt-6 self-start !min-h-[44px] text-sm">{t('allServices')} <ArrowUpRight className="arrow h-4 w-4" /></Link>
              </div>
              <ul className="col-span-6 grid grid-cols-2 gap-x-6 gap-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} onMouseEnter={() => setPreview(s.slug)} onFocus={() => setPreview(s.slug)} className="group flex gap-4 rounded-xl p-3 transition-colors hover:bg-beige/60">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/40 text-gold-dark transition-colors group-hover:bg-royal group-hover:text-gold"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
                      <span>
                        <span className="block font-semibold text-royal">{s.title}</span>
                        <span className="mt-0.5 line-clamp-2 block text-sm leading-snug text-ink/60">{s.short}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="col-span-3">
                <AnimatePresence mode="wait">
                  <motion.div key={previewService.slug} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="relative h-full min-h-[260px] overflow-hidden rounded-2xl">
                    <Photo k={previewService.hero} locale={locale} className="absolute inset-0" sizes="25vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal/85 via-royal/10 to-transparent" />
                    <p className="absolute inset-x-5 bottom-5 font-display text-2xl text-cream">{previewService.title}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile drawer (portalled so the header's backdrop-filter can't trap it) ── */}
      {mounted && createPortal(<AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-[60] bg-royal-900/60 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t('menu')}
              initial={{ x: locale === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: locale === 'ar' ? '-100%' : '100%' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="on-dark fixed inset-y-0 end-0 z-[70] flex w-full max-w-md flex-col overflow-y-auto bg-royal text-cream lg:hidden"
            >
              <div className="flex h-[84px] shrink-0 items-center justify-between px-6">
                <Logo locale={locale} />
                <button type="button" onClick={() => setDrawer(false)} className="grid h-11 w-11 place-items-center rounded-full border border-cream/25" aria-label={t('close')} ref={(el) => { el?.focus({ preventScroll: true }); }}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <motion.ul className="flex-1 px-6 pb-6" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}>
                {links.map((l) => (
                  <motion.li key={l.href} variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }} className="border-b border-cream/10">
                    <Link href={l.href} className={cn('block py-4 font-display text-3xl', isActive(l.href) && 'text-gold')}>{l.label}</Link>
                    {'mega' in l && (
                      <ul className="grid grid-cols-1 gap-1 pb-4">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}`} className="flex min-h-[44px] items-center gap-3 text-cream/75 hover:text-gold">
                              <ServiceIcon name={s.icon} className="h-4 w-4 text-gold" /> {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
              <div className="space-y-3 border-t border-cream/10 p-6">
                <LanguageSwitcher dark />
                <a href={whatsappHref(tw('general'))} target="_blank" rel="noopener" className="btn btn-wa w-full"><WhatsAppIcon /> {tc('whatsappShort')}</a>
                <a href={telHref()} className="btn btn-ghost-light w-full"><Phone className="h-4 w-4" /> <span dir="ltr">{business.phoneDisplay}</span></a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>, document.body)}
    </header>
  );
}
