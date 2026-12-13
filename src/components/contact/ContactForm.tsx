'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheck, CircleAlert, Loader2, Send } from 'lucide-react';
import { business } from '@/config/business';
import { whatsappHref, whatsappReady } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

type Fields = { name: string; phone: string; email: string; service: string; description: string; method: 'phone' | 'whatsapp' | 'email' };
type Errors = Partial<Record<keyof Fields, string>>;

/**
 * Quotation form with bilingual validation.
 * - If NEXT_PUBLIC_CONTACT_ENDPOINT is set, the enquiry is POSTed there as JSON.
 * - Otherwise it opens WhatsApp with the enquiry pre-written (works on static hosting, nothing is lost).
 */
export function ContactForm({ services, defaultService }: { services: { slug: string; title: string }[]; defaultService?: string }) {
  const t = useTranslations('form');
  const [f, setF] = useState<Fields>({ name: '', phone: '', email: '', service: defaultService ?? '', description: '', method: 'whatsapp' });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'okWa' | 'error'>('idle');

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => { setF((s) => ({ ...s, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined })); };

  const validate = (): Errors => {
    const e: Errors = {};
    if (f.name.trim().length < 2) e.name = t('v_name');
    const digits = f.phone.replace(/[^\d+]/g, '');
    if (!/^\+?\d{8,15}$/.test(digits)) e.phone = t('v_phone');
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = t('v_email');
    if (!f.service) e.service = t('v_service');
    if (f.description.trim().length < 10) e.description = t('v_description');
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { document.getElementById(`f-${Object.keys(e)[0]}`)?.focus(); return; }
    setState('sending');
    const serviceName = services.find((s) => s.slug === f.service)?.title ?? t('otherService');
    const methodLabel = { phone: t('methodPhone'), whatsapp: t('methodWhatsapp'), email: t('methodEmail') }[f.method];
    try {
      if (business.contactEndpoint) {
        const res = await fetch(business.contactEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...f, serviceName, preferred: methodLabel }) });
        if (!res.ok) throw new Error(String(res.status));
        setState('ok');
      } else {
        const lines = [`*${t('waIntro')}*`, `${t('name')}: ${f.name}`, `${t('phone')}: ${f.phone}`, f.email && `${t('email')}: ${f.email}`, `${t('service')}: ${serviceName}`, `${t('method')}: ${methodLabel}`, ' ', f.description].filter((x): x is string => typeof x === 'string' && x !== '');
        window.open(whatsappHref(lines.join('\n')), '_blank', 'noopener');
        setState(whatsappReady ? 'okWa' : 'ok');
      }
    } catch {
      setState('error');
    }
  };

  const err = (k: keyof Fields) => errors[k] && <p id={`e-${k}`} className="mt-1.5 text-sm text-red-800" role="alert">{errors[k]}</p>;
  const a = (k: keyof Fields) => ({ id: `f-${k}`, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  if (state === 'ok' || state === 'okWa') {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-royal p-10 text-cream" role="status">
        <CircleCheck className="h-12 w-12 text-gold" strokeWidth={1.3} />
        <h3 className="mt-5 font-display text-3xl">{t('successTitle')}</h3>
        <p className="mt-3 text-cream/75">{state === 'okWa' ? t('successWhatsapp') : t('success')}</p>
        <button type="button" onClick={() => { setState('idle'); setF((s) => ({ ...s, description: '' })); }} className="btn btn-gold mt-8">{t('again')}</button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="f-name" className="mb-2 block text-sm font-semibold text-royal">{t('name')} <span className="text-gold-dark" aria-hidden>*</span></label>
        <input {...a('name')} className="field" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} required />
        {err('name')}
      </div>
      <div>
        <label htmlFor="f-phone" className="mb-2 block text-sm font-semibold text-royal">{t('phone')} <span className="text-gold-dark" aria-hidden>*</span></label>
        <input {...a('phone')} className="field" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="05xxxxxxxx" value={f.phone} onChange={(e) => set('phone', e.target.value)} required />
        {err('phone')}
      </div>
      <div>
        <label htmlFor="f-email" className="mb-2 block text-sm font-semibold text-royal">{t('email')}</label>
        <input {...a('email')} className="field" type="email" autoComplete="email" dir="ltr" value={f.email} onChange={(e) => set('email', e.target.value)} />
        {err('email')}
      </div>
      <div>
        <label htmlFor="f-service" className="mb-2 block text-sm font-semibold text-royal">{t('service')} <span className="text-gold-dark" aria-hidden>*</span></label>
        <select {...a('service')} className="field appearance-none bg-[length:16px] bg-[position:right_1rem_center] bg-no-repeat rtl:bg-[position:left_1rem_center]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2335113F' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }} value={f.service} onChange={(e) => set('service', e.target.value)} required>
          <option value="">{t('servicePlaceholder')}</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          <option value="other">{t('otherService')}</option>
        </select>
        {err('service')}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-description" className="mb-2 block text-sm font-semibold text-royal">{t('description')} <span className="text-gold-dark" aria-hidden>*</span></label>
        <textarea {...a('description')} className="field min-h-[150px] py-3" placeholder={t('descriptionPlaceholder')} value={f.description} onChange={(e) => set('description', e.target.value)} required />
        {err('description')}
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="mb-3 text-sm font-semibold text-royal">{t('method')}</legend>
        <div className="flex flex-wrap gap-2">
          {(['whatsapp', 'phone', 'email'] as const).map((m) => (
            <label key={m} className={cn('flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition', f.method === m ? 'border-royal bg-royal text-cream' : 'border-royal/15 hover:border-royal/40')}>
              <input type="radio" name="method" value={m} checked={f.method === m} onChange={() => set('method', m)} className="sr-only" />
              {t(m === 'whatsapp' ? 'methodWhatsapp' : m === 'phone' ? 'methodPhone' : 'methodEmail')}
            </label>
          ))}
        </div>
      </fieldset>
      <AnimatePresence>
        {state === 'error' && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="sm:col-span-2" role="alert">
            <div className="flex gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-900"><CircleAlert className="h-5 w-5 shrink-0" /><div><strong>{t('errorTitle')}</strong> {t('error')}</div></div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-sm text-ink/50">{t('privacy')}</p>
        <button type="submit" className="btn btn-royal" disabled={state === 'sending'}>
          {state === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> {t('sending')}</> : <>{t('submit')} <Send className="arrow h-4 w-4" /></>}
        </button>
      </div>
    </form>
  );
}
