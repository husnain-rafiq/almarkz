/**
 * CUSTOMER TESTIMONIALS
 * Intentionally empty: no testimonials have been supplied, and none are invented.
 * The homepage testimonial slider appears automatically once this list has entries.
 *
 * Example entry (only add REAL, approved client feedback):
 * { name: { en: 'Client name', ar: 'اسم العميل' }, role: { en: 'Villa owner, Riyadh', ar: 'مالك فيلا، الرياض' },
 *   quote: { en: '…', ar: '…' }, service: 'ceilings' },
 */
import type { L } from '@/config/business';

export type Testimonial = { name: L; role: L; quote: L; service?: string };

export const testimonials: Testimonial[] = [];
