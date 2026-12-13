/**
 * SERVICES — single source of truth for every service page, the mega menu,
 * the homepage service grid, the contact form dropdown, sitemap and schema.
 *
 * Al Markaz Madinah is a ceiling specialist: four disciplines, one team.
 *
 * To add a service: copy one object, give it a new `slug`, write the en/ar text,
 * pick images from content/images.ts and add the slug to `serviceOrder`.
 */
import type { L } from '@/config/business';
import type { ImageKey } from './images';

export type Item = { title: L; text: L };
export type FAQ = { q: L; a: L };

export type Service = {
  slug: string;
  icon: 'Layers' | 'Lightbulb' | 'LayoutGrid' | 'Sparkles' | 'PanelsTopLeft';
  title: L;
  short: L;
  headline: L;
  intro: L;
  body: L[];
  hero: ImageKey;
  /** Visual direction of the page — keeps the service pages from looking identical. */
  heroVariant: 'immersive' | 'split' | 'framed' | 'panel';
  layout: 'sticky' | 'grid' | 'index' | 'rows';
  tone: 'cream' | 'royal' | 'beige';
  subsHeading: L;
  subs: Item[];
  /** Images shown beside the sub-services list (sticky/rows layouts). */
  subsImages: ImageKey[];
  /** Optional "where it works" strip: rooms / project types with an image each. */
  applications?: { title: L; text: L; image: ImageKey }[];
  benefits: Item[];
  process: Item[];
  gallery: ImageKey[];
  beforeAfter?: { before: ImageKey; after: ImageKey };
  feature?: { title: L; text: L; image: ImageKey; points: L[] };
  faqs: FAQ[];
  related: { slug: string; reason: L }[];
  meta: { title: L; description: L };
  keywords: { en: string[]; ar: string[] };
};

