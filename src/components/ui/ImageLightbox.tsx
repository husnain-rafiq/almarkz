'use client';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type LightboxImage = { src: string; alt: string; width: number; height: number };

type Props = { images: LightboxImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void; labels: { close: string; prev: string; next: string }; rtl?: boolean; caption?: React.ReactNode };

/** Full-screen gallery: arrow keys, swipe, Escape. Direction-aware for Arabic. */
export function ImageLightbox({ images, index, onClose, onIndex, labels, rtl, caption }: Props) {
  const go = useCallback((d: number) => { if (index === null) return; onIndex((index + d + images.length) % images.length); }, [index, images.length, onIndex]);
  const [touchX, setTouchX] = useState<number | null>(null);

  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
    };
    window.addEventListener('keydown', k);
    document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.documentElement.style.overflow = ''; };
  }, [index, go, onClose, rtl]);

  const img = index !== null ? images[index] : null;
  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex flex-col bg-royal-900/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => { if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1)); setTouchX(null); }}
        >
          <div className="flex items-center justify-between p-4 text-cream sm:p-6">
            <span className="text-sm tabular-nums text-cream/70" dir="ltr">{index! + 1} / {images.length}</span>
            <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:border-gold hover:text-gold" aria-label={labels.close} autoFocus>
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex-1" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.div key={img.src} className="absolute inset-4 sm:inset-x-20" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" onClick={(e) => e.stopPropagation()} />
              </motion.div>
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label={labels.prev} className="absolute start-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream hover:bg-gold hover:text-royal sm:start-6">
                  <ChevronLeft className="h-6 w-6 rtl:-scale-x-100" />
                </button>
                <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label={labels.next} className="absolute end-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream hover:bg-gold hover:text-royal sm:end-6">
                  <ChevronRight className="h-6 w-6 rtl:-scale-x-100" />
                </button>
              </>
            )}
          </div>
          <div className="p-4 text-center text-sm text-cream/75 sm:p-6">{caption ?? img.alt}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
