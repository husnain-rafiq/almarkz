# Al Markaz Madinah — المركز مدینہ

Bilingual (English / Arabic) website for a Riyadh ceiling specialist.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · next-intl · Lucide icons.

## Run locally

```bash
npm install
npm run dev            # http://localhost:3000  → redirects to /ar (default language)
```

Builds:

```bash
npm run build && npm start   # Node / Vercel server build (with Next image optimisation)
npm run build:static         # Fully static site in /out — upload to any static host
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your domain. Used for canonical URLs, hreflang, sitemap, Open Graph, schema. |
| `NEXT_PUBLIC_WHATSAPP_INTERNATIONAL` | WhatsApp number in international format, digits only (e.g. `9665XXXXXXXX`). Optional; defaults to `966593387514` (from 0593387514). |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional form endpoint (Formspree, Getform, your API) that accepts a JSON POST. If empty, the form opens WhatsApp with the enquiry pre-written. |

## Pages (each in `/en` and `/ar`)

`/` · `/about` · `/services` · `/services/{ceilings, specialty-ceilings, ceiling-lighting, suspended-ceilings}` · `/projects` · `/contact`
plus `/sitemap.xml`, `/robots.txt`. Visiting `/` sends visitors to their remembered language, or Arabic (the default, set in `src/i18n/routing.ts`) on a first visit.

## Where things live

```
src/
  config/business.ts        ← ALL business details: name, phone, WhatsApp, location, email, hours, socials, map
  content/services.ts       ← the 4 ceiling services: copy (EN + AR), sub-services, applications, FAQs, process, images, SEO, layout variant
  content/ceiling-guide.ts  ← homepage ceiling style library + services-page material comparison table
  content/projects.ts       ← portfolio entries (currently SAMPLE entries — see below)
  content/testimonials.ts   ← empty; the homepage slider appears automatically when you add real ones
  content/images.ts         ← image registry with English + Arabic alt text
  messages/en.json, ar.json ← every interface string: navigation, buttons, forms, validation, footer, SEO titles
  app/[locale]/…            ← pages
  components/               ← layout (Navbar, LanguageSwitcher, Footer), home, services, projects, contact, ui, motion
  lib/whatsapp.ts           ← wa.me link builder (service-specific pre-filled messages)
  lib/seo.ts                ← metadata, hreflang, LocalBusiness + Breadcrumb schema
public/images/              ← optimised WebP photos
scripts/fetch-images.mjs    ← downloads any stock photos in scripts/images.map that are missing (`--all` to re-download everything)
```

## Replacing placeholder images with real project photos

1. Export photos as WebP or JPEG, about 1600–1920 px wide.
2. **Simplest:** overwrite a file in `public/images/` keeping the same name (e.g. `ceilings-hero.webp`), then update its alt text in `src/content/images.ts` and add or raise `v` for that image in `src/content/image-meta.json` so browsers load the new file.
3. **New image:** add the file, add a key with English + Arabic alt text to `alt` in `src/content/images.ts`, and add its `w`/`h`/`license`/`source` to `src/content/image-meta.json`.
4. **Real project:** add an entry to `src/content/projects.ts` with `sample: false`, its categories, services and image keys. Remove the sample entries when you have enough real ones. The "Inspiration" badges and notices disappear for real entries.
5. Before/after sliders (`beforeAfter` in `services.ts`) currently show an *illustrative* pair. Replace with a genuine before and after of the same room.

## Adding or editing a service

Copy one object in `src/content/services.ts`, give it a new `slug`, write both languages, choose images and a `heroVariant` (`immersive | split | framed | panel`) and `layout` (`sticky | grid | index | rows`). Add the slug to `serviceOrder`. The page, menu, footer, sitemap, form dropdown and schema update automatically.

## Notes

- Photography is free-to-use stock (Unsplash License or CC0 / public domain; licence and source per image in `src/content/image-meta.json`) that illustrates each service. It is not the company's own work, and the portfolio is labelled as demonstration content.
- No testimonials, ratings, certifications, years of experience, addresses or emails were invented. The UI hides those fields or marks them "to be confirmed".
- GSAP was not added. Framer Motion covers the scroll, parallax, reveal and layout animations with one library, which keeps the JavaScript lighter. All motion respects `prefers-reduced-motion`.
- The hero supports a background video (`video` prop in `HeroSection`), and `business.showreelUrl` enables a video modal. Both stay off until you supply licensed footage.