export const services: Service[] = [
  // ───────────────────────── GYPSUM & DECORATIVE CEILINGS ─────────────────────────
  {
    slug: 'ceilings',
    icon: 'PanelsTopLeft',
    title: { en: 'Gypsum & Decorative Ceilings', ar: 'أسقف الجبس والديكور' },
    short: {
      en: 'Gypsum board, layered and decorative ceilings with cornices, recesses and hidden light — designed as one composition.',
      ar: 'أسقف جبس بورد متعددة المستويات وديكورية بكرانيش وتجاويف وإضاءة مخفية، مصمّمة كلوحة واحدة.',
    },
    headline: { en: 'Ceilings that shape the light of a room.', ar: 'أسقف ترسم ضوء المكان وتمنحه هويته.' },
    intro: {
      en: 'The ceiling is the largest uninterrupted surface in any room, and the one that decides how light falls on everything beneath it. We design and install gypsum board, layered and decorative ceilings across Riyadh, with levels, cornices and lighting planned from the first sketch — not added at the end.',
      ar: 'السقف هو أكبر مساحة متصلة في أي غرفة، وهو الذي يحدّد كيف ينعكس الضوء على كل ما تحته. نصمّم وننفّذ في الرياض أسقف الجبس بورد المتدرّجة والديكورية، مع تخطيط المناسيب والكرانيش والإضاءة منذ الرسمة الأولى، لا كإضافة في النهاية.',
    },
    body: [
      {
        en: 'From a single majlis to a complete villa, we work out levels, recesses and light channels together, so cove lighting runs in clean continuous lines, recessed spots sit on a considered grid and chandeliers hang exactly where the room needs a focal point.',
        ar: 'سواء كان المشروع مجلسًا واحدًا أو فيلا كاملة، نحدّد المناسيب والتجاويف ومسارات الإضاءة معًا، لتمتد الإضاءة المخفية بخطوط نظيفة متصلة، وتتوزّع السبوتات على شبكة مدروسة، وتُعلَّق الثريا في المكان الذي يحتاج فعلًا إلى نقطة جذب.',
      },
      {
        en: 'Good gypsum work is mostly what you never see: galvanised framing set dead level, boards fixed at the right centres, joints taped and filled in stages, and corners protected with bead. That is what keeps a ceiling crack-free through Riyadh summers and air-conditioned winters.',
        ar: 'جودة أعمال الجبس تكمن غالبًا فيما لا يُرى: هيكل مجلفن مضبوط الاستواء، وألواح مثبّتة على مسافات صحيحة، وفواصل تُشرَّط وتُعبّأ على مراحل، وزوايا محمية بزوايا معدنية. هذا ما يحفظ السقف من التشققات مع حرارة الصيف في الرياض وتكييف الشتاء.',
      },
      {
        en: 'We draw on both contemporary and regional design: crisp shadow-gap ceilings for modern apartments, deep coffers and moulded cornices for formal reception rooms, and geometric patterns inspired by Najdi and Islamic architecture for majlis and dining spaces.',
        ar: 'نستلهم من التصميم المعاصر والمحلي معًا: أسقف بفواصل ظل دقيقة للشقق الحديثة، وتجاويف عميقة وكرانيش مشكّلة لغرف الاستقبال الرسمية، ونقوش هندسية مستوحاة من العمارة النجدية والإسلامية للمجالس وغرف الطعام.',
      },
    ],
    hero: 'ceil-lobby-cove',
    heroVariant: 'immersive',
    layout: 'sticky',
    tone: 'royal',
    subsHeading: { en: 'Everything overhead, in one team', ar: 'كل ما فوق رؤوسكم، مع فريق واحد' },
    subs: [
      { title: { en: 'Modern gypsum board ceilings', ar: 'أسقف جبس بورد حديثة' }, text: { en: 'Clean, flat or layered designs with crisp edges and invisible joints.', ar: 'تصاميم مستوية أو متدرّجة بحواف دقيقة وفواصل غير ظاهرة.' } },
      { title: { en: 'Multi-level & tray ceilings', ar: 'أسقف متعددة المستويات' }, text: { en: 'Stepped drops and raised centres that give height and structure to large rooms.', ar: 'نزلات متدرّجة ووسط مرتفع يمنحان الغرف الكبيرة ارتفاعًا وتنظيمًا.' } },
      { title: { en: 'Coffered ceilings', ar: 'الأسقف المجوّفة (الكوفر)' }, text: { en: 'Grids of recessed panels for reception halls, libraries and formal dining.', ar: 'شبكة من الألواح الغائرة لصالات الاستقبال والمكتبات وغرف الطعام الرسمية.' } },
      { title: { en: 'Cornices & mouldings', ar: 'الكرانيش والقوالب الجبسية' }, text: { en: 'Run-in-place and pre-cast cornices, ceiling roses and decorative trims.', ar: 'كرانيش مصبوبة في الموقع أو جاهزة، ووردات سقف وحليات ديكورية.' } },
      { title: { en: 'Shadow-gap & trimless details', ar: 'فواصل الظل والتفاصيل بدون إطار' }, text: { en: 'Floating-ceiling edges and recessed reveals for a minimal, architectural look.', ar: 'حواف سقف عائم وفواصل غائرة لمظهر معماري بسيط.' } },
      { title: { en: 'Majlis & Najdi-inspired designs', ar: 'تصاميم المجالس والطابع النجدي' }, text: { en: 'Geometric patterns, triangular friezes and central medallions with a regional character.', ar: 'نقوش هندسية وأفاريز مثلثة وميداليات مركزية بطابع محلي أصيل.' } },
      { title: { en: 'Domes & curved ceilings', ar: 'القباب والأسقف المنحنية' }, text: { en: 'Barrel vaults, domes and flowing curves formed in flexible gypsum board.', ar: 'أقبية وقباب ومنحنيات انسيابية تُشكَّل بألواح الجبس المرنة.' } },
      { title: { en: 'Cove & hidden lighting channels', ar: 'قنوات الإضاءة المخفية' }, text: { en: 'Perimeter coves sized for LED profiles, with no hot spots and easy access.', ar: 'قنوات جانبية بمقاسات تناسب شرائط LED دون بقع ساطعة ومع سهولة الوصول.' } },
      { title: { en: 'Moisture-resistant ceilings', ar: 'أسقف مقاومة للرطوبة' }, text: { en: 'Green MR boards and PVC panels for bathrooms, kitchens and laundry rooms.', ar: 'ألواح جبس خضراء مقاومة للرطوبة وألواح PVC للحمّامات والمطابخ وغرف الغسيل.' } },
      { title: { en: 'Fire-rated & acoustic boards', ar: 'ألواح مقاومة للحريق وعازلة للصوت' }, text: { en: 'Specialist boards where codes or comfort demand better fire or sound performance.', ar: 'ألواح متخصصة حيث تتطلب الأنظمة أو الراحة أداءً أفضل ضد الحريق أو الصوت.' } },
      { title: { en: 'Ceiling insulation', ar: 'عزل ما فوق السقف' }, text: { en: 'Mineral wool above the ceiling to cut heat gain and noise between floors.', ar: 'صوف صخري فوق السقف لتقليل انتقال الحرارة والضوضاء بين الطوابق.' } },
      { title: { en: 'Access panels', ar: 'فتحات الصيانة' }, text: { en: 'Flush, push-to-open hatches for AC units, valves and drivers.', ar: 'فتحات مستوية تُفتح بالضغط لوحدات التكييف والمحابس والمحوّلات.' } },
      { title: { en: 'Ceiling repairs & renovation', ar: 'إصلاح وتجديد الأسقف' }, text: { en: 'Crack and water-stain repair, re-skimming, repainting or full replacement.', ar: 'معالجة التشققات وآثار المياه وإعادة المعجون والدهان أو الاستبدال الكامل.' } },
      { title: { en: 'Custom ceiling designs', ar: 'تصاميم أسقف حسب الطلب' }, text: { en: 'One-off designs drawn around your furniture, lighting and how you use the room.', ar: 'تصاميم خاصة تُرسم حول أثاثكم وإضاءتكم وطريقة استخدامكم للمكان.' } },
    ],
    subsImages: ['ceil-islamic-cove', 'ceil-rosette', 'ceil-coffered-plaster'],
    applications: [
      { title: { en: 'Majlis & reception', ar: 'المجالس والاستقبال' }, text: { en: 'Central medallions, coffers and dimmable cove light for gatherings.', ar: 'ميداليات مركزية وتجاويف وإضاءة مخفية قابلة للتعتيم للمناسبات.' }, image: 'ceil-dome-geometric' },
      { title: { en: 'Living rooms', ar: 'غرف المعيشة' }, text: { en: 'Layered ceilings that zone seating, dining and TV walls.', ar: 'أسقف متدرّجة تقسّم مناطق الجلوس والطعام وجدار التلفاز.' }, image: 'ceil-luxury-living' },
      { title: { en: 'Bedrooms', ar: 'غرف النوم' }, text: { en: 'Soft, glare-free cove light and a calm, uncluttered ceiling plane.', ar: 'إضاءة مخفية ناعمة بلا إبهار وسطح سقف هادئ ومرتّب.' }, image: 'ceilings-hero' },
      { title: { en: 'Hotels & lobbies', ar: 'الفنادق والردهات' }, text: { en: 'Statement drops and long light lines that guide guests through the space.', ar: 'نزلات لافتة وخطوط إضاءة طويلة ترشد الضيوف داخل المكان.' }, image: 'ceil-lobby-cove' },
    ],
    benefits: [
      { title: { en: 'Light planned with the design', ar: 'إضاءة مخطّطة مع التصميم' }, text: { en: 'Lighting positions, circuits and dimming are agreed before any board goes up.', ar: 'تُحدَّد مواقع الإنارة والدوائر والتحكم بالشدة قبل تركيب أي لوح.' } },
      { title: { en: 'Clean, durable finishes', ar: 'تشطيب نظيف يدوم' }, text: { en: 'Proper framing, jointing and skimming to minimise visible joints and cracking.', ar: 'هيكل وتشريك ومعجون بالطريقة الصحيحة للحد من ظهور الفواصل والتشققات.' } },
      { title: { en: 'Services hidden neatly', ar: 'إخفاء التمديدات بعناية' }, text: { en: 'Ducts, pipes and cables concealed, with access panels where maintenance is needed.', ar: 'إخفاء المجاري والمواسير والكابلات مع فتحات صيانة في الأماكن اللازمة.' } },
      { title: { en: 'Cooler, quieter rooms', ar: 'غرف أبرد وأهدأ' }, text: { en: 'Insulation above the ceiling reduces heat gain and noise from the floor above.', ar: 'العزل فوق السقف يقلّل الحرارة والضوضاء القادمة من الطابق العلوي.' } },
    ],
    process: [
      { title: { en: 'Measure & design', ar: 'القياس والتصميم' }, text: { en: 'Site survey, ceiling heights, AC and duct positions, and a drawing showing levels and lights.', ar: 'معاينة الموقع وقياس الارتفاعات ومواقع التكييف والمجاري، ومخطط يوضح المناسيب ومواقع الإضاءة.' } },
      { title: { en: 'Framing & first-fix', ar: 'الهيكل والتمديدات الأولية' }, text: { en: 'Galvanised metal framing, lighting cables, insulation and reinforcement for fixtures.', ar: 'هيكل معدني مجلفن وتمديد كابلات الإنارة والعزل وتدعيم نقاط التثبيت.' } },
      { title: { en: 'Boarding & finishing', ar: 'التلبيس والتشطيب' }, text: { en: 'Boards, cornices, taping, staged filling, sanding and primer.', ar: 'تركيب الألواح والكرانيش والشريط والمعجون على مراحل والصنفرة والأساس.' } },
      { title: { en: 'Paint, light & handover', ar: 'الدهان والإنارة والتسليم' }, text: { en: 'Final paint coats, LED strips and fittings installed, tested and handed over.', ar: 'طبقات الدهان النهائية وتركيب الشرائط ووحدات الإنارة واختبارها ثم التسليم.' } },
    ],
    gallery: ['ceil-lobby-cove', 'ceil-islamic-cove', 'ceil-coffered-lobby', 'ceil-coffered-plaster', 'ceil-luxury-living', 'ceil-rosette', 'ceil-dome-geometric', 'ceilings-chandelier-bedroom'],
    beforeAfter: { before: 'ceil-install-ladder', after: 'ceil-white-beams' },
    feature: {
      title: { en: 'Regional character, modern precision', ar: 'طابع محلي بدقة عصرية' },
      text: {
        en: 'Some of the most beautiful ceilings in the region are geometric — interlacing stars, faceted domes and carved friezes. We translate that heritage into gypsum and GRG elements that are light, repeatable and finished to modern tolerances, then light them so the pattern reads from every seat in the room.',
        ar: 'من أجمل أسقف المنطقة ما كان هندسيًا: نجوم متشابكة وقباب متعددة الأوجه وأفاريز محفورة. نترجم هذا الإرث إلى عناصر من الجبس وGRG خفيفة الوزن وقابلة للتكرار ومشطّبة بدقة حديثة، ثم نضيئها لتظهر النقوش من كل زاوية في المكان.',
      },
      image: 'ceil-islamic-cove',
      points: [
        { en: 'Geometric panels, medallions and domes', ar: 'لوحات هندسية وميداليات وقباب' },
        { en: 'Dimmable cove light to reveal relief and depth', ar: 'إضاءة مخفية قابلة للتعتيم تُبرز البروز والعمق' },
        { en: 'Reinforced points for heavy chandeliers', ar: 'نقاط مدعّمة للثريات الثقيلة' },
      ],
    },
    faqs: [
      { q: { en: 'How long does a gypsum ceiling take to install?', ar: 'كم يستغرق تركيب سقف الجبس بورد؟' }, a: { en: 'It depends on area and design. A single room with a simple design is much quicker than a layered ceiling with coffers and light channels. We give you a timeline with the quotation after the site visit.', ar: 'يعتمد ذلك على المساحة والتصميم؛ فالغرفة الواحدة بتصميم بسيط أسرع بكثير من سقف متدرّج بتجاويف وقنوات إضاءة. نزوّدكم بجدول زمني مع عرض السعر بعد معاينة الموقع.' } },
      { q: { en: 'How much height does a false ceiling take?', ar: 'كم ينقص السقف المستعار من الارتفاع؟' }, a: { en: 'A plain gypsum ceiling can sit quite close to the slab; cove details, AC ducts and recessed lights need more depth. We measure what has to be hidden and design the lowest drop that does the job.', ar: 'السقف الجبسي البسيط يمكن أن يكون قريبًا من البلاطة، بينما تحتاج الإضاءة المخفية ومجاري التكييف والسبوتات الغائرة إلى عمق أكبر. نقيس ما يجب إخفاؤه ونصمّم أقل نزلة تؤدي الغرض.' } },
      { q: { en: 'Can you add cove lighting to my existing ceiling?', ar: 'هل يمكن إضافة إضاءة مخفية إلى سقفي الحالي؟' }, a: { en: 'Often yes, either by adding a gypsum perimeter cove or by cutting in recessed lights. We check the existing ceiling and wiring first and recommend the cleanest option.', ar: 'في كثير من الحالات نعم، إما بإضافة إطار جبس جانبي للإضاءة المخفية أو بتركيب سبوتات غائرة. نفحص السقف والتمديدات الحالية أولًا ثم نقترح الحل الأنسب.' } },
      { q: { en: 'Is gypsum board suitable for bathrooms?', ar: 'هل الجبس بورد مناسب للحمّامات؟' }, a: { en: 'Standard boards are not. For wet areas we use moisture-resistant (green) boards or PVC ceiling panels, with ventilation considered.', ar: 'الألواح العادية غير مناسبة. في الأماكن الرطبة نستخدم ألواحًا خضراء مقاومة للرطوبة أو ألواح PVC، مع مراعاة التهوية.' } },
      { q: { en: 'Why do some gypsum ceilings crack?', ar: 'لماذا تتشقق بعض أسقف الجبس؟' }, a: { en: 'Usually because of weak framing, joints that were not taped, boards fixed too far apart or no movement joints on long runs. We build to avoid all four, and we repair cracked ceilings by fixing the cause, not just filling the line.', ar: 'غالبًا بسبب ضعف الهيكل أو عدم استخدام الشريط في الفواصل أو تباعد نقاط التثبيت أو غياب فواصل التمدد في المسافات الطويلة. نعمل على تجنّب الأسباب الأربعة، ونصلح الأسقف المتشققة بمعالجة السبب لا بتعبئة الشق فقط.' } },
      { q: { en: 'Do you repair water-stained ceilings?', ar: 'هل تصلحون الأسقف التي عليها آثار مياه؟' }, a: { en: 'Yes. Once the source of the leak has been fixed, we cut out damaged board, replace it, re-skim and repaint so the repair disappears.', ar: 'نعم. بعد إصلاح مصدر التسرب، نزيل الجزء المتضرر ونستبدله ونعيد المعجون والدهان حتى لا يظهر أثر الإصلاح.' } },
    ],
    related: [
      { slug: 'ceiling-lighting', reason: { en: 'Cove light, spots and chandeliers for your new ceiling', ar: 'إضاءة مخفية وسبوتات وثريات لسقفكم الجديد' } },
      { slug: 'specialty-ceilings', reason: { en: 'Wood, stretch and statement ceilings', ar: 'أسقف خشبية ومشدودة ومميزة' } },
      { slug: 'suspended-ceilings', reason: { en: 'Grid and acoustic ceilings for offices and shops', ar: 'أسقف شبكية وصوتية للمكاتب والمحلات' } },
    ],
    meta: {
      title: { en: 'Gypsum & Decorative Ceilings in Riyadh — Gypsum Board, Coffered, Cornice', ar: 'أسقف جبس بورد وديكورات أسقف بالرياض — كرانيش وتجاويف' },
      description: {
        en: 'Modern gypsum board ceilings, layered and coffered designs, cornices, majlis ceilings, cove lighting channels and ceiling repairs across Riyadh. Request a quote from Al Markaz Madinah.',
        ar: 'أسقف جبس بورد حديثة ومتدرّجة ومجوّفة، كرانيش، أسقف مجالس، قنوات إضاءة مخفية وإصلاح الأسقف في الرياض. اطلبوا عرض سعر من المركز مدینہ.',
      },
    },
    keywords: {
      en: ['gypsum ceiling Riyadh', 'false ceiling Riyadh', 'decorative ceiling design', 'coffered ceiling', 'cornice installation', 'majlis ceiling design'],
      ar: ['جبس بورد بالرياض', 'ديكورات أسقف جبس', 'أسقف معلقة', 'كرانيش جبس', 'أسقف مجالس', 'إضاءة مخفية'],
    },
  },

  // ───────────────────────── SUSPENDED & ACOUSTIC ─────────────────────────
  {
    slug: 'suspended-ceilings',
    icon: 'LayoutGrid',
    title: { en: 'Suspended & Acoustic Ceilings', ar: 'الأسقف المعلّقة والصوتية' },
    short: {
      en: 'Grid, metal, baffle and acoustic ceilings for offices, retail, clinics and commercial buildings.',
      ar: 'أسقف شبكية ومعدنية وبافل وصوتية للمكاتب والمحلات والعيادات والمباني التجارية.',
    },
    headline: { en: 'Commercial ceilings that work as hard as you do.', ar: 'أسقف تجارية تعمل بكفاءة تضاهي عملكم.' },
    intro: {
      en: 'In a working building the ceiling hides ducts, sprinklers, data and lighting, and it must open up for maintenance without fuss. We install suspended grid, metal, linear and acoustic ceilings across Riyadh that look clean on day one and stay accessible for years.',
      ar: 'في المباني العاملة يُخفي السقف مجاري التكييف والرشاشات والشبكات والإنارة، ويجب أن يُفتح للصيانة بسهولة. ننفّذ في الرياض الأسقف المعلّقة الشبكية والمعدنية والخطية والصوتية، لتبدو نظيفة من اليوم الأول وتبقى سهلة الوصول لسنوات.',
    },
    body: [
      {
        en: 'We coordinate the ceiling grid with your MEP drawings, so light fittings, diffusers, smoke detectors and sprinkler heads land on the module rather than in the middle of a cut tile.',
        ar: 'ننسّق شبكة السقف مع مخططات الأعمال الكهروميكانيكية، لتقع وحدات الإنارة وفتحات التكييف وكواشف الدخان والرشاشات على الوحدات بدلًا من منتصف بلاطة مقصوصة.',
      },
      {
        en: 'Where noise matters — open-plan offices, meeting rooms, classrooms, clinics and restaurants — we specify acoustic tiles, baffles and floating rafts by their absorption performance, not just their look.',
        ar: 'وحيث يهمّ الصوت، كالمكاتب المفتوحة وغرف الاجتماعات والفصول والعيادات والمطاعم، نختار البلاطات الصوتية والبافل والألواح العائمة بحسب أدائها في امتصاص الصوت، لا بمظهرها فقط.',
      },
    ],
    hero: 'ceil-linear-metal',
    heroVariant: 'framed',
    layout: 'index',
    tone: 'cream',
    subsHeading: { en: 'Systems we install', ar: 'الأنظمة التي ننفّذها' },
    subs: [
      { title: { en: 'Exposed grid (T-bar) ceilings', ar: 'أسقف شبكية ظاهرة (T-bar)' }, text: { en: '600×600 and 600×1200 mineral fibre or gypsum tiles on a galvanised grid.', ar: 'بلاطات ألياف معدنية أو جبس بمقاس 60×60 و60×120 على شبكة مجلفنة.' } },
      { title: { en: 'Concealed & tegular grids', ar: 'شبكات مخفية ونصف مخفية' }, text: { en: 'Recessed-edge tiles that hide or soften the grid for a smarter finish.', ar: 'بلاطات بحواف غائرة تخفي الشبكة أو تجعلها أقل ظهورًا لمظهر أرقى.' } },
      { title: { en: 'Acoustic ceiling tiles', ar: 'بلاطات سقف صوتية' }, text: { en: 'High-absorption tiles to cut echo in offices, classrooms and halls.', ar: 'بلاطات عالية الامتصاص لتقليل الصدى في المكاتب والفصول والقاعات.' } },
      { title: { en: 'Metal clip-in ceilings', ar: 'أسقف معدنية (Clip-in)' }, text: { en: 'Perforated or plain aluminium and steel panels for lobbies, corridors and clinics.', ar: 'ألواح ألمنيوم أو حديد مثقّبة أو مصمتة للردهات والممرات والعيادات.' } },
      { title: { en: 'Linear strip ceilings', ar: 'أسقف الشرائح الخطية' }, text: { en: 'Long aluminium strips with integrated light lines for large public spaces.', ar: 'شرائح ألمنيوم طويلة بخطوط إضاءة مدمجة للمساحات العامة الكبيرة.' } },
      { title: { en: 'Baffle ceilings', ar: 'أسقف البافل' }, text: { en: 'Vertical blades in metal, wood-look or felt that add rhythm and absorb sound.', ar: 'شفرات رأسية معدنية أو بمظهر خشبي أو لبّادية تضيف إيقاعًا وتمتص الصوت.' } },
      { title: { en: 'Open-cell & grille ceilings', ar: 'أسقف الخلايا المفتوحة (Grille)' }, text: { en: 'See-through cells that hide services while keeping height and ventilation.', ar: 'خلايا مفتوحة تخفي التمديدات مع الحفاظ على الارتفاع والتهوية.' } },
      { title: { en: 'Acoustic rafts & clouds', ar: 'ألواح صوتية عائمة' }, text: { en: 'Floating panels over desks and tables in exposed-soffit offices.', ar: 'ألواح معلّقة فوق المكاتب والطاولات في المكاتب ذات الأسقف المكشوفة.' } },
      { title: { en: 'PVC & washable ceilings', ar: 'أسقف PVC وقابلة للغسل' }, text: { en: 'Hygienic, moisture-resistant panels for kitchens, clinics and wet areas.', ar: 'ألواح صحية مقاومة للرطوبة للمطابخ والعيادات والأماكن الرطبة.' } },
      { title: { en: 'Fire-rated ceiling systems', ar: 'أنظمة أسقف مقاومة للحريق' }, text: { en: 'Rated assemblies for escape routes and protected areas, as specified.', ar: 'أنظمة مصنّفة لمسارات الهروب والمناطق المحمية وفق المواصفات.' } },
      { title: { en: 'Bulkheads & transitions', ar: 'النزلات والانتقالات' }, text: { en: 'Gypsum bulkheads where grid meets glazing, walls or a change in level.', ar: 'نزلات جبسية حيث تلتقي الشبكة بالزجاج أو الجدران أو تغيّر المنسوب.' } },
      { title: { en: 'Tile replacement & refurbishment', ar: 'استبدال البلاطات والتجديد' }, text: { en: 'Swap stained or sagging tiles, re-level grids and upgrade to LED panels.', ar: 'استبدال البلاطات المتبقّعة أو المترهّلة وضبط الشبكة والترقية إلى ألواح LED.' } },
    ],
    subsImages: ['ceil-baffles'],
    applications: [
      { title: { en: 'Offices', ar: 'المكاتب' }, text: { en: 'Quiet open-plan floors and meeting rooms with easy access above.', ar: 'طوابق مفتوحة هادئة وغرف اجتماعات مع سهولة الوصول لما فوق السقف.' }, image: 'ceil-acoustic-corridor' },
      { title: { en: 'Retail & malls', ar: 'المحلات والمراكز التجارية' }, text: { en: 'Linear and open-cell ceilings that guide shoppers and hide services.', ar: 'أسقف خطية ومفتوحة الخلايا ترشد المتسوقين وتخفي التمديدات.' }, image: 'ceil-linear-metal' },
      { title: { en: 'Halls & auditoriums', ar: 'القاعات والمسارح' }, text: { en: 'Acoustic control and dramatic light for events and lectures.', ar: 'تحكم صوتي وإضاءة لافتة للفعاليات والمحاضرات.' }, image: 'ceil-auditorium' },
      { title: { en: 'Atriums & lobbies', ar: 'الأفنية والردهات' }, text: { en: 'Large spans in grid, metal or baffle systems.', ar: 'مسافات واسعة بأنظمة شبكية أو معدنية أو بافل.' }, image: 'ceil-atrium-grid' },
    ],
    benefits: [
      { title: { en: 'Fast to install', ar: 'تركيب سريع' }, text: { en: 'Modular systems keep fit-out programmes short and disruption low.', ar: 'الأنظمة المعيارية تختصر مدة التجهيز وتقلل الإزعاج.' } },
      { title: { en: 'Full access above', ar: 'وصول كامل لما فوق السقف' }, text: { en: 'Lift a tile to reach ducts, cables and valves — no cutting, no patching.', ar: 'ارفعوا البلاطة للوصول إلى المجاري والكابلات والمحابس دون قص أو ترقيع.' } },
      { title: { en: 'Better acoustics', ar: 'صوتيات أفضل' }, text: { en: 'Less echo and clearer speech in busy, hard-surfaced spaces.', ar: 'صدى أقل وكلام أوضح في المساحات المزدحمة ذات الأسطح الصلبة.' } },
      { title: { en: 'Coordinated services', ar: 'تمديدات منسّقة' }, text: { en: 'Lights, diffusers and sprinklers set out on the module.', ar: 'وحدات الإنارة وفتحات التكييف والرشاشات موزّعة على الوحدات.' } },
    ],
    process: [
      { title: { en: 'Drawings & set-out', ar: 'المخططات والتوزيع' }, text: { en: 'Reflected ceiling plan coordinated with MEP and lighting.', ar: 'مخطط سقف عاكس منسّق مع الأعمال الكهروميكانيكية والإنارة.' } },
      { title: { en: 'Hangers & grid', ar: 'المعلّقات والشبكة' }, text: { en: 'Fixings, hangers and main/cross tees levelled with a laser.', ar: 'التثبيت والمعلّقات والمجاري الرئيسية والعرضية مضبوطة بالليزر.' } },
      { title: { en: 'Services integration', ar: 'دمج التمديدات' }, text: { en: 'Light panels, diffusers, detectors and access zones fitted.', ar: 'تركيب ألواح الإنارة وفتحات التكييف والكواشف ومناطق الوصول.' } },
      { title: { en: 'Tiles & snagging', ar: 'البلاطات والملاحظات' }, text: { en: 'Tiles laid, edges trimmed, grid cleaned and the ceiling handed over.', ar: 'تركيب البلاطات وتشطيب الأطراف وتنظيف الشبكة ثم التسليم.' } },
    ],
    gallery: ['ceil-linear-metal', 'ceil-baffles', 'ceil-auditorium', 'ceil-acoustic-corridor', 'ceil-atrium-grid', 'ceilings-slats', 'ceil-install-lift', 'ceilings-exposed'],
    feature: {
      title: { en: 'Designed for the ear, not just the eye', ar: 'مصمّمة للأذن قبل العين' },
      text: {
        en: 'Glass, concrete and stone floors make modern offices loud. A well-chosen acoustic ceiling is the single biggest surface you can treat. We help you balance absorption, look and budget across open areas, meeting rooms and corridors.',
        ar: 'الزجاج والخرسانة والأرضيات الحجرية تجعل المكاتب الحديثة صاخبة، والسقف الصوتي المختار جيدًا هو أكبر مساحة يمكن معالجتها. نساعدكم على الموازنة بين الامتصاص والمظهر والميزانية في المناطق المفتوحة وغرف الاجتماعات والممرات.',
      },
      image: 'ceil-acoustic-corridor',
      points: [
        { en: 'Tiles, baffles and rafts compared on performance', ar: 'مقارنة البلاطات والبافل والألواح العائمة حسب الأداء' },
        { en: 'Sound insulation between rooms above the ceiling', ar: 'عزل صوتي بين الغرف فوق السقف' },
        { en: 'LED panels that drop straight into the grid', ar: 'ألواح LED تُركّب مباشرة في الشبكة' },
      ],
    },
    faqs: [
      { q: { en: 'What is the difference between gypsum and suspended tile ceilings?', ar: 'ما الفرق بين سقف الجبس وسقف البلاطات المعلّقة؟' }, a: { en: 'Gypsum board gives a seamless, decorative finish but needs access hatches for maintenance. Suspended tile ceilings are modular, faster and fully accessible, which is why they suit offices and commercial buildings.', ar: 'الجبس بورد يمنح سطحًا متصلًا وديكوريًا لكنه يحتاج فتحات للصيانة، أما البلاطات المعلّقة فهي معيارية وأسرع وتسمح بالوصول الكامل، لذا تناسب المكاتب والمباني التجارية.' } },
      { q: { en: 'Can you work in an operating office or shop?', ar: 'هل تعملون في مكتب أو محل قائم أثناء التشغيل؟' }, a: { en: 'Yes. We can phase work area by area and schedule noisy tasks outside business hours where needed.', ar: 'نعم. يمكننا تقسيم العمل على مراحل حسب المناطق وجدولة الأعمال المزعجة خارج ساعات العمل عند الحاجة.' } },
      { q: { en: 'Do you replace damaged or stained tiles?', ar: 'هل تستبدلون البلاطات التالفة أو المتبقّعة؟' }, a: { en: 'Yes. We match the existing tile where it is still available, or propose a full refresh if the grid and tiles have aged.', ar: 'نعم. نطابق البلاطة الحالية إن كانت متوفرة، أو نقترح تجديدًا كاملًا إذا تقادمت الشبكة والبلاطات.' } },
      { q: { en: 'Do you work from consultant drawings?', ar: 'هل تعملون وفق مخططات الاستشاري؟' }, a: { en: 'Yes. We install to the specified system and can prepare shop drawings and material submittals for approval.', ar: 'نعم. ننفّذ النظام المحدّد في المواصفات ويمكننا إعداد المخططات التنفيذية وتقديم عينات المواد للاعتماد.' } },
    ],
    related: [
      { slug: 'ceiling-lighting', reason: { en: 'LED panels, linear light and downlights', ar: 'ألواح LED وإضاءة خطية وسبوتات' } },
      { slug: 'ceilings', reason: { en: 'Gypsum bulkheads and feature areas', ar: 'نزلات جبسية ومناطق مميزة' } },
      { slug: 'specialty-ceilings', reason: { en: 'Timber slat and feature ceilings for receptions', ar: 'أسقف شرائح خشبية ومميزة لمناطق الاستقبال' } },
    ],
    meta: {
      title: { en: 'Suspended, Acoustic & Metal Ceilings in Riyadh', ar: 'أسقف معلّقة وصوتية ومعدنية بالرياض' },
      description: {
        en: 'Suspended grid ceilings, acoustic tiles, metal clip-in, linear and baffle ceilings for offices, retail and commercial buildings in Riyadh. Get a quote from Al Markaz Madinah.',
        ar: 'أسقف معلّقة شبكية وبلاطات صوتية وأسقف معدنية وخطية وبافل للمكاتب والمحلات والمباني التجارية في الرياض. اطلبوا عرض سعر.',
      },
    },
    keywords: {
      en: ['suspended ceiling Riyadh', 'acoustic ceiling tiles', 'office ceiling installation', 'metal ceiling', 'baffle ceiling'],
      ar: ['أسقف معلقة بالرياض', 'بلاطات سقف صوتية', 'أسقف مكاتب', 'أسقف معدنية', 'أسقف بافل'],
    },
  },

  // ───────────────────────── CEILING LIGHTING ─────────────────────────
  {
    slug: 'ceiling-lighting',
    icon: 'Lightbulb',
    title: { en: 'Ceiling Lighting Design', ar: 'تصميم إضاءة الأسقف' },
    short: {
      en: 'Cove light, LED profiles, recessed spots, magnetic track and chandeliers — built into the ceiling, not stuck on it.',
      ar: 'إضاءة مخفية وبروفايلات LED وسبوتات غائرة ومسارات مغناطيسية وثريات، مدمجة في السقف لا مضافة عليه.',
    },
    headline: { en: 'The ceiling is where light begins.', ar: 'من السقف تبدأ الإضاءة.' },
    intro: {
      en: 'Most of the light in a room comes from above, so the ceiling decides whether a space feels calm, bright, warm or dramatic. We plan and install ceiling lighting together with the ceiling itself — channels, cut-outs, drivers and dimming all designed in, so the result looks effortless.',
      ar: 'معظم الضوء في الغرفة يأتي من الأعلى، لذا يحدّد السقف ما إذا كان المكان هادئًا أو مشرقًا أو دافئًا أو لافتًا. نخطّط وننفّذ إضاءة الأسقف مع السقف نفسه: القنوات والفتحات والمحوّلات والتحكم بالشدة كلها مدروسة مسبقًا، لتبدو النتيجة انسيابية.',
    },
    body: [
      {
        en: 'We think in layers: soft ambient light washing the ceiling, task light where you read, cook and work, and accent light on art, textures and the pieces you love — each on its own circuit so the room can change with the time of day.',
        ar: 'نفكّر بالإضاءة على طبقات: إضاءة عامة ناعمة تنعكس على السقف، وإضاءة وظيفية حيث تقرؤون وتطبخون وتعملون، وإضاءة إبراز للوحات والخامات والقطع المفضلة، ولكل طبقة دائرتها حتى يتغيّر جو الغرفة مع أوقات اليوم.',
      },
      {
        en: 'We specify colour temperature and colour rendering carefully. Warm white suits majlis and bedrooms; neutral white suits kitchens and offices; high-CRI fittings make marble, wood and skin tones look true.',
        ar: 'نختار درجة لون الضوء ومؤشر تجسيد الألوان بعناية؛ فالأبيض الدافئ يناسب المجالس وغرف النوم، والأبيض المحايد يناسب المطابخ والمكاتب، والوحدات عالية CRI تُظهر الرخام والخشب وألوان البشرة على حقيقتها.',
      },
    ],
    hero: 'ceil-recessed-warm',
    heroVariant: 'panel',
    layout: 'rows',
    tone: 'beige',
    subsHeading: { en: 'Lighting built into your ceiling', ar: 'إضاءة مدمجة في سقفكم' },
    subs: [
      { title: { en: 'Cove & indirect lighting', ar: 'الإضاءة المخفية وغير المباشرة' }, text: { en: 'Continuous, glare-free light washing up across the ceiling.', ar: 'إضاءة متصلة بلا إبهار تنعكس على سطح السقف.' } },
      { title: { en: 'Recessed LED profiles', ar: 'بروفايلات LED غائرة' }, text: { en: 'Aluminium channels plastered flush into gypsum for crisp light lines.', ar: 'قنوات ألمنيوم مدفونة في الجبس لخطوط ضوء حادة ونظيفة.' } },
      { title: { en: 'Downlights & spotlights', ar: 'السبوتات والإنارة الموجّهة' }, text: { en: 'Fixed and adjustable spots on a planned grid, trimless options available.', ar: 'سبوتات ثابتة ومتحركة على شبكة مدروسة، مع خيارات بدون إطار.' } },
      { title: { en: 'Magnetic track systems', ar: 'أنظمة المسار المغناطيسي' }, text: { en: 'Recessed tracks that accept spots, linear modules and pendants — reconfigurable anytime.', ar: 'مسارات غائرة تقبل السبوتات والوحدات الخطية والمعلّقات، قابلة لإعادة التشكيل في أي وقت.' } },
      { title: { en: 'Chandelier installation', ar: 'تركيب الثريات' }, text: { en: 'Reinforced fixing, centring and safe hanging for heavy crystal fittings.', ar: 'تثبيت مدعّم وتوسيط وتعليق آمن للثريات الكريستال الثقيلة.' } },
      { title: { en: 'Pendant clusters', ar: 'مجموعات الإنارة المعلّقة' }, text: { en: 'Staggered pendants over stairs, islands and double-height voids.', ar: 'معلّقات بارتفاعات متفاوتة فوق الدرج والجزر والفراغات المزدوجة.' } },
      { title: { en: 'Backlit & stretch ceiling panels', ar: 'ألواح مضيئة وأسقف مشدودة مضاءة' }, text: { en: 'Evenly lit translucent ceilings that mimic daylight.', ar: 'أسقف شفافة مضاءة بالتساوي تحاكي ضوء النهار.' } },
      { title: { en: 'Starry-sky ceilings', ar: 'أسقف السماء المرصّعة بالنجوم' }, text: { en: 'Fibre-optic star fields for majlis, cinema rooms and children’s rooms.', ar: 'نجوم بالألياف الضوئية للمجالس وغرف السينما وغرف الأطفال.' } },
      { title: { en: 'Dimming & tunable white', ar: 'التعتيم والأبيض القابل للتعديل' }, text: { en: 'Smooth dimming and warm-to-cool control on every layer.', ar: 'تعتيم سلس وتحكم من الدافئ إلى البارد لكل طبقة إضاءة.' } },
      { title: { en: 'Smart lighting scenes', ar: 'مشاهد الإضاءة الذكية' }, text: { en: 'One-touch scenes for guests, dinner, prayer and night-time.', ar: 'مشاهد بلمسة واحدة للضيوف والعشاء والصلاة والليل.' } },
      { title: { en: 'Driver & access planning', ar: 'تخطيط المحوّلات وفتحات الوصول' }, text: { en: 'Drivers placed where they can be reached and replaced without cutting.', ar: 'وضع المحوّلات في أماكن يسهل الوصول إليها واستبدالها دون قص.' } },
      { title: { en: 'Lighting upgrades', ar: 'تحديث الإضاءة' }, text: { en: 'Old halogen and fluorescent fittings replaced with efficient LED.', ar: 'استبدال وحدات الهالوجين والفلورسنت القديمة بإضاءة LED موفّرة.' } },
    ],
    subsImages: ['ceil-led-pendant', 'ceil-crystal-chandelier', 'ceil-skylight-spots'],
    applications: [
      { title: { en: 'Majlis', ar: 'المجالس' }, text: { en: 'Warm cove light with a statement chandelier on a separate circuit.', ar: 'إضاءة مخفية دافئة مع ثريا مميزة على دائرة مستقلة.' }, image: 'ceil-crystal-chandelier' },
      { title: { en: 'Kitchens', ar: 'المطابخ' }, text: { en: 'Bright, shadow-free task light over worktops and islands.', ar: 'إضاءة وظيفية ساطعة بلا ظلال فوق الأسطح والجزر.' }, image: 'ceilings-kitchen' },
      { title: { en: 'Stairs & voids', ar: 'الدرج والفراغات' }, text: { en: 'Pendant clusters that fill double-height spaces.', ar: 'مجموعات معلّقة تملأ المساحات بارتفاع مزدوج.' }, image: 'ceil-pendants-glass' },
      { title: { en: 'Living rooms', ar: 'غرف المعيشة' }, text: { en: 'Layered scenes for family time, guests and movies.', ar: 'مشاهد متعددة لوقت العائلة والضيوف ومشاهدة الأفلام.' }, image: 'ceil-led-pendant' },
    ],
    benefits: [
      { title: { en: 'No visible hot spots', ar: 'بلا بقع ضوء ظاهرة' }, text: { en: 'Coves and channels sized so the light line looks continuous.', ar: 'قنوات بمقاسات تجعل خط الضوء يبدو متصلًا.' } },
      { title: { en: 'Light that suits the room', ar: 'ضوء يناسب المكان' }, text: { en: 'Colour temperature and beam angles chosen per space.', ar: 'اختيار درجة اللون وزوايا الإشعاع لكل مساحة.' } },
      { title: { en: 'Lower energy bills', ar: 'فواتير كهرباء أقل' }, text: { en: 'Efficient LED with dimming uses a fraction of older fittings.', ar: 'إضاءة LED موفّرة مع التعتيم تستهلك جزءًا بسيطًا مما تستهلكه الوحدات القديمة.' } },
      { title: { en: 'Easy to maintain', ar: 'صيانة سهلة' }, text: { en: 'Drivers and connections reachable without opening the ceiling.', ar: 'المحوّلات والتوصيلات في متناول اليد دون فتح السقف.' } },
    ],
    process: [
      { title: { en: 'Lighting concept', ar: 'فكرة الإضاءة' }, text: { en: 'We map how each room is used and propose layers and fittings.', ar: 'ندرس استخدام كل غرفة ونقترح طبقات الإضاءة ووحداتها.' } },
      { title: { en: 'Layout & circuits', ar: 'التوزيع والدوائر' }, text: { en: 'Positions, circuits, switching and dimming agreed on a ceiling plan.', ar: 'تحديد المواقع والدوائر والمفاتيح والتعتيم على مخطط السقف.' } },
      { title: { en: 'Built into the ceiling', ar: 'الدمج في السقف' }, text: { en: 'Channels, cut-outs and reinforcement formed during the ceiling works.', ar: 'تنفيذ القنوات والفتحات والتدعيم أثناء أعمال السقف.' } },
      { title: { en: 'Fit, test & tune', ar: 'التركيب والاختبار والضبط' }, text: { en: 'Fittings installed, scenes set and every circuit tested.', ar: 'تركيب الوحدات وضبط المشاهد واختبار كل دائرة.' } },
    ],
    gallery: ['ceil-recessed-warm', 'ceil-crystal-chandelier', 'home-hero', 'ceil-skylight-spots', 'ceil-pendants-glass', 'ceil-led-pendant', 'ceilings-pendant', 'ceil-dome-chandelier'],
    feature: {
      title: { en: 'The art of hidden light', ar: 'فن الإضاءة المخفية' },
      text: {
        en: 'Cove and strip lighting only looks effortless when the gypsum detail behind it is right. We size every channel for the LED profile, set the light line back from the edge so no hot spots show, and leave driver access where it can be reached.',
        ar: 'الإضاءة المخفية لا تبدو انسيابية إلا إذا كانت تفاصيل الجبس خلفها صحيحة. نحدّد مقاس كل قناة بحسب شريط الإضاءة، ونُبعد خط الضوء عن الحافة حتى لا تظهر بقع ساطعة، ونترك فتحة للمحوّل في مكان يسهل الوصول إليه.',
      },
      image: 'home-hero',
      points: [
        { en: 'Warm, neutral or tunable white options', ar: 'خيارات أبيض دافئ أو محايد أو قابل للتعديل' },
        { en: 'Dimmable circuits for living and majlis areas', ar: 'دوائر قابلة للتعتيم للمعيشة والمجالس' },
        { en: 'High-CRI LEDs for true colours', ar: 'إضاءة LED عالية تجسيد الألوان' },
      ],
    },
    faqs: [
      { q: { en: 'Which colour temperature should I choose?', ar: 'ما درجة لون الإضاءة التي أختارها؟' }, a: { en: 'As a rule, warm white (around 2700–3000K) for majlis, living rooms and bedrooms, and neutral white (around 4000K) for kitchens, bathrooms and offices. Tunable white lets you switch between them.', ar: 'كقاعدة عامة: أبيض دافئ (نحو 2700–3000 كلفن) للمجالس وغرف المعيشة والنوم، وأبيض محايد (نحو 4000 كلفن) للمطابخ والحمّامات والمكاتب، والأبيض القابل للتعديل يتيح التبديل بينهما.' } },
      { q: { en: 'Can you hang a heavy chandelier from a gypsum ceiling?', ar: 'هل يمكن تعليق ثريا ثقيلة في سقف جبس؟' }, a: { en: 'Not from the board itself. We fix a reinforced point back to the concrete slab during framing, so the chandelier is carried by the structure.', ar: 'ليس من اللوح نفسه. نثبّت نقطة مدعّمة في البلاطة الخرسانية أثناء تركيب الهيكل، فتُحمَل الثريا على الهيكل الإنشائي.' } },
      { q: { en: 'Do LED strips need maintenance?', ar: 'هل تحتاج شرائط LED إلى صيانة؟' }, a: { en: 'Quality strips last many years; drivers are the part most likely to need replacing, which is why we always leave them accessible.', ar: 'الشرائط الجيدة تدوم سنوات طويلة، والمحوّلات هي الأكثر احتمالًا للاستبدال، لذا نتركها دائمًا في مكان يسهل الوصول إليه.' } },
      { q: { en: 'Can I control the lights from my phone?', ar: 'هل يمكن التحكم بالإضاءة من الجوال؟' }, a: { en: 'Yes, with smart drivers or a lighting control system. We plan the wiring so you can add smart control now or later.', ar: 'نعم، عبر محوّلات ذكية أو نظام تحكم بالإضاءة. نخطّط التمديدات بحيث يمكن إضافة التحكم الذكي الآن أو لاحقًا.' } },
    ],
    related: [
      { slug: 'ceilings', reason: { en: 'Gypsum ceilings designed around the light', ar: 'أسقف جبس مصمّمة حول الإضاءة' } },
      { slug: 'specialty-ceilings', reason: { en: 'Backlit stretch and wood ceilings', ar: 'أسقف مشدودة مضاءة وأسقف خشبية' } },
      { slug: 'suspended-ceilings', reason: { en: 'LED panels for commercial grids', ar: 'ألواح LED للأسقف التجارية' } },
    ],
    meta: {
      title: { en: 'Ceiling Lighting Design in Riyadh — Cove, LED, Spots & Chandeliers', ar: 'تصميم إضاءة الأسقف بالرياض — إضاءة مخفية وLED وثريات' },
      description: {
        en: 'Cove and hidden lighting, recessed LED profiles, downlights, magnetic track, chandeliers and smart scenes built into your ceiling. Al Markaz Madinah, Riyadh.',
        ar: 'إضاءة مخفية وبروفايلات LED غائرة وسبوتات ومسارات مغناطيسية وثريات ومشاهد إضاءة ذكية مدمجة في سقفكم. المركز مدینہ، الرياض.',
      },
    },
    keywords: {
      en: ['cove lighting Riyadh', 'LED ceiling lighting', 'magnetic track light', 'chandelier installation Riyadh', 'hidden lighting'],
      ar: ['إضاءة مخفية بالرياض', 'إضاءة أسقف LED', 'تراك مغناطيسي', 'تركيب ثريات', 'إنارة أسقف جبس'],
    },
  },

  // ───────────────────────── WOOD, STRETCH & SPECIALTY ─────────────────────────
  {
    slug: 'specialty-ceilings',
    icon: 'Sparkles',
    title: { en: 'Wood, Stretch & Specialty Ceilings', ar: 'الأسقف الخشبية والمشدودة والمميزة' },
    short: {
      en: 'Timber slats and planks, stretch ceilings, geometric and carved designs, domes and sculpted feature ceilings.',
      ar: 'شرائح وألواح خشبية، أسقف مشدودة، تصاميم هندسية ومحفورة، قباب وأسقف منحوتة مميزة.',
    },
    headline: { en: 'Ceilings people look up for.', ar: 'أسقف تستحق أن ترفع رأسك إليها.' },
    intro: {
      en: 'Some rooms deserve more than a flat white plane. We build statement ceilings in Riyadh — warm timber, seamless stretch membranes, carved geometric patterns, domes and flowing sculpted forms — for homes, majlis, restaurants, hotels and showrooms.',
      ar: 'بعض الغرف تستحق أكثر من سطح أبيض مستوٍ. ننفّذ في الرياض أسقفًا لافتة: خشب دافئ، وأغشية مشدودة بلا فواصل، ونقوش هندسية محفورة، وقباب، وأشكال منحوتة انسيابية، للمنازل والمجالس والمطاعم والفنادق وصالات العرض.',
    },
    body: [
      {
        en: 'Every specialty ceiling starts with a drawing and a sample. You see the timber species, slat spacing, membrane finish or pattern scale before anything is ordered, so there are no surprises on the day it goes up.',
        ar: 'يبدأ كل سقف مميز برسم وعيّنة؛ ترون نوع الخشب والمسافات بين الشرائح ولمسة الغشاء أو مقياس النقش قبل طلب أي مادة، فلا مفاجآت يوم التركيب.',
      },
      {
        en: 'We combine materials where it makes sense — a timber slat field framed by gypsum, a backlit stretch panel inside a coffer, or a carved medallion lit by a hidden cove — and integrate lighting, AC grilles and speakers so the feature stays clean.',
        ar: 'نمزج الخامات حيث يناسب ذلك: حقل من الشرائح الخشبية بإطار جبسي، أو لوح مشدود مضاء داخل تجويف، أو ميدالية محفورة تضيئها إضاءة مخفية، مع دمج الإنارة وفتحات التكييف والسماعات ليبقى التصميم نظيفًا.',
      },
    ],
    hero: 'ceil-islamic-cove',
    heroVariant: 'split',
    layout: 'sticky',
    tone: 'cream',
    subsHeading: { en: 'Statement ceilings we create', ar: 'أسقف مميزة ننفّذها' },
    subs: [
      { title: { en: 'Timber slat ceilings', ar: 'أسقف الشرائح الخشبية' }, text: { en: 'Linear slats on acoustic felt for warmth, rhythm and softer sound.', ar: 'شرائح خطية على لبّاد صوتي تمنح الدفء والإيقاع وصوتًا أنعم.' } },
      { title: { en: 'Wood plank & panel ceilings', ar: 'أسقف الألواح الخشبية' }, text: { en: 'Tongue-and-groove planks and veneered panels for villas and lounges.', ar: 'ألواح معشّقة وألواح قشرة خشبية للفلل والصالات.' } },
      { title: { en: 'Decorative beams', ar: 'العوارض الديكورية' }, text: { en: 'Timber or timber-look beams for vaulted and rustic interiors.', ar: 'عوارض خشبية أو بمظهر خشبي للأسقف المائلة والتصاميم الريفية.' } },
      { title: { en: 'Stretch ceilings', ar: 'الأسقف المشدودة (Stretch)' }, text: { en: 'Seamless matte, satin or gloss membranes installed in a day, with no dust.', ar: 'أغشية مطفية أو ساتان أو لامعة بلا فواصل، تُركّب في يوم دون غبار.' } },
      { title: { en: 'Backlit & printed stretch', ar: 'أسقف مشدودة مضاءة ومطبوعة' }, text: { en: 'Translucent membranes lit from behind or printed with sky and patterns.', ar: 'أغشية شفافة مضاءة من الخلف أو مطبوعة بالسماء والنقوش.' } },
      { title: { en: 'Geometric & Islamic patterns', ar: 'النقوش الهندسية والإسلامية' }, text: { en: 'Interlacing stars and grids in GRG, MDF or timber, lit to show depth.', ar: 'نجوم وشبكات متشابكة من GRG أو MDF أو الخشب، مضاءة لإظهار العمق.' } },
      { title: { en: 'Domes & medallions', ar: 'القباب والميداليات' }, text: { en: 'Central domes and carved medallions for majlis, foyers and stairwells.', ar: 'قباب مركزية وميداليات محفورة للمجالس والمداخل وبيوت الدرج.' } },
      { title: { en: 'Sculpted & curved features', ar: 'تصاميم منحوتة ومنحنية' }, text: { en: 'Waves, ovals and organic openings formed in flexible board and GRG.', ar: 'أمواج وأشكال بيضاوية وفتحات عضوية تُشكَّل بألواح مرنة وGRG.' } },
      { title: { en: 'Calligraphy ceilings', ar: 'أسقف الخط العربي' }, text: { en: 'Arabic calligraphy cut or moulded into ceiling panels and friezes.', ar: 'خط عربي مقصوص أو مصبوب في ألواح السقف والأفاريز.' } },
      { title: { en: '3D textured panels', ar: 'ألواح ثلاثية الأبعاد' }, text: { en: 'Relief panels that catch grazing light for dramatic texture.', ar: 'ألواح بارزة تلتقط الضوء الجانبي لملمس لافت.' } },
      { title: { en: 'Mirror & metallic accents', ar: 'لمسات مرايا ومعادن' }, text: { en: 'Brass, gold-leaf and mirror inlays used with restraint.', ar: 'تطعيمات نحاسية وورق ذهب ومرايا باستخدام متوازن.' } },
      { title: { en: 'Restoration of ornate ceilings', ar: 'ترميم الأسقف المزخرفة' }, text: { en: 'Repairing and recasting damaged mouldings, coffers and medallions.', ar: 'إصلاح وإعادة صب الكرانيش والتجاويف والميداليات التالفة.' } },
    ],
    subsImages: ['ceil-wood-living', 'ceil-mudejar-wood', 'ceil-curved'],
    applications: [
      { title: { en: 'Villas & lounges', ar: 'الفلل والصالات' }, text: { en: 'Timber ceilings that bring warmth to large open spaces.', ar: 'أسقف خشبية تضفي الدفء على المساحات المفتوحة الكبيرة.' }, image: 'ceil-wood-living' },
      { title: { en: 'Majlis & foyers', ar: 'المجالس والمداخل' }, text: { en: 'Domes, medallions and geometric patterns that welcome guests.', ar: 'قباب وميداليات ونقوش هندسية ترحّب بالضيوف.' }, image: 'ceil-dome-calligraphy' },
      { title: { en: 'Restaurants & cafés', ar: 'المطاعم والمقاهي' }, text: { en: 'Slats and baffles that set the mood and control noise.', ar: 'شرائح وبافل تصنع الأجواء وتتحكم بالضوضاء.' }, image: 'ceil-lobby-slats' },
      { title: { en: 'Showrooms & hotels', ar: 'صالات العرض والفنادق' }, text: { en: 'Sculpted and backlit features that become the brand.', ar: 'تصاميم منحوتة ومضاءة تصبح جزءًا من الهوية.' }, image: 'ceil-sculpted' },
    ],
    benefits: [
      { title: { en: 'A true focal point', ar: 'نقطة جذب حقيقية' }, text: { en: 'The ceiling becomes the feature guests remember.', ar: 'يصبح السقف العنصر الذي يتذكره الضيوف.' } },
      { title: { en: 'Samples before you commit', ar: 'عيّنات قبل الاعتماد' }, text: { en: 'Timber, finishes and patterns approved on real samples.', ar: 'اعتماد الخشب واللمسات والنقوش على عيّنات حقيقية.' } },
      { title: { en: 'Clean integration', ar: 'دمج نظيف' }, text: { en: 'Lights, AC and speakers detailed into the design.', ar: 'الإنارة والتكييف والسماعات مدروسة ضمن التصميم.' } },
      { title: { en: 'Fast, clean install options', ar: 'خيارات تركيب سريعة ونظيفة' }, text: { en: 'Stretch ceilings go up with almost no dust or disruption.', ar: 'الأسقف المشدودة تُركّب دون غبار أو إزعاج يُذكر.' } },
    ],
    process: [
      { title: { en: 'Concept & references', ar: 'الفكرة والمراجع' }, text: { en: 'We discuss the look you want and share references and options.', ar: 'نناقش الطابع المطلوب ونعرض مراجع وخيارات.' } },
      { title: { en: 'Drawings & samples', ar: 'المخططات والعيّنات' }, text: { en: 'Detailed drawings plus physical samples for approval.', ar: 'مخططات تفصيلية مع عيّنات فعلية للاعتماد.' } },
      { title: { en: 'Fabrication', ar: 'التصنيع' }, text: { en: 'Slats, panels, membranes or moulds prepared to size.', ar: 'تجهيز الشرائح والألواح والأغشية أو القوالب بالمقاسات.' } },
      { title: { en: 'Installation & lighting', ar: 'التركيب والإضاءة' }, text: { en: 'Installed, lit, finished and handed over.', ar: 'التركيب والإضاءة والتشطيب ثم التسليم.' } },
    ],
    gallery: ['ceil-wood-living', 'ceil-mudejar-wood', 'ceil-dome-calligraphy', 'ceil-wood-curved', 'ceil-coffered-octagon', 'ceil-calligraphy', 'ceil-lobby-slats', 'ceil-wood-beams'],
    feature: {
      title: { en: 'Stretch ceilings in a day', ar: 'سقف مشدود في يوم واحد' },
      text: {
        en: 'A stretch ceiling is a thin membrane tensioned onto a perimeter profile. It covers cracked or uneven ceilings without demolition, can be printed or backlit, and is installed with almost no dust — ideal for lived-in homes and operating businesses.',
        ar: 'السقف المشدود غشاء رقيق يُشد على إطار محيطي، يغطّي الأسقف المتشققة أو غير المستوية دون هدم، ويمكن طباعته أو إضاءته من الخلف، ويُركّب دون غبار تقريبًا، ما يجعله مثاليًا للمنازل المسكونة والأعمال القائمة.',
      },
      image: 'ceil-curved',
      points: [
        { en: 'Matte, satin, gloss and translucent finishes', ar: 'لمسات مطفية وساتان ولامعة وشفافة' },
        { en: 'Backlit panels and printed designs', ar: 'ألواح مضاءة من الخلف وتصاميم مطبوعة' },
        { en: 'Spots, grilles and detectors fitted through the membrane', ar: 'تركيب السبوتات والفتحات والكواشف عبر الغشاء' },
      ],
    },
    faqs: [
      { q: { en: 'Is a wooden ceiling suitable for Riyadh’s climate?', ar: 'هل السقف الخشبي مناسب لمناخ الرياض؟' }, a: { en: 'Indoors, yes — with properly dried, sealed timber or engineered products and allowance for movement. We advise on species and finish for each room.', ar: 'في الداخل نعم، باستخدام خشب مجفّف ومعالج جيدًا أو منتجات هندسية مع مراعاة التمدد. ننصح بنوع الخشب والتشطيب المناسب لكل غرفة.' } },
      { q: { en: 'How long does a stretch ceiling last?', ar: 'كم يدوم السقف المشدود؟' }, a: { en: 'Quality membranes are designed to last many years without sagging or cracking, and can be cleaned with a soft damp cloth.', ar: 'الأغشية الجيدة مصمّمة لتدوم سنوات طويلة دون ترهّل أو تشقق، ويمكن تنظيفها بقطعة قماش ناعمة ورطبة.' } },
      { q: { en: 'Can you match a pattern from a photo?', ar: 'هل يمكن تنفيذ نقش من صورة؟' }, a: { en: 'Usually yes. Send us the reference and room size; we will redraw the pattern to suit your ceiling and confirm the material.', ar: 'غالبًا نعم. أرسلوا لنا الصورة ومقاس الغرفة، وسنعيد رسم النقش ليناسب سقفكم ونؤكد الخامة المناسبة.' } },
      { q: { en: 'Can specialty ceilings include AC and lighting?', ar: 'هل يمكن دمج التكييف والإضاءة في الأسقف المميزة؟' }, a: { en: 'Yes. We plan grilles, spots and access panels into the design so the ceiling stays clean and serviceable.', ar: 'نعم. نخطّط فتحات التكييف والسبوتات وفتحات الصيانة ضمن التصميم ليبقى السقف نظيفًا وقابلًا للصيانة.' } },
    ],
    related: [
      { slug: 'ceiling-lighting', reason: { en: 'Light that brings texture to life', ar: 'إضاءة تُبرز الملمس والتفاصيل' } },
      { slug: 'ceilings', reason: { en: 'Gypsum frames, coffers and cornices', ar: 'إطارات وتجاويف وكرانيش جبسية' } },
      { slug: 'suspended-ceilings', reason: { en: 'Baffle and acoustic systems for commercial spaces', ar: 'أنظمة بافل وصوتية للمساحات التجارية' } },
    ],
    meta: {
      title: { en: 'Wood, Stretch & Decorative Feature Ceilings in Riyadh', ar: 'أسقف خشبية ومشدودة ومميزة بالرياض' },
      description: {
        en: 'Timber slat and plank ceilings, stretch ceilings, geometric and Islamic pattern ceilings, domes, calligraphy and sculpted feature ceilings in Riyadh. Al Markaz Madinah.',
        ar: 'أسقف شرائح وألواح خشبية، أسقف مشدودة، أسقف بنقوش هندسية وإسلامية، قباب وخط عربي وأسقف منحوتة مميزة في الرياض. المركز مدینہ.',
      },
    },
    keywords: {
      en: ['wooden ceiling Riyadh', 'stretch ceiling Riyadh', 'islamic ceiling design', 'timber slat ceiling', 'dome ceiling'],
      ar: ['أسقف خشبية بالرياض', 'أسقف مشدودة', 'أسقف إسلامية', 'شرائح خشب للسقف', 'قباب جبس'],
    },
  },
];

export const serviceOrder = ['ceilings', 'specialty-ceilings', 'ceiling-lighting', 'suspended-ceilings'];


export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const totalSubServices = services.reduce((n, s) => n + s.subs.length, 0);
