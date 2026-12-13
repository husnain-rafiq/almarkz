/**
 * Image registry. Every photo on the site is referenced by key, so swapping a
 * stock photo for a real project photo means: drop the new file into
 * /public/images with the same key name (or add a new key here).
 *
 * All current photos are royalty-free stock from Unsplash (source links in
 * image-meta.json). They illustrate the services and are NOT photos of
 * Al Markaz Madinah's own work.
 */
import meta from './image-meta.json';
import type { L } from '@/config/business';

const alt = {
  'home-hero': { en: 'Luxury lounge with linear LED ceiling lighting and timber slat walls', ar: 'صالة فاخرة بإضاءة سقف خطية LED وجدران من الشرائح الخشبية' },
  'home-living': { en: 'Modern open-plan living room with timber feature wall', ar: 'غرفة معيشة مفتوحة بتصميم عصري وجدار خشبي مميز' },
  'home-villa-night': { en: 'Contemporary villa exterior lit at dusk', ar: 'واجهة فيلا عصرية مضاءة وقت الغروب' },
  'home-villa-pool': { en: 'White modern villa with pool and timber soffit', ar: 'فيلا بيضاء حديثة مع مسبح وسقف خشبي خارجي' },
  'home-living-wide': { en: 'Spacious living room with floor-to-ceiling glazing', ar: 'غرفة معيشة واسعة بواجهات زجاجية من الأرض حتى السقف' },
  'about-hero': { en: 'Elegant living space with staircase and large windows', ar: 'مساحة معيشة أنيقة مع درج ونوافذ واسعة' },
  'about-plans': { en: 'Professional reviewing architectural drawings', ar: 'مختص يراجع المخططات المعمارية' },
  'about-site': { en: 'Construction team working on a building site', ar: 'فريق عمل في موقع إنشاء' },
  'about-team': { en: 'Site team inspecting a large construction area', ar: 'فريق ميداني يتفقد موقع إنشاء كبير' },
  'commercial-office': { en: 'Open office with glazed walls and pendant lighting', ar: 'مكتب مفتوح بجدران زجاجية وإنارة معلّقة' },
  'commercial-lounge': { en: 'Commercial lounge interior with timber and glass partitions', ar: 'صالة تجارية بتشطيبات خشبية وفواصل زجاجية' },
  'residential-villa': { en: 'Modern residential villa with pool', ar: 'فيلا سكنية حديثة مع مسبح' },
  'contact-hero': { en: 'Bright living room with arched windows and timber ceiling beams', ar: 'غرفة معيشة مشرقة بنوافذ مقوّسة وعوارض سقف خشبية' },
  'ceilings-hero': { en: 'Bedroom with recessed ceiling lights and sculptural chandelier', ar: 'غرفة نوم بسقف مزوّد بإنارة غائرة وثريا عصرية' },
  'ceilings-chandelier-dining': { en: 'Dining room with globe chandelier under a clean white ceiling', ar: 'غرفة طعام بثريا كروية تحت سقف أبيض أنيق' },
  'ceilings-chandelier-bedroom': { en: 'Crystal chandelier over a calm bedroom', ar: 'ثريا كريستال فوق غرفة نوم هادئة' },
  'ceilings-slats': { en: 'Slatted suspended ceiling with track spotlights', ar: 'سقف معلّق بشرائح وإنارة سبوت على مسار' },
  'ceilings-exposed': { en: 'Open ceiling with suspended lighting in a creative office', ar: 'سقف مفتوح بإنارة معلّقة في مكتب إبداعي' },
  'ceilings-pendant': { en: 'Layered pendant light under a high ceiling', ar: 'إنارة معلّقة متعددة الطبقات تحت سقف مرتفع' },
  'ceilings-living': { en: 'Living room with modern ceiling fixture', ar: 'غرفة معيشة بوحدة إنارة سقفية حديثة' },
  'ceilings-kitchen': { en: 'Kitchen with crystal globe pendants', ar: 'مطبخ بإنارة معلّقة كروية من الكريستال' },
  'ceilings-hotel': { en: 'Hotel-style bedroom with dropped ceiling detail', ar: 'غرفة نوم بطابع فندقي مع تفصيلة سقف منخفض' },
  'ceil-lobby-cove': { en: 'Reception hall with layered gypsum ceiling and warm cove lighting', ar: 'صالة استقبال بسقف جبس متعدد المستويات وإضاءة مخفية دافئة' },
  'ceil-islamic-cove': { en: 'Layered gypsum ceiling with cove lighting and Islamic geometric panels', ar: 'سقف جبس متدرّج بإضاءة مخفية ولوحات هندسية إسلامية' },
  'ceil-linear-metal': { en: 'Linear metal strip ceiling with integrated light lines in a large hall', ar: 'سقف شرائح معدنية خطية بخطوط إضاءة مدمجة في صالة واسعة' },
  'ceil-recessed-warm': { en: 'Coffered grid ceiling with warm recessed lights', ar: 'سقف شبكي مجوّف بإنارة غائرة دافئة' },
  'ceil-wood-living': { en: 'Open living space under a timber plank ceiling with downlights', ar: 'مساحة معيشة مفتوحة تحت سقف من ألواح الخشب مع إنارة سبوت' },
  'ceil-dome-geometric': { en: 'Gold and white geometric dome ceiling', ar: 'قبة سقف هندسية بالأبيض والذهبي' },
  'ceil-dome-calligraphy': { en: 'Dome ceiling detail with calligraphy and faceted pattern', ar: 'تفصيلة قبة سقف بخط عربي ونقش متعدد الأوجه' },
  'ceil-mudejar-wood': { en: 'Carved timber ceiling with interlacing geometric stars', ar: 'سقف خشبي محفور بنجوم هندسية متشابكة' },
  'ceil-dome-chandelier': { en: 'Grand dome with central chandelier seen from below', ar: 'قبة كبرى بثريا مركزية من الأسفل' },
  'ceil-coffered-plaster': { en: 'Ornate coffered plaster ceiling with carved panels', ar: 'سقف جبسي مجوّف بزخارف ولوحات محفورة' },
  'ceil-coffered-lobby': { en: 'Grand lobby with deep coffered ceiling and columns', ar: 'بهو فخم بسقف مجوّف عميق وأعمدة' },
  'ceil-coffered-octagon': { en: 'Octagonal coffered ceiling with gilded rosettes', ar: 'سقف مجوّف بوحدات مثمّنة وورود مذهّبة' },
  'ceil-rosette': { en: 'Hand-crafted plaster ceiling rosette and mouldings', ar: 'وردة سقف جبسية مشغولة يدويًا مع كرانيش' },
  'ceil-calligraphy': { en: 'Sculpted white ceiling feature with Arabic calligraphy', ar: 'سقف أبيض منحوت بتصميم من الخط العربي' },
  'ceil-lobby-slats': { en: 'Double-height lounge with timber slat ceiling and glazing', ar: 'صالة بارتفاع مزدوج بسقف شرائح خشبية وواجهات زجاجية' },
  'ceil-skylight-spots': { en: 'Modern ceiling with skylights and recessed spotlights', ar: 'سقف حديث بفتحات إنارة طبيعية وسبوتات غائرة' },
  'ceil-led-pendant': { en: 'Living room with sculpted LED pendant under a clean ceiling', ar: 'غرفة معيشة بإنارة LED معلّقة منحوتة تحت سقف نظيف' },
  'ceil-crystal-chandelier': { en: 'Crystal chandelier hanging from a ceiling with classic cornice', ar: 'ثريا كريستال معلّقة من سقف بكرنيش كلاسيكي' },
  'ceil-auditorium': { en: 'Hall with coffered ceiling panels and perimeter cove lighting', ar: 'قاعة بسقف مجوّف وإضاءة مخفية على الأطراف' },
  'ceil-sculpted': { en: 'Sculpted oval ceiling feature with textured panels', ar: 'سقف بتصميم بيضاوي منحوت وألواح بارزة' },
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
  const m = (meta as Record<string, { w: number; h: number; unsplash: string }>)[key];
  return { key, src: `/images/${key}.webp`, width: m?.w ?? 1280, height: m?.h ?? 853, alt: alt[key], source: m?.unsplash ?? '' };
}
