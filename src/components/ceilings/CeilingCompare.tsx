import { Link } from '@/i18n/navigation';
import { Reveal } from '@/components/motion/Reveal';
import { ceilingMaterials } from '@/content/ceiling-guide';
import { t } from '@/lib/utils';

type Labels = { material: string; look: string; moisture: string; acoustics: string; access: string; bestFor: string; note: string; scale: string };

function Dots({ n, label }: { n: 1 | 2 | 3; label: string }) {
  return (
    <span className="inline-flex gap-1" role="img" aria-label={`${label}: ${n}/3`}>
      {[1, 2, 3].map((i) => <span key={i} className={`h-2.5 w-2.5 rounded-full ${i <= n ? 'bg-gold' : 'bg-royal/15'}`} />)}
    </span>
  );
}

/** Side-by-side guide to ceiling materials. Ratings are relative guidance, not lab data. */
export function CeilingCompare({ locale, labels }: { locale: string; labels: Labels }) {
  return (
    <Reveal>
      <div className="overflow-x-auto rounded-3xl border border-royal/10 bg-cream">
        <table className="w-full min-w-[760px] text-start text-[15px]">
          <thead>
            <tr className="bg-royal text-cream">
              {[labels.material, labels.look, labels.moisture, labels.acoustics, labels.access, labels.bestFor].map((h) => (
                <th key={h} scope="col" className="px-5 py-4 text-start font-sans text-sm font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ceilingMaterials.map((m, i) => (
              <tr key={i} className="border-t border-royal/10 transition-colors hover:bg-beige/40">
                <th scope="row" className="px-5 py-4 text-start font-semibold text-royal">
                  <Link href={`/services/${m.service}`} className="link-underline">{t(m.name, locale)}</Link>
                </th>
                <td className="px-5 py-4 text-ink/70">{t(m.look, locale)}</td>
                <td className="px-5 py-4"><Dots n={m.moisture} label={labels.moisture} /></td>
                <td className="px-5 py-4"><Dots n={m.acoustics} label={labels.acoustics} /></td>
                <td className="px-5 py-4"><Dots n={m.access} label={labels.access} /></td>
                <td className="px-5 py-4 text-ink/70">{t(m.bestFor, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-ink/50">{labels.scale} {labels.note}</p>
    </Reveal>
  );
}
