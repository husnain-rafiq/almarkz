'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

type T = { name: string; role: string; quote: string };

/** Shown only when real testimonials exist in content/testimonials.ts. */
export function TestimonialSlider({ items, labels }: { items: T[]; labels: { prev: string; next: string } }) {
  const [i, setI] = useState(0);
  if (!items.length) return null;
  const it = items[i];
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Quote className="mx-auto h-10 w-10 text-gold" />
      <AnimatePresence mode="wait">
        <motion.figure key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5 }}>
          <blockquote className="mt-6 font-display text-2xl leading-snug sm:text-3xl">{it.quote}</blockquote>
          <figcaption className="mt-6 text-sm"><span className="font-semibold">{it.name}</span> · <span className="opacity-70">{it.role}</span></figcaption>
        </motion.figure>
      </AnimatePresence>
      {items.length > 1 && (
        <div className="mt-8 flex justify-center gap-3">
          <button type="button" aria-label={labels.prev} onClick={() => setI((i - 1 + items.length) % items.length)} className="grid h-11 w-11 place-items-center rounded-full border border-current/20"><ChevronLeft className="h-5 w-5 rtl:-scale-x-100" /></button>
          <button type="button" aria-label={labels.next} onClick={() => setI((i + 1) % items.length)} className="grid h-11 w-11 place-items-center rounded-full border border-current/20"><ChevronRight className="h-5 w-5 rtl:-scale-x-100" /></button>
        </div>
      )}
    </div>
  );
}
