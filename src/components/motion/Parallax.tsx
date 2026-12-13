'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/** Moves its child slowly against the scroll for a subtle depth effect. */
export function Parallax({ children, className, strength = 60 }: { children: React.ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-strength, strength]);
  return (
    <div ref={ref} className={`overflow-hidden ${/\babsolute\b/.test(className ?? '') ? '' : 'relative'} ${className ?? ''}`}>
      <motion.div style={{ y }} className="absolute -inset-y-[70px] inset-x-0">{children}</motion.div>
    </div>
  );
}
