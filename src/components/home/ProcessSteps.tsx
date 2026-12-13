'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MessagesSquare, Ruler, FileText, HardHat, ClipboardCheck, KeyRound } from 'lucide-react';

const icons = [MessagesSquare, Ruler, FileText, HardHat, ClipboardCheck, KeyRound];

/** Six steps on a gold line that draws itself as you scroll. */
export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <ol ref={ref} className="relative grid gap-y-12 md:grid-cols-2 md:gap-x-16 lg:grid-cols-3">
      <span className="absolute inset-y-0 start-[27px] w-px bg-cream/15 md:hidden" aria-hidden />
      <motion.span style={{ scaleY: scale }} className="absolute inset-y-0 start-[27px] w-px origin-top bg-gold md:hidden" aria-hidden />
      {steps.map((s, i) => {
        const I = icons[i % icons.length];
        return (
          <motion.li
            key={i}
            className="relative flex gap-6 md:block"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.12 }}
          >
            <div className="relative z-10 flex items-center gap-4 md:mb-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/50 bg-royal text-gold"><I className="h-6 w-6" strokeWidth={1.4} /></span>
              <span className="hidden h-px flex-1 bg-gradient-to-r from-gold/50 to-transparent md:block rtl:bg-gradient-to-l" />
            </div>
            <div>
              <p className="font-display text-sm text-gold" dir="ltr">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="h-card mt-1">{s.title}</h3>
              <p className="mt-3 max-w-sm text-cream/70">{s.text}</p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
