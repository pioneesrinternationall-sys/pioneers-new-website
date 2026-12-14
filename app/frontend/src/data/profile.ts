/**
 * Content taken from the official company profile
 * ("Campany_profile_pioneers_Consulting.pdf") and the Greater Ma'an Municipality letter.
 */
import type { Bi } from './company';

export const profileUrl = '/downloads/Pioneers-Company-Profile.pdf';

export const foundation = {
  year: '2022',
  where: { en: 'Jordan and the United Kingdom', ar: 'الأردن والمملكة المتحدة' } as Bi,
  founder: { en: 'Dr. Wael Alkhatib', ar: 'د. وائل الخطيب' } as Bi,
  founderTitle: { en: 'Founder & CEO · Doctor of Business Administration', ar: 'المؤسس والرئيس التنفيذي · دكتوراه في إدارة الأعمال' } as Bi,
  founderYears: '30+',
};

export const slogan: Bi = {
  en: 'Strategic consulting with a global vision and local roots.',
  ar: 'استشارات استراتيجية برؤية عالمية وجذور محلية.',
};

export const companyStory = {
  company: {
    en: 'Pioneers International Thought for Business Consulting (Pioneers Consulting) was founded in 2022 in Jordan and the United Kingdom. Young in formal establishment, it is built on more than three decades of expertise in business consulting, management and quality assurance — created to fill a clear gap in the Arab and international market: consultancy that combines deep regional knowledge with adherence to globally recognised standards.',
    ar: 'تأسست رواد الفكر الدولية لاستشارات الأعمال عام 2022 في الأردن والمملكة المتحدة. ورغم حداثة تأسيسها الرسمي، فهي قائمة على أكثر من ثلاثة عقود من الخبرة في استشارات الأعمال والإدارة وضمان الجودة، وجاءت لتسد فجوة واضحة في السوق العربي والدولي: استشارات تجمع المعرفة العميقة بالمنطقة مع الالتزام بالمعايير المعترف بها عالمياً.',
  } as Bi,
  context: {
    en: 'As markets become more interconnected, regulation more complex and competition fiercer, organisations need partners who bring clarity, efficiency and strategic foresight. Pioneers serves businesses across the Middle East and Europe with a comprehensive suite of services that help them grow sustainably and build long-term resilience.',
    ar: 'مع ترابط الأسواق وتعقّد الأطر التنظيمية واشتداد المنافسة، تحتاج المؤسسات إلى شركاء يقدّمون الوضوح والكفاءة والاستشراف الاستراتيجي. وتخدم رواد الفكر الشركات في الشرق الأوسط وأوروبا بمجموعة متكاملة من الخدمات تساعدها على النمو المستدام وبناء المرونة على المدى الطويل.',
  } as Bi,
  story: {
    en: 'The story begins with the professional journey of our founder, Dr. Wael Alkhatib. With more than 30 years in business management and leadership, he has served as CEO of several companies and on boards of directors across the Arab world. His vision was a consultancy that goes beyond technical compliance — one that builds capacity, inspires transformation and enables clients to compete confidently at home and internationally.',
    ar: 'تبدأ قصتنا مع المسيرة المهنية لمؤسسنا الدكتور وائل الخطيب. فبخبرة تتجاوز 30 عاماً في إدارة الأعمال والقيادة، شغل منصب الرئيس التنفيذي لعدة شركات وعضوية مجالس إدارة في أنحاء العالم العربي. وكانت رؤيته شركة استشارات تتجاوز الامتثال الفني، لتبني القدرات وتُلهم التحوّل وتمكّن العملاء من المنافسة بثقة محلياً ودولياً.',
  } as Bi,
  reach: {
    en: 'The company quickly expanded into key regional markets — Iraq, Libya, Lebanon, Saudi Arabia, Palestine and Hungary — adapting solutions to different cultural, economic and regulatory environments while keeping the highest global standards.',
    ar: 'وسرعان ما توسعت الشركة إلى أسواق إقليمية رئيسية: العراق وليبيا ولبنان والسعودية وفلسطين والمجر، مع تكييف حلولها لبيئات ثقافية واقتصادية وتنظيمية مختلفة والمحافظة على أعلى المعايير العالمية.',
  } as Bi,
};

