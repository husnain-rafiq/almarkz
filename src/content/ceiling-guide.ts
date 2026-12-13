/**
 * CEILING GUIDE — the style library (homepage) and the material comparison
 * (services page). Plain, honest guidance; no prices or invented claims.
 */
import type { L } from '@/config/business';
import type { ImageKey } from './images';

export type CeilingStyle = { id: string; name: L; text: L; bestFor: L; image: ImageKey; service: string };

export const ceilingStyles: CeilingStyle[] = [
  {
    id: 'layered-cove', service: 'ceilings', image: 'ceil-lobby-cove',
    name: { en: 'Layered cove ceiling', ar: 'سقف متدرّج بإضاءة مخفية' },
    text: { en: 'Stepped gypsum levels with continuous hidden light along each edge.', ar: 'مستويات جبس متدرّجة بإضاءة مخفية متصلة على كل حافة.' },
    bestFor: { en: 'Living rooms, receptions, lobbies', ar: 'غرف المعيشة والاستقبال والردهات' },
  },
  {
    id: 'geometric', service: 'specialty-ceilings', image: 'ceil-islamic-cove',
    name: { en: 'Geometric & Islamic', ar: 'هندسي وإسلامي' },
    text: { en: 'Interlacing stars, faceted panels and medallions with regional character.', ar: 'نجوم متشابكة ولوحات متعددة الأوجه وميداليات بطابع محلي.' },
    bestFor: { en: 'Majlis, foyers, dining', ar: 'المجالس والمداخل وغرف الطعام' },
  },
  {
    id: 'coffered', service: 'ceilings', image: 'ceil-coffered-plaster',
    name: { en: 'Coffered & cornice', ar: 'مجوّف بكرانيش' },
    text: { en: 'Recessed panels framed by mouldings for a formal, classic look.', ar: 'ألواح غائرة تحيط بها كرانيش لمظهر رسمي كلاسيكي.' },
    bestFor: { en: 'Formal halls, libraries, offices', ar: 'القاعات الرسمية والمكتبات والمكاتب' },
  },
  {
    id: 'timber', service: 'specialty-ceilings', image: 'ceil-wood-living',
    name: { en: 'Timber plank & slat', ar: 'ألواح وشرائح خشبية' },
    text: { en: 'Warm wood overhead that softens sound and large open spaces.', ar: 'خشب دافئ في الأعلى يلطّف الصوت والمساحات المفتوحة الكبيرة.' },
    bestFor: { en: 'Villas, lounges, restaurants', ar: 'الفلل والصالات والمطاعم' },
  },
  {
    id: 'recessed-grid', service: 'ceiling-lighting', image: 'ceil-recessed-warm',
    name: { en: 'Lit coffer grid', ar: 'شبكة مجوّفة مضاءة' },
    text: { en: 'A rhythm of recessed cells, each with its own pool of warm light.', ar: 'إيقاع من الخلايا الغائرة، لكل منها بقعة ضوء دافئة.' },
    bestFor: { en: 'Cafés, corridors, showrooms', ar: 'المقاهي والممرات وصالات العرض' },
  },
  {
    id: 'dome', service: 'specialty-ceilings', image: 'ceil-dome-geometric',
    name: { en: 'Domes & medallions', ar: 'القباب والميداليات' },
    text: { en: 'A raised centrepiece that crowns a room and frames a chandelier.', ar: 'عنصر مركزي مرتفع يتوّج الغرفة ويحتضن الثريا.' },
    bestFor: { en: 'Majlis, stairwells, entrances', ar: 'المجالس وبيوت الدرج والمداخل' },
  },
  {
    id: 'sculpted', service: 'specialty-ceilings', image: 'ceil-sculpted',
    name: { en: 'Sculpted & curved', ar: 'منحوت ومنحني' },
    text: { en: 'Flowing forms and textured relief that catch light from the side.', ar: 'أشكال انسيابية وملمس بارز يلتقط الضوء الجانبي.' },
    bestFor: { en: 'Hotels, showrooms, statement rooms', ar: 'الفنادق وصالات العرض والغرف المميزة' },
  },
  {
    id: 'baffle', service: 'suspended-ceilings', image: 'ceil-baffles',
    name: { en: 'Baffle & acoustic', ar: 'بافل وصوتي' },
    text: { en: 'Suspended blades and panels that add rhythm and absorb noise.', ar: 'شفرات وألواح معلّقة تضيف إيقاعًا وتمتص الضوضاء.' },
    bestFor: { en: 'Offices, halls, open-plan spaces', ar: 'المكاتب والقاعات والمساحات المفتوحة' },
  },
];

