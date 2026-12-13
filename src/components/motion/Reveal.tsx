'use client';
import { motion, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

type Props = { children: React.ReactNode; className?: string; delay?: number; y?: number; as?: 'div' | 'li' | 'section' | 'span' };

/** Fades and lifts content into view once, as it scrolls in. */
export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: Props) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </M>
  );
}

const parent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
export const staggerItem: Variants = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } } };

export function Stagger({ children, className, as = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  const M = motion[as];
  return (
    <M className={className} variants={parent} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-8% 0px' }}>
      {children}
    </M>
  );
}

export function StaggerItem({ children, className, as = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'li' }) {
  const M = motion[as];
  return <M className={className} variants={staggerItem}>{children}</M>;
}

/** Image reveal: a curtain wipes away (direction-aware for RTL) as the frame enters view. */
export function ClipReveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(12% 12% 12% 12% round 4px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 4px)', opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.3, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
