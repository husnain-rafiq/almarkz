import { Check } from 'lucide-react';
import { Photo } from '@/components/ui/Photo';
import { Reveal, Stagger, StaggerItem, ClipReveal } from '@/components/motion/Reveal';
import type { Service } from '@/content/services';
import { t } from '@/lib/utils';

/** Four layouts for the "what's included" list, chosen per service. */
export function SubServices({ service: s, locale, heading }: { service: Service; locale: string; heading: string }) {
  const items = s.subs.map((x) => ({ title: t(x.title, locale), text: t(x.text, locale) }));
  const dark = s.tone === 'royal';

  if (s.layout === 'sticky') {
    return (
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal><h2 className="h-section">{heading}</h2></Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {s.subsImages.map((k, i) => (
                <ClipReveal key={k} delay={i * 0.1} className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square'}`}>
                  <Photo k={k} locale={locale} className="absolute inset-0" sizes="25vw" />
                </ClipReveal>
              ))}
            </div>
          </div>
        </div>
        <Stagger as="ol" className="lg:col-span-7">
          {items.map((it, i) => (
            <StaggerItem as="li" key={i} className={`group grid grid-cols-[3rem_1fr] gap-4 border-b py-7 ${dark ? 'border-cream/10' : 'border-royal/10'}`}>
              <span className="font-display text-lg text-gold" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="h-card transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{it.title}</h3>
                <p className={`mt-2 ${dark ? 'text-cream/70' : 'text-ink/65'}`}>{it.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    );
  }

  if (s.layout === 'grid') {
    return (
      <>
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-section max-w-2xl">{heading}</h2>
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-12">
          <ClipReveal className="relative min-h-[360px] overflow-hidden rounded-3xl lg:col-span-4 lg:row-span-2">
            <Photo k={s.subsImages[0]} locale={locale} className="absolute inset-0" sizes="33vw" />
          </ClipReveal>
          <Stagger className="grid gap-px overflow-hidden rounded-3xl bg-royal/10 sm:grid-cols-2 lg:col-span-8">
            {items.map((it, i) => (
              <StaggerItem key={i} className={`bg-cream p-7 transition-colors duration-500 hover:bg-white ${i === items.length - 1 && items.length % 2 ? 'sm:col-span-2' : ''}`}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/15 text-gold-dark"><Check className="h-4 w-4" /></span>
                <h3 className="mt-4 font-sans text-lg font-semibold text-royal">{it.title}</h3>
                <p className="mt-1.5 text-[15px] text-ink/65">{it.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </>
    );
  }

  if (s.layout === 'index') {
    return (
      <>
        <Reveal><h2 className="h-section max-w-2xl">{heading}</h2></Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Stagger as="ul" className={`columns-1 gap-x-12 sm:columns-2 lg:col-span-8 ${dark ? '' : ''}`}>
            {items.map((it, i) => (
              <StaggerItem as="li" key={i} className={`mb-8 break-inside-avoid border-s-2 ps-5 ${dark ? 'border-gold/60' : 'border-gold'}`}>
                <h3 className="font-sans text-xl font-semibold">{it.title}</h3>
                <p className={`mt-1.5 ${dark ? 'text-cream/70' : 'text-ink/65'}`}>{it.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <ClipReveal className="relative min-h-[420px] overflow-hidden rounded-3xl lg:col-span-4">
            <Photo k={s.subsImages[0]} locale={locale} className="absolute inset-0" sizes="33vw" />
          </ClipReveal>
        </div>
      </>
    );
  }

  // rows — alternating image strip with list
  return (
    <>
      <Reveal><h2 className="h-section max-w-2xl">{heading}</h2></Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {s.subsImages.map((k, i) => (
          <ClipReveal key={k} delay={i * 0.1} className={`relative overflow-hidden rounded-2xl ${i === 1 ? 'aspect-[3/4] sm:-mt-8' : 'aspect-[3/4]'}`}>
            <Photo k={k} locale={locale} className="absolute inset-0" sizes="33vw" />
          </ClipReveal>
        ))}
      </div>
      <Stagger as="ul" className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <StaggerItem as="li" key={i} className="flex gap-4 border-t border-royal/10 py-6">
            <Check className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div>
              <h3 className="font-sans font-semibold text-royal">{it.title}</h3>
              <p className="mt-1 text-[15px] text-ink/65">{it.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </>
  );
}