/** Rating 1–3 (shown as dots). Guidance only — real performance depends on the product chosen. */
export type MaterialRow = { name: L; look: L; moisture: 1 | 2 | 3; acoustics: 1 | 2 | 3; access: 1 | 2 | 3; bestFor: L; service: string };

export const ceilingMaterials: MaterialRow[] = [
  {
    service: 'ceilings',
    name: { en: 'Gypsum board', ar: 'الجبس بورد' },
    look: { en: 'Seamless, any shape', ar: 'متصل، بأي شكل' },
    moisture: 1, acoustics: 2, access: 1,
    bestFor: { en: 'Homes, majlis, receptions', ar: 'المنازل والمجالس والاستقبال' },
  },
  {
    service: 'ceilings',
    name: { en: 'Moisture-resistant board', ar: 'جبس مقاوم للرطوبة' },
    look: { en: 'Seamless, painted', ar: 'متصل ومدهون' },
    moisture: 2, acoustics: 2, access: 1,
    bestFor: { en: 'Bathrooms, kitchens', ar: 'الحمّامات والمطابخ' },
  },
  {
    service: 'suspended-ceilings',
    name: { en: 'Mineral / acoustic tiles', ar: 'بلاطات معدنية / صوتية' },
    look: { en: 'Modular grid', ar: 'شبكة معيارية' },
    moisture: 1, acoustics: 3, access: 3,
    bestFor: { en: 'Offices, schools, clinics', ar: 'المكاتب والمدارس والعيادات' },
  },
  {
    service: 'suspended-ceilings',
    name: { en: 'Metal clip-in & linear', ar: 'معدني وشرائح خطية' },
    look: { en: 'Crisp, technical', ar: 'حاد وتقني' },
    moisture: 3, acoustics: 2, access: 3,
    bestFor: { en: 'Lobbies, malls, corridors', ar: 'الردهات والمراكز التجارية والممرات' },
  },
  {
    service: 'suspended-ceilings',
    name: { en: 'PVC panels', ar: 'ألواح PVC' },
    look: { en: 'Clean, washable', ar: 'نظيف وقابل للغسل' },
    moisture: 3, acoustics: 1, access: 2,
    bestFor: { en: 'Wet areas, service rooms', ar: 'الأماكن الرطبة وغرف الخدمات' },
  },
  {
    service: 'specialty-ceilings',
    name: { en: 'Timber slats & planks', ar: 'شرائح وألواح خشبية' },
    look: { en: 'Warm, natural', ar: 'دافئ وطبيعي' },
    moisture: 1, acoustics: 3, access: 2,
    bestFor: { en: 'Villas, lounges, restaurants', ar: 'الفلل والصالات والمطاعم' },
  },
  {
    service: 'specialty-ceilings',
    name: { en: 'Stretch membrane', ar: 'غشاء مشدود' },
    look: { en: 'Seamless, gloss to matte, backlit', ar: 'متصل، لامع أو مطفي، مضاء' },
    moisture: 3, acoustics: 1, access: 2,
    bestFor: { en: 'Renovations, feature areas', ar: 'التجديد والمناطق المميزة' },
  },
];
