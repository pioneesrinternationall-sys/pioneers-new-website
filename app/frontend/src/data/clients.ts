/**
 * Client logos shown in the animated "Trusted by" marquee.
 *
 * To add a new client:
 *   1. Put the logo in  public/clients/<slug>.webp  (or .png / .jpg — then set `file`).
 *      Best results: white background, logo trimmed, about 500×250 px.
 *   2. Add one line below. Use `bg` only if the logo has a coloured/dark background.
 */
export interface Client {
  slug: string;
  en: string;
  ar: string;
  /** Background colour of the logo tile, for logos that are not on white. */
  bg?: string;
  /** Override the file name inside public/clients (defaults to `<slug>.webp`). */
  file?: string;
}

export const clients: Client[] = [
  { slug: 'hsmc', en: 'HSMC', ar: 'HSMC' },
  { slug: 'badr-aljanoub', en: 'Badr Al-Janoub Logistics', ar: 'بدر الجنوب للخدمات اللوجستية' },
  { slug: 'arab-episcopal-school', en: 'Arab Episcopal School', ar: 'المدرسة الأسقفية العربية' },
  { slug: 'brega', en: 'Brega Public Health Consultancy', ar: 'بريجا للاستشارات الصحية' },
  { slug: 'greater-maan-municipality', en: 'Greater Ma\'an Municipality', ar: 'بلدية معان الكبرى' },
  { slug: 'amad-medical-center', en: 'Amad Medical Center', ar: 'مركز أمد الطبي', bg: '#22211d' },
  { slug: 'ccs', en: 'Credible Consulting Services', ar: 'المصداقية للخدمات الاستشارية' },
  { slug: 'legacy-international-school', en: 'Legacy International School', ar: 'مدرسة ليغاسي الدولية', bg: '#051433' },
  { slug: 'aqaba-gate-logistic', en: 'Aqaba Gate Logistic', ar: 'بوابة العقبة للخدمات اللوجستية' },
  { slug: 'tcf', en: 'Technic for Compound Fertilizers', ar: 'التقنية للأسمدة المركبة' },
  { slug: 'noor-alfalaq', en: 'Noor AlFalaq Co.', ar: 'شركة نور الفلق' },
  { slug: 'alsaha', en: 'Alsaha for Electrical Systems', ar: 'الساحة للأنظمة الكهربائية' },
  { slug: 'blueray', en: 'BlueRay Web Solutions', ar: 'بلوراي لحلول الويب' },
  { slug: 'alhaffer-contracting', en: 'AlHaffer Contracting', ar: 'الحفر للمقاولات الإنشائية' },
  { slug: 'tahhan-bushnaq', en: 'Tahhan & Bushnaq', ar: 'طحان وبشناق' },
  { slug: 'treasury', en: 'Treasury Conferences & Events', ar: 'الخزنة لتنظيم المؤتمرات والمعارض' },
  { slug: 'rawdat-alakhyar', en: 'Rawdat Al-Akhyar Islamic School', ar: 'روضة الأخيار الإسلامية' },
  { slug: 'almuawen-alawal', en: 'Al-Muawen Al-Awal Logistics', ar: 'المعاون الأول للخدمات اللوجستية' },
  { slug: 'megaverse', en: 'MEGAverse', ar: 'ميغافيرس' },
  { slug: 'or-logistics', en: 'OR for Logistics Services', ar: 'أو آر للخدمات اللوجستية' },
  { slug: 'first-start', en: 'First Start Business Solutions', ar: 'فيرست ستارت لحلول الأعمال' },
  { slug: 'alyoum-poultry', en: 'Al-Youm Poultry', ar: 'دجاج اليوم' },
  { slug: 'hayat-amman-poultry', en: 'Hayat Amman Poultry', ar: 'دجاج حياة عمان' },
  { slug: 'raseel-poultry', en: 'Raseel Poultry', ar: 'دجاج رسيل' },
  { slug: 'normal-poultry', en: 'Normal Poultry', ar: 'دجاج نورمال' },
  { slug: 'alwaha', en: 'Al Waha International', ar: 'مقهى الواحة الدولي' },
  { slug: 'iris', en: 'IRIS Kitchens & Decorations', ar: 'آيرس للمطابخ والديكور' },
  { slug: 'edara-academy', en: 'Edara Academy', ar: 'أكاديمية إدارة' },
  { slug: 'tabarak', en: 'Tabarak Agriculture', ar: 'مؤسسة تبارك للزراعة' },
  { slug: 'panorama-press', en: 'Panorama Printing Press', ar: 'مطابع بانوراما' },
  { slug: 'creative-planning', en: 'Creative Planning', ar: 'التخطيط الإبداعي' },
  { slug: 'medline', en: 'Medline Medical Supplies', ar: 'ميدلاين للمستلزمات الطبية' },
  { slug: 'jopro', en: 'JOPRO Facility Management', ar: 'جوبرو لإدارة المرافق' },
  { slug: 'la-cueva', en: 'La Cueva Aqua Park', ar: 'لا كويفا أكوا بارك' },
  { slug: 'optimum-engine', en: 'Optimum Engine', ar: 'أوبتيموم إنجن' },
  { slug: 'rosary-school', en: 'Rosary School Jabal Amman', ar: 'مدرسة راهبات الوردية - جبل عمان' },
  { slug: 'asas-plast', en: 'ASAS Plast', ar: 'أساس بلاست' },
  { slug: 'spartacus', en: 'Spartacus', ar: 'سبارتاكوس' },
  { slug: 'bright', en: 'Bright', ar: 'برايت', bg: '#ffba4d' },
  { slug: 'aljabal-solar', en: 'Al Jabal Solar Company', ar: 'شركة الجبل للطاقة الشمسية' },
  { slug: 'alhazem', en: 'Al Hazem Agricultural Est.', ar: 'مؤسسة الحازم الزراعية' },
  { slug: 'alraedon', en: 'Alraedon Agricultural Fertilizers', ar: 'الرائدون للأسمدة الزراعية' },
  { slug: 'alsafwa', en: 'Alsafwa Agricultural Fertilizers', ar: 'الصفوة للأسمدة الزراعية' },
  { slug: 'first-specialized-factory', en: 'First Specialized Factory for Agricultural Chemicals', ar: 'المصنع المتخصص الأول للكيماويات الزراعية' },
  { slug: 'barriyat-altal', en: 'Barriyat Al-Tal', ar: 'برية التل' },
  { slug: 'alamedah', en: 'Alamedah Agricultural Fertilizers', ar: 'الأعمدة للأسمدة الزراعية' },
  { slug: 'altuba-catering', en: 'Altuba Catering Services', ar: 'الطوبة لإعداد الأطعمة' },
  { slug: 'emcc', en: 'EMCC Engineering Management Consulting', ar: 'EMCC للاستشارات الهندسية' },
  { slug: 'qasr-alhadla', en: 'Qasr Al-Hadla Food Products Factory', ar: 'مصنع قصر الهدلة للمنتجات الغذائية' },
  { slug: 'alarabia-company', en: 'Alarabia Company', ar: 'الشركة العربية للمشاريع والخدمات النفطية' },
];

