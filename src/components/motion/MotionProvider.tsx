'use client';
import { MotionConfig } from 'framer-motion';

/** Respects the visitor's prefers-reduced-motion setting across every animation. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>{children}</MotionConfig>;
}