export const countries: Bi[] = [
  { en: 'Jordan', ar: 'الأردن' },
  { en: 'United Kingdom', ar: 'المملكة المتحدة' },
  { en: 'Saudi Arabia', ar: 'السعودية' },
  { en: 'Iraq', ar: 'العراق' },
  { en: 'Palestine', ar: 'فلسطين' },
  { en: 'Lebanon', ar: 'لبنان' },
  { en: 'Libya', ar: 'ليبيا' },
  { en: 'UAE', ar: 'الإمارات' },
  { en: 'Hungary', ar: 'المجر' },
];

export const vision: Bi = {
  en: 'To double business with half the impact — enabling organisations to achieve greater results while optimising resources.',
  ar: 'مضاعفة الأعمال بنصف الأثر، وتمكين المؤسسات من تحقيق نتائج أكبر مع الاستخدام الأمثل للموارد.',
};

export const mission: Bi = {
  en: 'To empower organisations across sectors to meet international standards of quality, safety and sustainability. We exist to bridge the gap between local potential and global opportunities, supporting clients through training, certification readiness and long-term advisory.',
  ar: 'تمكين المؤسسات في مختلف القطاعات من تحقيق المعايير الدولية للجودة والسلامة والاستدامة. وجودنا هدفه سد الفجوة بين الإمكانات المحلية والفرص العالمية، ودعم عملائنا عبر التدريب والجاهزية للشهادات والاستشارات طويلة الأمد.',
};

export const coreValues: { t: Bi; d: Bi }[] = [
  { t: { en: 'Be Kind', ar: 'كن لطيفاً' }, d: { en: 'Treat clients and colleagues with respect and empathy.', ar: 'نعامل العملاء والزملاء باحترام وتعاطف.' } },
  { t: { en: 'Do the Right Thing', ar: 'افعل الصواب' }, d: { en: 'Uphold integrity in every decision.', ar: 'نلتزم بالنزاهة في كل قرار.' } },
  { t: { en: 'Be Honest', ar: 'كن صادقاً' }, d: { en: 'Transparency in communication and operations.', ar: 'الشفافية في التواصل وفي العمل.' } },
  { t: { en: 'Keep Your Word', ar: 'أوفِ بوعدك' }, d: { en: 'Reliability and accountability as a core promise.', ar: 'الموثوقية والمساءلة وعد أساسي.' } },
  { t: { en: 'Be Smart', ar: 'كن ذكياً' }, d: { en: 'Apply knowledge and creativity to solve problems.', ar: 'نوظّف المعرفة والإبداع لحل المشكلات.' } },
  { t: { en: 'Make Things Better', ar: 'اجعل الأمور أفضل' }, d: { en: 'Continuously improve for clients, partners and communities.', ar: 'تحسين مستمر لعملائنا وشركائنا ومجتمعاتنا.' } },
];

