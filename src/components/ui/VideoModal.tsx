'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';

/** Opens a muted-by-default video in a modal. Renders nothing until a video URL is configured. */
export function VideoModal({ src, poster, label, closeLabel }: { src: string | null; poster?: string; label: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open]);
  if (!src) return null;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group inline-flex items-center gap-3 text-cream">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-cream/40 transition group-hover:border-gold group-hover:bg-gold group-hover:text-royal"><Play className="h-5 w-5" /></span>
        <span className="text-sm font-semibold">{label}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" className="fixed inset-0 z-[90] grid place-items-center bg-royal-900/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <button type="button" className="absolute end-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-cream/30 text-cream" aria-label={closeLabel} autoFocus><X className="h-5 w-5" /></button>
            <motion.video src={src} poster={poster} controls autoPlay muted playsInline className="max-h-[80vh] w-full max-w-5xl rounded-2xl" initial={{ scale: 0.95 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
