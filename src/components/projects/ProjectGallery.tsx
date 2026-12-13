'use client';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export type ProjectView = {
  id: string; sample: boolean; title: string; location: string; summary: string; scope: string[];
  categories: string[]; services: { slug: string; title: string }[];
  images: { src: string; alt: string; width: number; height: number }[];
};

type Labels = { all: string; scope: string; services: string; empty: string; close: string; prev: string; next: string; sample: string; enquire: string; view: string };

/** Filterable portfolio with animated re-layout and a project detail modal (deep-linkable via #project-id). */
export function ProjectGallery({ projects, categories, labels, rtl }: { projects: ProjectView[]; categories: { id: string; label: string }[]; labels: Labels; rtl: boolean }) {
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [imgIdx, setImgIdx] = useState(0);
  const shown = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter, projects]);
  const open = projects.find((p) => p.id === openId) ?? null;

  useEffect(() => {
    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (projects.some((p) => p.id === id)) { setOpenId(id); setImgIdx(0); } };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [projects]);

  const close = () => { setOpenId(null); if (location.hash) history.replaceState(null, '', location.pathname + location.search); };
  const step = (d: number) => open && setImgIdx((i) => (i + d + open.images.length) % open.images.length);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
    };
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); document.documentElement.style.overflow = ''; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, rtl]);

  const shapes = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[4/3]', 'aspect-[4/5]', 'aspect-[3/2]'];

  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label={labels.all}>
        {[{ id: 'all', label: labels.all }, ...categories].map((c) => {
          const count = c.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(c.id)).length;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={cn('relative flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors', filter === c.id ? 'text-cream' : 'text-royal hover:bg-beige')}
            >
              {filter === c.id && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-royal" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              {c.label} <span className={cn('text-xs', filter === c.id ? 'text-gold' : 'text-ink/40')} dir="ltr">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5 }} className={cn(i % 3 === 1 && 'lg:mt-16')}>
              <button type="button" onClick={() => { setOpenId(p.id); setImgIdx(0); history.replaceState(null, '', `#${p.id}`); }} className="group block w-full text-start" aria-haspopup="dialog">
                <div className={cn('img-zoom relative overflow-hidden rounded-2xl bg-beige', shapes[i % shapes.length])}>
                  <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-royal-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {p.sample && <span className="absolute start-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-royal">{labels.sample}</span>}
                  <span className="absolute bottom-4 end-4 flex translate-y-3 items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-royal opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{labels.view} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></span>
                </div>
                <h3 className="h-card mt-5 text-royal">{p.title}</h3>
                <p className="mt-1 text-sm text-ink/55">{p.scope.join(' · ')}</p>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p className="py-20 text-center text-ink/50">{labels.empty}</p>}

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-labelledby="project-title" className="fixed inset-0 z-[80] overflow-y-auto bg-royal-900/90 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <motion.div className="relative mx-auto my-6 w-[min(1200px,calc(100%-24px))] overflow-hidden rounded-3xl bg-cream" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.5 }} onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={close} className="absolute end-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-royal shadow" aria-label={labels.close} autoFocus><X className="h-5 w-5" /></button>
              <div className="grid lg:grid-cols-12">
                <div className="relative aspect-[4/3] bg-royal-900 lg:col-span-8 lg:aspect-auto lg:min-h-[620px]">
                  <AnimatePresence mode="wait">
                    <motion.div key={imgIdx} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                      <Image src={open.images[imgIdx].src} alt={open.images[imgIdx].alt} fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover" />
                    </motion.div>
                  </AnimatePresence>
                  {open.images.length > 1 && (
                    <div className="absolute bottom-4 start-4 flex gap-2">
                      <button type="button" onClick={() => step(-1)} aria-label={labels.prev} className="grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-royal hover:bg-gold"><ChevronLeft className="h-5 w-5 rtl:-scale-x-100" /></button>
                      <button type="button" onClick={() => step(1)} aria-label={labels.next} className="grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-royal hover:bg-gold"><ChevronRight className="h-5 w-5 rtl:-scale-x-100" /></button>
                    </div>
                  )}
                </div>
                <div className="flex flex-col p-7 sm:p-10 lg:col-span-4">
                  {open.sample && <span className="w-fit rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-dark">{labels.sample}</span>}
                  <h2 id="project-title" className="mt-4 font-display text-3xl font-medium leading-tight text-royal">{open.title}</h2>
                  <p className="mt-1 text-sm text-ink/50">{open.location}</p>
                  <p className="mt-5 text-ink/75">{open.summary}</p>
                  <h3 className="mt-7 font-sans text-sm font-semibold text-gold-dark">{labels.scope}</h3>
                  <ul className="mt-2 flex flex-wrap gap-2">{open.scope.map((s) => <li key={s} className="rounded-full bg-beige px-3 py-1 text-sm">{s}</li>)}</ul>
                  <h3 className="mt-6 font-sans text-sm font-semibold text-gold-dark">{labels.services}</h3>
                  <ul className="mt-2 space-y-1">{open.services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="link-underline text-royal">{s.title}</Link></li>)}</ul>
                  <div className="mt-6 grid grid-cols-3 gap-2">
                    {open.images.map((im, i) => (
                      <button key={im.src} type="button" onClick={() => setImgIdx(i)} className={cn('relative aspect-square overflow-hidden rounded-lg ring-2 transition', i === imgIdx ? 'ring-gold' : 'ring-transparent opacity-70 hover:opacity-100')} aria-label={im.alt}>
                        <Image src={im.src} alt="" fill sizes="120px" className="object-cover" />
                      </button>
                    ))}
                  </div>
                  <Link href="/contact" className="btn btn-royal mt-auto pt-0 lg:mt-8">{labels.enquire}</Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
