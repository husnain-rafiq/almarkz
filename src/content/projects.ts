/**
 * PROJECT PORTFOLIO
 *
 * ⚠ Every entry below is DEMONSTRATION content (`sample: true`) built from
 * royalty-free stock photography to show the gallery layout. None of these are
 * Al Markaz Madinah projects, and the site labels them as samples.
 *
 * To add a real project:
 *   1. Put the photos in /public/images (e.g. project-villa-malqa-1.webp …)
 *   2. Register each key in content/images.ts (alt text in English + Arabic)
 *   3. Add an entry here with `sample: false`
 *   4. Delete the sample entries once you have enough real ones.
 */
import type { L } from '@/config/business';
import type { ImageKey } from './images';

export type ProjectCategory = 'gypsum' | 'specialty' | 'lighting' | 'suspended' | 'residential' | 'commercial';

export type Project = {
  id: string;
  sample: boolean;
  title: L;
  location: L;
  summary: L;
  scope: L[];
  categories: ProjectCategory[];
  services: string[]; // service slugs
  cover: ImageKey;
  images: ImageKey[];
  featured?: boolean;
};

export const projectCategories: { id: ProjectCategory; label: L }[] = [
  { id: 'gypsum', label: { en: 'Gypsum & Decorative', ar: 'جبس وديكور' } },
  { id: 'specialty', label: { en: 'Wood, Stretch & Feature', ar: 'خشبية ومشدودة ومميزة' } },
  { id: 'lighting', label: { en: 'Ceiling Lighting', ar: 'إضاءة الأسقف' } },
  { id: 'suspended', label: { en: 'Suspended & Acoustic', ar: 'معلّقة وصوتية' } },
  { id: 'residential', label: { en: 'Residential', ar: 'سكني' } },
  { id: 'commercial', label: { en: 'Commercial', ar: 'تجاري' } },
];

const R: L = { en: 'Riyadh (sample)', ar: 'الرياض (نموذج)' };