export const timeline: { year: string; t: Bi }[] = [
  { year: '2022', t: { en: 'Official foundation in Jordan and the United Kingdom, with immediate expansion into Iraq, Libya, Lebanon, Saudi Arabia, Palestine and Hungary.', ar: 'التأسيس الرسمي في الأردن والمملكة المتحدة، والتوسع الفوري إلى العراق وليبيا ولبنان والسعودية وفلسطين والمجر.' } },
  { year: '2023', t: { en: 'Accreditation by the American Accreditation Association (AAA) and recognition as a Registered Training Provider by Exemplar Global.', ar: 'الاعتماد من الجمعية الأمريكية للاعتماد (AAA)، والاعتراف كمزوّد تدريب مسجّل لدى Exemplar Global.' } },
  { year: '2023', t: { en: 'First full year of certification work: 20 organisations supported to 27 management-system certificates.', ar: 'أول عام كامل من أعمال الشهادات: دعم 20 مؤسسة للحصول على 27 شهادة أنظمة إدارة.' } },
  { year: '2024', t: { en: 'Cooperation agreements with multiple ISO certification bodies accredited by the International Accreditation Forum (IAF), supporting market development, client coordination and certification readiness.', ar: 'توقيع اتفاقيات تعاون مع عدة جهات منح شهادات أيزو معتمدة من المنتدى الدولي للاعتماد (IAF)، لدعم تطوير السوق وتنسيق العملاء والجاهزية للشهادات.' } },
  { year: '2024', t: { en: 'ISO consultations delivered across sectors — ISO 9001, 21001, 22000, 45001, GMP, GLP and more — to clients across the Middle East.', ar: 'تقديم استشارات الأيزو لقطاعات متعددة: ISO 9001 و21001 و22000 و45001 وGMP وGLP وغيرها، لعملاء في أنحاء الشرق الأوسط.' } },
  { year: '2025', t: { en: 'Stronger regional presence, success stories showcased at international exhibitions, and expanded global partnerships including AEBA.', ar: 'تعزيز الحضور الإقليمي، وعرض قصص النجاح في معارض دولية، وتوسيع الشراكات العالمية ومنها AEBA.' } },
];

export const roadmap: { year: string; t: Bi; items: Bi[] }[] = [
  { year: '2026', t: { en: 'Service diversification & digital integration', ar: 'تنويع الخدمات والتكامل الرقمي' }, items: [
    { en: 'AI-driven auditing and digital compliance tools', ar: 'أدوات تدقيق وامتثال رقمية مدعومة بالذكاء الاصطناعي' },
    { en: 'Advanced e-learning platforms for the MENA region', ar: 'منصات تعلم إلكتروني متقدمة لمنطقة الشرق الأوسط وشمال أفريقيا' },
    { en: 'A regional innovation hub in Amman for quality and sustainability startups', ar: 'مركز ابتكار إقليمي في عمّان للشركات الناشئة في الجودة والاستدامة' },
  ] },
  { year: '2027', t: { en: 'Entry into new global markets', ar: 'دخول أسواق عالمية جديدة' }, items: [
    { en: 'North Africa (Egypt, Morocco, Tunisia) and Central Asia (Kazakhstan, Uzbekistan)', ar: 'شمال أفريقيا (مصر، المغرب، تونس) وآسيا الوسطى (كازاخستان، أوزبكستان)' },
    { en: 'Partnerships with international development agencies', ar: 'شراكات مع وكالات التنمية الدولية' },
  ] },
  { year: '2028', t: { en: 'Green and sustainable leadership', ar: 'الريادة الخضراء والمستدامة' }, items: [
    { en: 'Sustainability standards such as ISO 50001 and ISO 14064', ar: 'معايير الاستدامة مثل ISO 50001 وISO 14064' },
    { en: 'Programmes for renewable energy and circular-economy projects', ar: 'برامج لمشاريع الطاقة المتجددة والاقتصاد الدائري' },
  ] },
  { year: '2029', t: { en: 'Strategic alliances & thought leadership', ar: 'تحالفات استراتيجية وقيادة فكرية' }, items: [
    { en: 'Alliances with consulting firms and universities', ar: 'تحالفات مع شركات استشارية وجامعات' },
    { en: 'An International Business Excellence & Sustainability Forum in Jordan', ar: 'منتدى دولي للتميّز المؤسسي والاستدامة في الأردن' },
  ] },
  { year: '2030', t: { en: 'Global excellence & innovation hub', ar: 'مركز عالمي للتميّز والابتكار' }, items: [
    { en: 'A recognised global brand in ISO, sustainability and business consulting', ar: 'علامة عالمية معروفة في الأيزو والاستدامة واستشارات الأعمال' },
    { en: 'A digital ISO and compliance management platform', ar: 'منصة رقمية لإدارة الأيزو والامتثال' },
  ] },
];

