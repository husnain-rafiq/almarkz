import { Plus } from 'lucide-react';
import { JsonLd } from './JsonLd';

/** Native <details> accordion: accessible, works without JavaScript, animates via CSS. Emits FAQPage schema. */
export function FAQAccordion({ items, dark, schema = true }: { items: { q: string; a: string }[]; dark?: boolean; schema?: boolean }) {
  return (
    <div className={dark ? 'divide-y divide-cream/15 border-y border-cream/15' : 'divide-y divide-royal/10 border-y border-royal/10'}>
      {items.map((f, i) => (
        <details key={i} className="group" name="faq">
          <summary className="flex min-h-[64px] items-center justify-between gap-6 py-5">
            <span className="text-lg font-semibold sm:text-xl">{f.q}</span>
            <span className={`faq-icon grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-transform duration-500 ${dark ? 'border-cream/25 text-gold' : 'border-royal/15 text-royal'}`}>
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <div className="faq-body">
            <div className="overflow-hidden">
              <p className={`max-w-3xl pb-6 pe-14 leading-relaxed ${dark ? 'text-cream/75' : 'text-ink/70'}`}>{f.a}</p>
            </div>
          </div>
        </details>
      ))}
      {schema && (
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      )}
    </div>
  );
}
