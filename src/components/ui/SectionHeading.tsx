import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

type Props = { eyebrow?: string; title: string; text?: string; align?: 'start' | 'center'; className?: string; as?: 'h1' | 'h2' };

export function SectionHeading({ eyebrow, title, text, align = 'start', className, as: H = 'h2' }: Props) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className={cn('eyebrow', align === 'center' && 'justify-center')}>{eyebrow}</p>}
      <H className="h-section mt-4">{title}</H>
      {text && <p className="lead mt-5">{text}</p>}
    </Reveal>
  );
}