export const methodology: { k: string; t: Bi; d: Bi }[] = [
  { k: 'P', t: { en: 'Plan', ar: 'خطّط' }, d: { en: 'Diagnose challenges, design solutions and set measurable goals.', ar: 'تشخيص التحديات وتصميم الحلول ووضع أهداف قابلة للقياس.' } },
  { k: 'D', t: { en: 'Do', ar: 'نفّذ' }, d: { en: 'Implement systems, train teams and launch pilot programmes.', ar: 'تطبيق الأنظمة وتدريب الفرق وإطلاق برامج تجريبية.' } },
  { k: 'C', t: { en: 'Check', ar: 'افحص' }, d: { en: 'Audit processes, evaluate outcomes and identify gaps.', ar: 'تدقيق العمليات وتقييم النتائج وتحديد الفجوات.' } },
  { k: 'A', t: { en: 'Act', ar: 'حسّن' }, d: { en: 'Correct deviations, institutionalise improvements and prepare to scale.', ar: 'تصحيح الانحرافات وترسيخ التحسينات والاستعداد للتوسع.' } },
];

export type Accreditation = { id: string; img: string; name: Bi; role: Bi; w: number; h: number };
export const accreditations: Accreditation[] = [
  { id: 'aaa-license', img: '/accreditations/aaa-license.webp', w: 958, h: 678, name: { en: 'American Accreditation Association (AAA)', ar: 'الجمعية الأمريكية للاعتماد (AAA)' }, role: { en: 'Licence certificate — providing accreditation credibility', ar: 'شهادة ترخيص، تمنح مصداقية الاعتماد' } },
  { id: 'aeba-membership', img: '/accreditations/aeba-membership.webp', w: 960, h: 679, name: { en: 'American Education Business Association (AEBA)', ar: 'الجمعية الأمريكية لتعليم الأعمال (AEBA)' }, role: { en: 'Licensed partner for the Middle East & North Africa (exclusive agent)', ar: 'شريك مرخّص للشرق الأوسط وشمال أفريقيا (وكيل حصري)' } },
  { id: 'exemplar-global', img: '/accreditations/exemplar-global.webp', w: 871, h: 606, name: { en: 'Exemplar Global', ar: 'Exemplar Global' }, role: { en: 'Registered / certified training provider', ar: 'مزوّد تدريب مسجّل ومعتمد' } },
  { id: 'tuv-qm-partner', img: '/accreditations/tuv-qm-partner.webp', w: 784, h: 997, name: { en: 'TUV for Quality Management', ar: 'TUV for Quality Management' }, role: { en: 'Exclusive Business Partner — MENA region', ar: 'شريك أعمال حصري لمنطقة الشرق الأوسط وشمال أفريقيا' } },
  { id: 'americo-authorization', img: '/accreditations/americo-authorization.webp', w: 768, h: 1061, name: { en: 'AMERICO Quality Standards Registech', ar: 'AMERICO Quality Standards Registech' }, role: { en: 'Authorised representative in Amman for promoting ISO management systems', ar: 'ممثل معتمد في عمّان لترويج أنظمة إدارة الأيزو' } },
  { id: 'ars-association', img: '/accreditations/ars-association.webp', w: 486, h: 673, name: { en: 'Ars Assessment Pvt Ltd', ar: 'Ars Assessment Pvt Ltd' }, role: { en: 'Certificate of association for ISO certification services', ar: 'شهادة شراكة لخدمات شهادات الأيزو' } },
  { id: 'ascert-authorization', img: '/accreditations/ascert-authorization.webp', w: 633, h: 1400, name: { en: 'ASCERT', ar: 'ASCERT' }, role: { en: 'Letter of authorisation', ar: 'خطاب تفويض' } },
  { id: 'qro-authorization', img: '/accreditations/qro-authorization.webp', w: 580, h: 478, name: { en: 'Quality Research Organization (QRO)', ar: 'Quality Research Organization (QRO)' }, role: { en: 'Sole authorisation letter', ar: 'خطاب تفويض حصري' } },
];

