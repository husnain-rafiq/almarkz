'use client';
import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

type Img = { src: string; alt: string };
type Props = { before: Img; after: Img; labels: { before: string; after: string; drag: string }; rtl?: boolean };

/**
 * Drag, click or use arrow keys to compare. In RTL the "before" image sits on the right,
 * so the slider reads naturally in both directions.
 */
export function BeforeAfterSlider({ before, after, labels, rtl }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const fromEvent = useCallback((clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    let p = ((clientX - r.left) / r.width) * 100;
    if (rtl) p = 100 - p;
    setPos(Math.max(2, Math.min(98, p)));
  }, [rtl]);

  const start = rtl ? 'right' : 'left';
  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl bg-beige touch-none"
      onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); fromEvent(e.clientX); }}
      onPointerMove={(e) => dragging.current && fromEvent(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <Image src={after.src} alt={after.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: rtl ? `inset(0 0 0 ${100 - pos}%)` : `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover grayscale-[35%]" />
      </div>
      <span className="absolute top-4 rounded-full bg-royal/80 px-3 py-1 text-xs font-semibold text-cream backdrop-blur" style={{ [start]: 16 }}>{labels.before}</span>
      <span className="absolute top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-royal" style={{ [rtl ? 'left' : 'right']: 16 }}>{labels.after}</span>
      <div className="absolute inset-y-0 w-px bg-cream shadow-[0_0_0_1px_rgba(53,17,63,.15)]" style={{ [start]: `${pos}%` }}>
        <button
          type="button"
          role="slider"
          aria-label={labels.drag}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            const fwd = rtl ? 'ArrowLeft' : 'ArrowRight';
            const back = rtl ? 'ArrowRight' : 'ArrowLeft';
            if (e.key === fwd) setPos((p) => Math.min(98, p + 4));
            if (e.key === back) setPos((p) => Math.max(2, p - 4));
          }}
          className="absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-2 border-cream bg-royal text-gold shadow-xl ltr:-translate-x-1/2 rtl:translate-x-1/2"
        >
          <MoveHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
