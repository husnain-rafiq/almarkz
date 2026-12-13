/**
 * ─────────────────────────────────────────────────────────────
 *  AL MARKAZ MADINAH — CENTRAL BUSINESS CONFIGURATION
 *  Edit this one file to update contact details site-wide.
 * ─────────────────────────────────────────────────────────────
 *  Values marked `null` are placeholders: the UI hides them until
 *  you fill them in, so nothing invented is ever shown to visitors.
 */

export const business = {
  name: {
    en: 'Al Markaz Madinah',
    // Official Arabic name exactly as supplied by the client.
    ar: 'المركز مدینہ',
  },

  /** Phone number exactly as supplied — shown to visitors and used for tel: links. */
  phoneDisplay: '0593387514',
  /** Digits used for the tel: link. Kept identical to the supplied number. */
  phoneDial: '0593387514',

  /** WhatsApp number as displayed (same as the phone line). */
  whatsappDisplay: '0593387514',
  /**
   * WhatsApp number in INTERNATIONAL format for wa.me links: digits only, country
   * code first, no "+" and no leading zero. 0593387514 → 966593387514.
   * NEXT_PUBLIC_WHATSAPP_INTERNATIONAL overrides it if set.
   */
  whatsappInternational: process.env.NEXT_PUBLIC_WHATSAPP_INTERNATIONAL || '966593387514',

  location: {
    city: { en: 'Riyadh', ar: 'الرياض' },
    country: { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
    countryCode: 'SA',
    /** TODO(client): exact street address — leave null until supplied. */
    streetAddress: null as string | null,
    /** Google Maps search used for the embedded map. Replace with the exact business location. */
    mapQuery: 'Riyadh, Saudi Arabia',
    /** Optional: paste a Google Maps "Embed a map" src URL here to override the query above. */
    mapEmbedUrl: null as string | null,
  },

  /** TODO(client): business email — leave null until supplied. */
  email: null as string | null,

  /** TODO(client): working hours, e.g. { en: 'Sat–Thu, 8am–8pm', ar: 'السبت–الخميس، ٨ص–٨م' } */
  hours: null as { en: string; ar: string } | null,

  /** Social profiles — any left null are shown as "coming soon" placeholders in the footer. */
  social: {
    instagram: null as string | null,
    x: null as string | null,
    tiktok: null as string | null,
    snapchat: null as string | null,
    linkedin: null as string | null,
  },

  /** Optional: a showreel / company video URL (MP4). The "Watch" button stays hidden while null. */
  showreelUrl: null as string | null,

  /** Public site URL — used for canonical URLs, hreflang, sitemap, Open Graph. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.example.com').replace(/\/$/, ''),

  /** Optional form endpoint (JSON POST). Empty = the form hands the enquiry to WhatsApp. */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? '',
} as const;

export type Locale = 'en' | 'ar';
export type L = { en: string; ar: string };
