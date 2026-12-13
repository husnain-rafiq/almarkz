'use client';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { ImageLightbox, type LightboxImage } from './ImageLightbox';
import { cn } from '@/lib/utils';

type Props = { images: LightboxImage[]; labels: { close: string; prev: string; next: string; open: string }; rtl?: boolean; variant?: 'masonry' | 'editorial' };

/** Service-page gallery. "editorial" = asymmetric rhythm; "masonry" = natural aspect columns. */
export function GalleryGrid({ images, labels, rtl, variant = 'editorial' }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const pattern = ['md:col-span-7 md:row-span-2', 'md:col-span-5', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4', 'md:col-span-6', 'md:col-span-6'];
  return (
    <>
      <div className={cn(variant === 'masonry' ? 'columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4' : 'grid auto-rows-[220px] grid-cols-1 gap-4 sm:auto-rows-[260px] md:grid-cols-12')}>
        {images.map((im, i) => (
          <motion.button
            type="button"
            key={im.src + i}
            onClick={() => setIndex(i)}
            aria-label={`${labels.open}: ${im.alt}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5% 0px' }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.08 }}
            className={cn('img-zoom group relative block w-full overflow-hidden rounded-2xl bg-beige', variant === 'editorial' && pattern[i % pattern.length], variant === 'masonry' && 'break-inside-avoid')}
            style={variant === 'masonry' ? { aspectRatio: `${im.width}/${im.height}` } : undefined}
          >
            <Image src={im.src} alt={im.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-royal/0 transition-colors duration-500 group-hover:bg-royal/35" />
            <span className="absolute bottom-4 end-4 grid h-11 w-11 scale-75 place-items-center rounded-full bg-cream text-royal opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
              <ZoomIn className="h-5 w-5" />
            </span>
          </motion.button>
        ))}
      </div>
      <ImageLightbox images={images} index={index} onClose={() => setIndex(null)} onIndex={setIndex} labels={labels} rtl={rtl} />
    </>
  );
}
