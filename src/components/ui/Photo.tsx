import Image from 'next/image';
import { img, type ImageKey } from '@/content/images';
import { cn } from '@/lib/utils';

type Props = { k: ImageKey; locale: string; className?: string; sizes?: string; priority?: boolean; fill?: boolean; imgClassName?: string };

/**
 * Every photo goes through here: localised alt text, lazy loading below the fold,
 * responsive `sizes`, and a warm beige placeholder so layouts never jump.
 */
export function Photo({ k, locale, className, sizes = '(min-width: 1024px) 50vw, 100vw', priority, fill = true, imgClassName }: Props) {
  const i = img(k);
  const alt = locale === 'ar' ? i.alt.ar : i.alt.en;
  if (!fill) return <Image src={i.src} alt={alt} width={i.width} height={i.height} sizes={sizes} priority={priority} className={cn('h-auto w-full bg-beige', imgClassName, className)} />;
  return (
    <div className={cn('overflow-hidden bg-beige', /\babsolute\b/.test(className ?? '') ? '' : 'relative', className)}>
      <Image src={i.src} alt={alt} fill sizes={sizes} priority={priority} className={cn('object-cover', imgClassName)} />
    </div>
  );
}
