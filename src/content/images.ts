/**
 * Image registry. Every photo on the site is referenced by key, so swapping a
 * stock photo for a real project photo means: drop the new file into
 * /public/images with the same key name (or add a new key here).
 *
 * All current photos are free for commercial use: Unsplash License or CC0 /
 * public domain (licence and source link per image in image-meta.json). They illustrate the services and are NOT photos of
 * Al Markaz Madinah's own work.
 */
import meta from './image-meta.json';
import type { L } from '@/config/business';

const alt = {
  'home-hero': { en: 'Luxury lounge with linear LED ceiling lighting and timber slat walls', ar: 'صالة فاخرة بإضاءة سقف خطية LED وجدران من الشرائح الخشبية' },
  'home-living': { en: 'Modern home interior with recessed LED strip lights in a white ceiling', ar: 'منزل عصري بشرائط إضاءة LED غائرة في سقف أبيض' },
  'about-plans': { en: 'Professional drawing on architectural plans', ar: 'مختص يرسم على المخططات المعمارية' },
  'home-villa-night': { en: 'Contemporary villa exterior lit at dusk', ar: 'واجهة فيلا عصرية مضاءة وقت الغروب' },
  'home-villa-pool': { en: 'White modern villa with pool and timber soffit', ar: 'فيلا بيضاء حديثة مع مسبح وسقف خشبي خارجي' },
  'home-living-wide': { en: 'Spacious living room with floor-to-ceiling glazing', ar: 'غرفة معيشة واسعة بواجهات زجاجية من الأرض حتى السقف' },
  'about-hero': { en: 'Elegant living space with staircase and large windows', ar: 'مساحة معيشة أنيقة مع درج ونوافذ واسعة' },
  'about-site': { en: 'Construction team working on a building site', ar: 'فريق عمل في موقع إنشاء' },
  'about-team': { en: 'Site team inspecting a large construction area', ar: 'فريق ميداني يتفقد موقع إنشاء كبير' },
  'commercial-office': { en: 'Open office with glazed walls and pendant lighting', ar: 'مكتب مفتوح بجدران زجاجية وإنارة معلّقة' },
  'commercial-lounge': { en: 'Commercial lounge interior with timber and glass partitions', ar: 'صالة تجارية بتشطيبات خشبية وفواصل زجاجية' },
  'residential-villa': { en: 'Modern residential villa with pool', ar: 'فيلا سكنية حديثة مع مسبح' },
  'contact-hero': { en: 'Bright living room with arched windows and timber ceiling beams', ar: 'غرفة معيشة مشرقة بنوافذ مقوّسة وعوارض سقف خشبية' },
  'ceilings-hero': { en: 'Bedroom with recessed ceiling lights and sculptural chandelier', ar: 'غرفة نوم بسقف مزوّد بإنارة غائرة وثريا عصرية' },
  'ceilings-chandelier-dining': { en: 'Dining room with globe chandelier under a clean white ceiling', ar: 'غرفة طعام بثريا كروية تحت سقف أبيض أنيق' },
  'ceilings-chandelier-bedroom': { en: 'Crystal chandelier under a moulded white plaster ceiling', ar: 'ثريا كريستال تحت سقف جبسي أبيض بزخارف بارزة' },
  'ceilings-slats': { en: 'Slatted suspended ceiling with track spotlights', ar: 'سقف معلّق بشرائح وإنارة سبوت على مسار' },
  'ceilings-exposed': { en: 'Open ceiling with suspended lighting in a creative office', ar: 'سقف مفتوح بإنارة معلّقة في مكتب إبداعي' },
  'ceilings-pendant': { en: 'Layered pendant light under a high ceiling', ar: 'إنارة معلّقة متعددة الطبقات تحت سقف مرتفع' },
  'ceilings-living': { en: 'Living room with modern ceiling fixture', ar: 'غرفة معيشة بوحدة إنارة سقفية حديثة' },
  'ceilings-kitchen': { en: 'Kitchen with crystal globe pendants', ar: 'مطبخ بإنارة معلّقة كروية من الكريستال' },
  'ceilings-hotel': { en: 'Hotel-style bedroom with dropped ceiling detail', ar: 'غرفة نوم بطابع فندقي مع تفصيلة سقف منخفض' },
  'ceil-lobby-cove': { en: 'Reception hall with layered gypsum ceiling and warm cove lighting', ar: 'صالة استقبال بسقف جبس متعدد المستويات وإضاءة مخفية دافئة' },
  'ceil-islamic-cove': { en: 'Gold dome ceiling with Islamic geometric ornament and patterned arches', ar: 'سقف قبة ذهبي بزخارف هندسية إسلامية وأقواس منقوشة' },
  'ceil-linear-metal': { en: 'Linear slatted ceiling with teardrop pendant lights in a glazed hall', ar: 'سقف شرائح خطي بإنارة معلّقة على شكل قطرات في صالة زجاجية' },
  'ceil-recessed-warm': { en: 'Coffered grid ceiling with warm recessed lights', ar: 'سقف شبكي مجوّف بإنارة غائرة دافئة' },
  'ceil-wood-living': { en: 'Open living space under a timber plank ceiling with downlights', ar: 'مساحة معيشة مفتوحة تحت سقف من ألواح الخشب مع إنارة سبوت' },
  'ceil-dome-geometric': { en: 'Painted dome ceiling with a geometric star centre and arabesque corners', ar: 'سقف قبة مزخرف بنجمة هندسية في المركز وزخارف عربية في الزوايا' },
  'ceil-dome-calligraphy': { en: 'Circular dome ceiling with moulded panels and gilded relief', ar: 'سقف قبة دائري بألواح جبسية بارزة وزخارف مذهّبة' },
  'ceil-mudejar-wood': { en: 'Carved timber ceiling with interlacing geometric stars', ar: 'سقف خشبي محفور بنجوم هندسية متشابكة' },
  'ceil-dome-chandelier': { en: 'Grand dome with central chandelier seen from below', ar: 'قبة كبرى بثريا مركزية من الأسفل' },
  'ceil-coffered-plaster': { en: 'Ornate coffered plaster ceiling with carved panels', ar: 'سقف جبسي مجوّف بزخارف ولوحات محفورة' },
  'ceil-coffered-lobby': { en: 'Grand lobby with deep coffered ceiling and columns', ar: 'بهو فخم بسقف مجوّف عميق وأعمدة' },
  'ceil-coffered-octagon': { en: 'Octagonal coffered ceiling with gilded rosettes', ar: 'سقف مجوّف بوحدات مثمّنة وورود مذهّبة' },
  'ceil-rosette': { en: 'Hand-crafted plaster ceiling rosette and mouldings', ar: 'وردة سقف جبسية مشغولة يدويًا مع كرانيش' },
  'ceil-calligraphy': { en: 'Carved arches and walls with intricate Islamic ornament', ar: 'أقواس وجدران محفورة بزخارف إسلامية دقيقة' },
  'ceil-lobby-slats': { en: 'Double-height lounge with timber slat ceiling and glazing', ar: 'صالة بارتفاع مزدوج بسقف شرائح خشبية وواجهات زجاجية' },
  'ceil-skylight-spots': { en: 'Modern ceiling with skylights and recessed spotlights', ar: 'سقف حديث بفتحات إنارة طبيعية وسبوتات غائرة' },
  'ceil-led-pendant': { en: 'Living room with sculpted LED pendant under a clean ceiling', ar: 'غرفة معيشة بإنارة LED معلّقة منحوتة تحت سقف نظيف' },
  'ceil-crystal-chandelier': { en: 'Crystal chandelier hanging from a ceiling with classic cornice', ar: 'ثريا كريستال معلّقة من سقف بكرنيش كلاسيكي' },
  'ceil-auditorium': { en: 'Event hall ceiling with gold patterned panels, cove lighting and a flower chandelier', ar: 'سقف قاعة مناسبات بألواح ذهبية منقوشة وإضاءة مخفية وثريا على شكل زهرة' },
  'ceil-sculpted': { en: 'Sculpted wave ceiling of flowing illuminated ribs', ar: 'سقف منحوت متموّج بأضلاع انسيابية مضاءة' },
  'ceil-baffles': { en: 'Rhythmic baffle ceiling of suspended panels', ar: 'سقف بافل من ألواح معلّقة بإيقاع منتظم' },
  'ceil-atrium-grid': { en: 'Atrium with grid ceiling and layered balconies', ar: 'فناء داخلي بسقف شبكي وشرفات متدرّجة' },
  'ceil-acoustic-corridor': { en: 'Corridor with floating acoustic ceiling panels', ar: 'ممر بألواح سقف صوتية معلّقة' },
  'ceil-install-lift': { en: 'Installer working on ceiling services from a lift', ar: 'فني يعمل على تمديدات السقف من رافعة' },
  'ceil-install-ladder': { en: 'Technician preparing a ceiling from a ladder', ar: 'فني يجهّز السقف من سلّم' },
  'ceil-curved': { en: 'Flowing curved white ceiling with organic openings', ar: 'سقف أبيض منحني بانسيابية وفتحات عضوية' },
  'ceil-luxury-living': { en: 'Luxury double-height living room with feature chandelier', ar: 'غرفة معيشة فاخرة بارتفاع مزدوج وثريا مميزة' },
  'ceil-wood-curved': { en: 'Curved timber ceiling meeting white walls', ar: 'سقف خشبي منحني يلتقي بجدران بيضاء' },
  'ceil-wood-beams': { en: 'Living room with vaulted ceiling and timber beams', ar: 'غرفة معيشة بسقف مائل وعوارض خشبية' },
  'ceil-ribs': { en: 'White ceiling with sweeping curved ribs', ar: 'سقف أبيض بأضلاع منحنية انسيابية' },
  'ceil-pendants-glass': { en: 'Cluster of glass globe pendants from a white ceiling', ar: 'مجموعة إنارة كروية زجاجية معلّقة من سقف أبيض' },
  'ceil-white-beams': { en: 'Clean white ceiling with crossing beams and downlights', ar: 'سقف أبيض نظيف بعوارض متقاطعة وإنارة غائرة' },
  'project-06': { en: 'Contemporary home exterior lit at night', ar: 'واجهة منزل معاصر مضاءة ليلًا' },
} satisfies Record<string, L>;

export type ImageKey = keyof typeof alt;

export type ImageInfo = { key: ImageKey; src: string; width: number; height: number; alt: L; source: string };

export function img(key: ImageKey): ImageInfo {
  const m = (meta as Record<string, { w: number; h: number; source: string; v?: number }>)[key];
  // Bump `v` in image-meta.json when a file is replaced under the same name, so caches fetch the new one.
  return { key, src: `/images/${key}.webp${m?.v ? `?v=${m.v}` : ''}`, width: m?.w ?? 1280, height: m?.h ?? 853, alt: alt[key], source: m?.source ?? '' };
}
