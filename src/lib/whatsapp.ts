import { business } from '@/config/business';

/** True once a valid international WhatsApp number has been configured. */
export const whatsappReady = /^[1-9]\d{7,14}$/.test(business.whatsappInternational);

/**
 * Builds a WhatsApp link with an optional pre-filled message.
 * Falls back to the phone (tel:) link until the international number is configured,
 * so visitors are never sent to a wrong or invalid WhatsApp number.
 */
export function whatsappHref(message?: string) {
  if (!whatsappReady) return telHref();
  const q = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${business.whatsappInternational}${q}`;
}

export const telHref = () => `tel:${business.phoneDial}`;
