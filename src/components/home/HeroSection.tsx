'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

type Props = {
  image: { src: string; alt: string };
  eyebrow: string; line1: string; line2: string; text: string;
  cta: { explore: string; whatsapp: string; scroll: string };
  waHref: string; rtl: boolean; nameAlt: string;
  video?: string | null;
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Cinematic hero: slow zoom, parallax on scroll, masked word-by-word headline. */
export function HeroSection({ image, eyebrow, line1, line2, text, cta, waHref, rtl, nameAlt, video }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '18%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = (s: string, base: number) =>
    s.split(' ').map((w, i) => (
      <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: base + i * 0.08, ease }}>
          {w}&nbsp;
        </motion.span>
      </span>
    ));

  return (
    <section ref={ref} className="on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-royal-900 text-cream">
      <motion.div className="absolute inset-0 -z-20" style={{ y }}>
        <motion.div className="absolute inset-0" initial={{ scale: 1.15, clipPath: 'inset(8% 8% 8% 8%)' }} animate={{ scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: 2.2, ease }}>
          {video ? (
            <video className="h-full w-full object-cover" src={video} poster={image.src} autoPlay muted loop playsInline preload="metadata" />
          ) : (
            <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
          )}
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-royal-900 via-royal-900/55 to-royal-900/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-royal/70 via-transparent to-transparent rtl:bg-gradient-to-l" />

      {/* Gold architectural lines */}
      <motion.div className="pointer-events-none absolute inset-y-0 start-[8%] hidden w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent lg:block" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.8, delay: 0.4, ease }} aria-hidden />

      <motion.div style={{ opacity: fade }} className="container-site relative w-full pb-20 pt-40 sm:pb-28">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }}>{eyebrow}</motion.p>
        <h1 className="h-display mt-6 max-w-5xl">
          <span className="block">{words(line1, 0.45)}</span>
          <span className="block text-gold-light">{words(line2, 0.75)}</span>
        </h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.p className="lead max-w-xl lg:col-span-6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.15, ease }}>{text}</motion.p>
          <motion.div className="flex flex-wrap gap-4 lg:col-span-6 lg:justify-end" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.3, ease }}>
            <Link href="/services" className="btn btn-gold">{cta.explore} <ArrowRight className="arrow h-4 w-4" /></Link>
            <a href={waHref} target="_blank" rel="noopener" className="btn btn-ghost-light backdrop-blur-sm"><WhatsAppIcon /> {cta.whatsapp}</a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-cream/70 sm:flex rtl:translate-x-1/2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        <span>{cta.scroll}</span>
        <span className="relative h-12 w-px overflow-hidden bg-cream/20"><span className="absolute inset-x-0 top-0 h-1/2 animate-scrollcue bg-gold" /></span>
      </motion.div>
      <motion.p className="absolute bottom-6 start-6 hidden font-display text-lg text-cream/50 sm:block" lang={rtl ? 'en' : 'ar'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}>
        {nameAlt}
      </motion.p>
    </section>
  );
}