export const clientLogoSrc = (c: Client) => `/clients/${c.file ?? `${c.slug}.webp`}`;

/** Industry groupings for the Our Clients page (slugs from the list above). */
export const clientSectors: { id: string; en: string; ar: string; slugs: string[] }[] = [
  { id: 'industry', en: 'Industry, Agriculture & Manufacturing', ar: 'الصناعة والزراعة والتصنيع', slugs: ['tcf', 'alhazem', 'alraedon', 'alsafwa', 'alamedah', 'first-specialized-factory', 'tabarak', 'asas-plast', 'panorama-press', 'optimum-engine'] },
  { id: 'food', en: 'Food, Hospitality & Retail', ar: 'الأغذية والضيافة والتجزئة', slugs: ['qasr-alhadla', 'alyoum-poultry', 'hayat-amman-poultry', 'raseel-poultry', 'normal-poultry', 'altuba-catering', 'alwaha', 'barriyat-altal', 'la-cueva', 'treasury'] },
  { id: 'education', en: 'Education & Training', ar: 'التعليم والتدريب', slugs: ['arab-episcopal-school', 'legacy-international-school', 'rosary-school', 'rawdat-alakhyar', 'edara-academy'] },
  { id: 'healthcare', en: 'Healthcare', ar: 'الرعاية الصحية', slugs: ['amad-medical-center', 'brega', 'medline'] },
  { id: 'construction', en: 'Contracting, Engineering & Energy', ar: 'المقاولات والهندسة والطاقة', slugs: ['alhaffer-contracting', 'alsaha', 'aljabal-solar', 'emcc', 'alarabia-company', 'jopro', 'hsmc', 'iris'] },
  { id: 'logistics', en: 'Logistics & Transport', ar: 'اللوجستيات والنقل', slugs: ['badr-aljanoub', 'aqaba-gate-logistic', 'almuawen-alawal', 'or-logistics'] },
  { id: 'business', en: 'Business, Technology & Services', ar: 'الأعمال والتقنية والخدمات', slugs: ['ccs', 'blueray', 'megaverse', 'first-start', 'creative-planning', 'spartacus', 'bright', 'noor-alfalaq', 'tahhan-bushnaq'] },
  { id: 'government', en: 'Government & Municipalities', ar: 'الحكومة والبلديات', slugs: ['greater-maan-municipality'] },
];