export const caseStudies: { client: Bi; country: Bi; challenge: Bi; solution: Bi; result: Bi; tags: string[] }[] = [
  {
    client: { en: 'LaCueva AquaPark', ar: 'لا كويفا أكوا بارك' }, country: { en: 'Jordan', ar: 'الأردن' }, tags: ['ISO 45001', 'ISO 9001', 'ISO 22000'],
    challenge: { en: 'Safety compliance in a large public entertainment facility.', ar: 'الامتثال لمتطلبات السلامة في منشأة ترفيهية عامة كبيرة.' },
    solution: { en: 'Implemented ISO 45001 for occupational health & safety, ISO 9001 for quality and ISO 22000 for food safety.', ar: 'تطبيق ISO 45001 للصحة والسلامة المهنية، وISO 9001 للجودة، وISO 22000 لسلامة الغذاء.' },
    result: { en: 'Enhanced safety systems, fewer incidents and international recognition.', ar: 'أنظمة سلامة أقوى، وحوادث أقل، واعتراف دولي.' },
  },
  {
    client: { en: 'Guba General Trading', ar: 'غوبا للتجارة العامة' }, country: { en: 'UAE', ar: 'الإمارات' }, tags: ['ISO 9001:2015'],
    challenge: { en: 'Difficulty meeting compliance requirements for export contracts.', ar: 'صعوبة تلبية متطلبات الامتثال لعقود التصدير.' },
    solution: { en: 'Guided the organisation through ISO 9001:2015 certification.', ar: 'مرافقة المؤسسة حتى الحصول على شهادة ISO 9001:2015.' },
    result: { en: 'New export opportunities and a stronger reputation in GCC markets.', ar: 'فرص تصدير جديدة وسمعة أقوى في أسواق الخليج.' },
  },
  {
    client: { en: 'Intaj Charity', ar: 'جمعية إنتاج الخيرية' }, country: { en: 'Jordan', ar: 'الأردن' }, tags: ['ISO 9001'],
    challenge: { en: 'Need for transparency and accountability to donors.', ar: 'الحاجة إلى الشفافية والمساءلة أمام المانحين.' },
    solution: { en: 'Implemented an ISO 9001 framework for organisational processes.', ar: 'تطبيق إطار ISO 9001 على العمليات المؤسسية.' },
    result: { en: 'Improved governance, donor trust and more funding opportunities.', ar: 'حوكمة أفضل، وثقة أكبر لدى المانحين، وفرص تمويل أكثر.' },
  },
  {
    client: { en: 'Menhaj Management Consulting', ar: 'منهاج للاستشارات الإدارية' }, country: { en: 'Jordan', ar: 'الأردن' }, tags: ['ISO 21001'],
    challenge: { en: 'Establishing credibility in the education consulting sector.', ar: 'بناء المصداقية في قطاع الاستشارات التعليمية.' },
    solution: { en: 'Supported the company in achieving ISO 21001 certification.', ar: 'دعم الشركة حتى الحصول على شهادة ISO 21001.' },
    result: { en: 'Greater market credibility and new partnerships.', ar: 'مصداقية أكبر في السوق وشراكات جديدة.' },
  },
  {
    client: { en: 'Hospital project', ar: 'مشروع مستشفى' }, country: { en: 'Saudi Arabia', ar: 'السعودية' }, tags: ['ISO 13485', 'HSE'],
    challenge: { en: 'Ensuring patient safety during a large hospital expansion.', ar: 'ضمان سلامة المرضى خلال توسعة كبيرة لمستشفى.' },
    solution: { en: 'Introduced ISO 13485 for medical devices and HSE frameworks.', ar: 'إدخال ISO 13485 للأجهزة الطبية وأطر الصحة والسلامة والبيئة.' },
    result: { en: 'Patient-safety goals achieved and international accreditation secured.', ar: 'تحقيق أهداف سلامة المرضى والحصول على اعتماد دولي.' },
  },
];