export const projects: Project[] = [
  {
    id: 'reception-hall-cove', sample: true, featured: true,
    title: { en: 'Reception hall with layered cove ceiling', ar: 'صالة استقبال بسقف متدرّج وإضاءة مخفية' },
    location: R,
    summary: { en: 'Illustrates a stepped gypsum ceiling with long warm cove lines and a central chandelier zone.', ar: 'نموذج لسقف جبس متدرّج بخطوط إضاءة مخفية دافئة طويلة ومنطقة ثريا مركزية.' },
    scope: [{ en: 'Multi-level gypsum', ar: 'جبس متعدد المستويات' }, { en: 'Cove lighting', ar: 'إضاءة مخفية' }, { en: 'Chandelier point', ar: 'نقطة ثريا' }],
    categories: ['gypsum', 'lighting', 'commercial'], services: ['ceilings', 'ceiling-lighting'],
    cover: 'ceil-lobby-cove', images: ['ceil-lobby-cove', 'ceil-luxury-living', 'ceil-crystal-chandelier'],
  },
  {
    id: 'majlis-geometric-ceiling', sample: true, featured: true,
    title: { en: 'Majlis with geometric ceiling', ar: 'مجلس بسقف هندسي' },
    location: R,
    summary: { en: 'Shows layered gypsum framing geometric panels, lit from a perimeter cove to reveal depth.', ar: 'نموذج لجبس متدرّج يحيط بلوحات هندسية تضيئها قناة مخفية لإظهار العمق.' },
    scope: [{ en: 'Geometric panels', ar: 'لوحات هندسية' }, { en: 'Gypsum framing', ar: 'إطارات جبسية' }, { en: 'Dimmable cove', ar: 'إضاءة مخفية قابلة للتعتيم' }],
    categories: ['gypsum', 'specialty', 'residential'], services: ['ceilings', 'specialty-ceilings'],
    cover: 'ceil-islamic-cove', images: ['ceil-islamic-cove', 'ceil-dome-geometric', 'ceil-dome-calligraphy'],
  },
  {
    id: 'timber-ceiling-villa', sample: true, featured: true,
    title: { en: 'Villa lounge with timber ceiling', ar: 'صالة فيلا بسقف خشبي' },
    location: R,
    summary: { en: 'Demonstrates a warm timber plank ceiling with flush downlights over an open-plan lounge.', ar: 'نموذج لسقف من ألواح خشبية دافئة مع سبوتات مستوية فوق صالة مفتوحة.' },
    scope: [{ en: 'Wood plank ceiling', ar: 'سقف ألواح خشبية' }, { en: 'Recessed downlights', ar: 'سبوتات غائرة' }],
    categories: ['specialty', 'lighting', 'residential'], services: ['specialty-ceilings', 'ceiling-lighting'],
    cover: 'ceil-wood-living', images: ['ceil-wood-living', 'ceil-wood-curved', 'ceil-lobby-slats'],
  },
  {
    id: 'office-acoustic-ceiling', sample: true, featured: true,
    title: { en: 'Office with acoustic ceiling', ar: 'مكتب بسقف صوتي' },
    location: R,
    summary: { en: 'Illustrates floating acoustic panels and a coordinated grid that keeps a busy office quiet.', ar: 'نموذج لألواح صوتية عائمة وشبكة منسّقة تحافظ على هدوء مكتب مزدحم.' },
    scope: [{ en: 'Acoustic panels', ar: 'ألواح صوتية' }, { en: 'Suspended grid', ar: 'شبكة معلّقة' }, { en: 'LED panels', ar: 'ألواح LED' }],
    categories: ['suspended', 'commercial'], services: ['suspended-ceilings', 'ceiling-lighting'],
    cover: 'ceil-acoustic-corridor', images: ['ceil-acoustic-corridor', 'ceilings-slats', 'commercial-office'],
  },
  {
    id: 'bedroom-chandelier-ceiling', sample: true,
    title: { en: 'Bedroom ceiling with chandelier', ar: 'سقف غرفة نوم مع ثريا' },
    location: R,
    summary: { en: 'Demonstrates recessed lighting and a reinforced chandelier point in a master bedroom.', ar: 'نموذج لإنارة غائرة ونقطة تثبيت مدعّمة لثريا في غرفة نوم رئيسية.' },
    scope: [{ en: 'Gypsum ceiling', ar: 'سقف جبس' }, { en: 'Recessed spots', ar: 'سبوتات غائرة' }, { en: 'Chandelier fixing', ar: 'تثبيت ثريا' }],
    categories: ['gypsum', 'lighting', 'residential'], services: ['ceilings', 'ceiling-lighting'],
    cover: 'ceilings-hero', images: ['ceilings-hero', 'ceilings-chandelier-bedroom', 'ceilings-hotel'],
  },
  {
    id: 'classic-coffered-hall', sample: true,
    title: { en: 'Classic coffered hall', ar: 'قاعة بسقف مجوّف كلاسيكي' },
    location: R,
    summary: { en: 'Represents deep plaster coffers, carved panels and a cast ceiling rose in a formal hall.', ar: 'نموذج لتجاويف جبسية عميقة ولوحات محفورة ووردة سقف مصبوبة في قاعة رسمية.' },
    scope: [{ en: 'Coffered ceiling', ar: 'سقف مجوّف' }, { en: 'Cornices & roses', ar: 'كرانيش ووردات' }],
    categories: ['gypsum', 'residential'], services: ['ceilings'],
    cover: 'ceil-coffered-plaster', images: ['ceil-coffered-plaster', 'ceil-rosette', 'ceil-coffered-octagon'],
  },
  {
    id: 'retail-linear-ceiling', sample: true,
    title: { en: 'Linear metal ceiling for retail', ar: 'سقف معدني خطي لمساحة تجارية' },
    location: R,
    summary: { en: 'Illustrates long aluminium strips with integrated light lines across a large public hall.', ar: 'نموذج لشرائح ألمنيوم طويلة بخطوط إضاءة مدمجة عبر صالة عامة واسعة.' },
    scope: [{ en: 'Linear strip ceiling', ar: 'سقف شرائح خطية' }, { en: 'Integrated lighting', ar: 'إضاءة مدمجة' }],
    categories: ['suspended', 'lighting', 'commercial'], services: ['suspended-ceilings', 'ceiling-lighting'],
    cover: 'ceil-linear-metal', images: ['ceil-linear-metal', 'ceil-atrium-grid', 'ceil-baffles'],
  },
  {
    id: 'living-room-lighting', sample: true,
    title: { en: 'Living room lighting scenes', ar: 'مشاهد إضاءة لغرفة معيشة' },
    location: R,
    summary: { en: 'Shows a sculpted LED pendant with recessed accents, each on its own dimmable circuit.', ar: 'نموذج لإنارة LED معلّقة منحوتة مع سبوتات إبراز، لكل منها دائرة تعتيم مستقلة.' },
    scope: [{ en: 'LED pendant', ar: 'إنارة LED معلّقة' }, { en: 'Recessed accents', ar: 'سبوتات إبراز' }, { en: 'Dimming', ar: 'تعتيم' }],
    categories: ['lighting', 'residential'], services: ['ceiling-lighting'],
    cover: 'ceil-led-pendant', images: ['ceil-led-pendant', 'ceil-skylight-spots', 'ceil-pendants-glass'],
  },
  {
    id: 'lounge-ceiling-lighting', sample: true,
    title: { en: 'Lounge with linear ceiling lighting', ar: 'صالة بإضاءة سقف خطية' },
    location: R,
    summary: { en: 'Illustrates a suspended ceiling with integrated linear LEDs above a timber-slatted lounge.', ar: 'نموذج لسقف معلّق بإضاءة LED خطية مدمجة فوق صالة بجدران من الشرائح الخشبية.' },
    scope: [{ en: 'Suspended ceiling', ar: 'سقف معلّق' }, { en: 'Linear LED lighting', ar: 'إضاءة LED خطية' }],
    categories: ['gypsum', 'lighting', 'commercial'], services: ['ceilings', 'ceiling-lighting'],
    cover: 'home-hero', images: ['home-hero', 'commercial-lounge', 'ceil-recessed-warm'],
  },
  {
    id: 'sculpted-feature-ceiling', sample: true,
    title: { en: 'Sculpted feature ceiling', ar: 'سقف منحوت مميز' },
    location: R,
    summary: { en: 'Represents flowing curved forms and textured relief panels for a showroom or hotel.', ar: 'نموذج لأشكال منحنية انسيابية وألواح بارزة لصالة عرض أو فندق.' },
    scope: [{ en: 'Curved gypsum / GRG', ar: 'جبس منحني / GRG' }, { en: '3D panels', ar: 'ألواح ثلاثية الأبعاد' }],
    categories: ['specialty', 'commercial'], services: ['specialty-ceilings'],
    cover: 'ceil-sculpted', images: ['ceil-sculpted', 'ceil-curved', 'ceil-ribs'],
  },
  {
    id: 'dining-room-ceiling', sample: true,
    title: { en: 'Dining room ceiling & chandelier', ar: 'سقف وثريا غرفة طعام' },
    location: R,
    summary: { en: 'Demonstrates a centred chandelier and clean white ceiling above a dining table.', ar: 'نموذج لثريا متمركزة وسقف أبيض نظيف فوق طاولة الطعام.' },
    scope: [{ en: 'Ceiling finishing', ar: 'تشطيب السقف' }, { en: 'Chandelier installation', ar: 'تركيب ثريا' }],
    categories: ['gypsum', 'lighting', 'residential'], services: ['ceilings', 'ceiling-lighting'],
    cover: 'ceilings-chandelier-dining', images: ['ceilings-chandelier-dining', 'ceilings-kitchen', 'ceilings-living'],
  },
];