export const csr: Bi = {
  en: 'We are committed to corporate social responsibility and align our activities with the UN Sustainable Development Goals: community training programmes, governance support for non-profit organisations, green consulting practices, equipping young people with employable skills and helping organisations reduce their environmental footprint.',
  ar: 'نلتزم بالمسؤولية الاجتماعية ونوائم أنشطتنا مع أهداف الأمم المتحدة للتنمية المستدامة: برامج تدريب مجتمعية، ودعم المنظمات غير الربحية بأطر الحوكمة، وممارسات استشارية خضراء، وتأهيل الشباب بمهارات مطلوبة لسوق العمل، ومساعدة المؤسسات على تقليل بصمتها البيئية.',
};

export const insights: Bi[] = [
  { en: 'Rising demand for ESG reporting in both corporate and NGO sectors.', ar: 'طلب متزايد على تقارير الاستدامة ESG في قطاع الشركات والمنظمات غير الحكومية.' },
  { en: 'Increased adoption of digital platforms for compliance and audit management.', ar: 'تبنٍّ متزايد للمنصات الرقمية في إدارة الامتثال والتدقيق.' },
  { en: 'Greater emphasis on ISO 21001 in education as remote and blended learning grow.', ar: 'اهتمام أكبر بمعيار ISO 21001 في التعليم مع نمو التعليم عن بُعد والمدمج.' },
  { en: 'Expanding ISO 13485 adoption in healthcare.', ar: 'توسّع تبنّي ISO 13485 في قطاع الرعاية الصحية.' },
];

export const promise: Bi = {
  en: 'We stand beside our clients every step of the way — from the first diagnostic to certification and beyond — delivering impactful, sustainable, globally recognised consulting, and building partnerships that last.',
  ar: 'نقف إلى جانب عملائنا في كل خطوة، من التشخيص الأول حتى الشهادة وما بعدها، ونقدّم استشارات مؤثرة ومستدامة ومعترفاً بها عالمياً، ونبني شراكات تدوم.',
};

export const disclaimer: Bi = {
  en: 'Pioneers International for Business Consulting does not issue ISO management system certificates. All ISO certificates are issued exclusively by independent accredited certification bodies. Pioneers operates as an independent consulting and market-development firm and keeps advisory services strictly separate from certification activities, in line with ISO/IEC 17021-1 principles.',
  ar: 'لا تُصدر رواد الفكر الدولية لاستشارات الأعمال شهادات أنظمة إدارة الأيزو؛ إذ تصدر جميع الشهادات حصرياً عن جهات منح مستقلة ومعتمدة. وتعمل الشركة كجهة استشارية وتطوير أسواق مستقلة، وتحافظ على فصل صارم بين الخدمات الاستشارية وأنشطة منح الشهادات، بما يتوافق مع مبادئ ISO/IEC 17021-1.',
};

export const thanksLetter = {
  img: '/letters/greater-maan-municipality-thanks.webp',
  w: 1202,
  h: 1700,
  from: { en: "Greater Ma'an Municipality", ar: 'بلدية معان الكبرى' } as Bi,
  logo: 'greater-maan-municipality',
  quote: {
    ar: 'تتقدم بلدية معان الكبرى بالشكر الجزيل لتقديمكم الخدمات الاستشارية مما كان له الأثر في تطوير أداء البلدية والارتقاء بجودة الخدمات المقدمة.',
    en: "Greater Ma'an Municipality extends its sincere thanks for the consulting services you provided, which contributed to developing the municipality’s performance and raising the quality of its services.",
  } as Bi,
  signer: { en: 'Asem Mousa Al-Nahar — Deputy Governor of Ma’an, Head of the Greater Ma’an Municipality Committee', ar: 'عاصم موسى النهار، نائب محافظ معان، رئيس لجنة بلدية معان الكبرى' } as Bi,
};
