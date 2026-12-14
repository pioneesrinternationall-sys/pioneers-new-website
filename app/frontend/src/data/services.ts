import type { LucideIcon } from 'lucide-react';
import {
  Boxes,
  Target,
  School,
  PenTool,
  Smartphone,
  Search,
  ScanSearch,
  FileText,
  ClipboardList,
  Wrench,
  ClipboardCheck,
  Handshake,
  Award,
  Briefcase,
  FolderKanban,
  Calculator,
  Landmark,
  Leaf,
  UserPlus,
  Wind,
  Store,
  Repeat,
  Presentation,
  LineChart,
  Compass,
  BrainCircuit,
} from 'lucide-react';
import type { Bi } from './company';
export type { Bi } from './company';
export { L } from './company';

/* ───────────── Division A — Business Consulting & ISO Management Systems ───────────── */

export interface IsoStandard {
  id: string;
  code: string;
  name: Bi;
  desc: Bi;
}

export const isoStandards: IsoStandard[] = [
  {
    id: 'iso-9001',
    code: 'ISO 9001',
    name: { en: 'Quality Management Systems', ar: 'أنظمة إدارة الجودة' },
    desc: {
      en: 'Consistent processes, satisfied customers and a culture of continual improvement.',
      ar: 'عمليات منضبطة، وعملاء راضون، وثقافة تحسين مستمر.',
    },
  },
  {
    id: 'iso-14001',
    code: 'ISO 14001',
    name: { en: 'Environmental Management Systems', ar: 'أنظمة الإدارة البيئية' },
    desc: {
      en: 'Control environmental aspects, meet legal obligations and reduce your footprint.',
      ar: 'ضبط الجوانب البيئية، والوفاء بالمتطلبات القانونية، وتقليل الأثر البيئي.',
    },
  },
  {
    id: 'iso-45001',
    code: 'ISO 45001',
    name: { en: 'Occupational Health & Safety', ar: 'الصحة والسلامة المهنية' },
    desc: {
      en: 'Identify hazards, prevent incidents and protect the people who keep you running.',
      ar: 'تحديد المخاطر، ومنع الحوادث، وحماية الأشخاص الذين يديرون عملك.',
    },
  },
  {
    id: 'iso-22000',
    code: 'ISO 22000',
    name: { en: 'Food Safety Management Systems', ar: 'أنظمة إدارة سلامة الغذاء' },
    desc: {
      en: 'Food safety controls across the chain, from raw materials to the customer.',
      ar: 'ضوابط سلامة الغذاء عبر السلسلة كاملة، من المواد الخام حتى المستهلك.',
    },
  },
  {
    id: 'iso-21001',
    code: 'ISO 21001',
    name: { en: 'Educational Organizations Management Systems', ar: 'أنظمة إدارة المؤسسات التعليمية' },
    desc: {
      en: 'A learner-focused management system for schools, academies and training providers.',
      ar: 'نظام إدارة يتمحور حول المتعلم للمدارس والأكاديميات ومقدّمي التعليم.',
    },
  },
  {
    id: 'iso-27001',
    code: 'ISO 27001',
    name: { en: 'Information Security Management Systems', ar: 'أنظمة إدارة أمن المعلومات' },
    desc: {
      en: 'Protect information assets with risk-based security controls.',
      ar: 'حماية أصول المعلومات بضوابط أمنية مبنية على تقييم المخاطر.',
    },
  },
  {
    id: 'iso-50001',
    code: 'ISO 50001',
    name: { en: 'Energy Management Systems', ar: 'أنظمة إدارة الطاقة' },
    desc: {
      en: 'Measure, manage and reduce energy consumption systematically.',
      ar: 'قياس استهلاك الطاقة وإدارته وخفضه بشكل منهجي.',
    },
  },
  {
    id: 'iso-41001',
    code: 'ISO 41001',
    name: { en: 'Facility Management Systems', ar: 'أنظمة إدارة المرافق' },
    desc: {
      en: 'Well-run facilities that support the core business efficiently.',
      ar: 'مرافق تُدار باحتراف وتدعم النشاط الأساسي بكفاءة.',
    },
  },
  {
    id: 'haccp-gmp',
    code: 'HACCP & GMP',
    name: { en: 'Food Hygiene & Good Manufacturing Practice', ar: 'تحليل المخاطر وممارسات التصنيع الجيد' },
    desc: {
      en: 'Hazard analysis and manufacturing practices for food and production facilities.',
      ar: 'تحليل المخاطر وممارسات التصنيع الجيد لمنشآت الغذاء والإنتاج.',
    },
  },
  {
    id: 'glp',
    code: 'GLP',
    name: { en: 'Good Laboratory Practice', ar: 'ممارسات المختبرات الجيدة' },
    desc: {
      en: 'Quality principles for laboratories, ensuring reliable, traceable and reproducible results.',
      ar: 'مبادئ جودة للمختبرات تضمن نتائج موثوقة وقابلة للتتبع والتكرار.',
    },
  },
  {
    id: 'other-standards',
    code: '+',
    name: { en: 'Other International Standards', ar: 'معايير دولية أخرى' },
    desc: {
      en: 'Further management standards and schemes relevant to your sector — ask our team.',
      ar: 'معايير ومخططات إدارية أخرى ذات صلة بقطاعك، تواصل مع فريقنا.',
    },
  },
];

/** Further standards supported (from the company profile and client certificates). */
export const moreStandards: { code: string; name: Bi }[] = [
  { code: 'ISO 13485', name: { en: 'Medical devices quality management', ar: 'إدارة جودة الأجهزة الطبية' } },
  { code: 'ISO 31000', name: { en: 'Risk management', ar: 'إدارة المخاطر' } },
  { code: 'ISO 22301', name: { en: 'Business continuity management', ar: 'إدارة استمرارية الأعمال' } },
  { code: 'ISO 20000-1', name: { en: 'IT service management', ar: 'إدارة خدمات تقنية المعلومات' } },
  { code: 'ISO 28000', name: { en: 'Supply chain security management', ar: 'إدارة أمن سلسلة التوريد' } },
  { code: 'ISO 21500', name: { en: 'Project management guidance', ar: 'إرشادات إدارة المشاريع' } },
  { code: 'ISO 10006', name: { en: 'Quality management in projects', ar: 'إدارة الجودة في المشاريع' } },
  { code: 'ISO 26000', name: { en: 'Social responsibility guidance', ar: 'إرشادات المسؤولية الاجتماعية' } },
];

export interface Step {
  icon: LucideIcon;
  title: Bi;
  desc: Bi;
}

export const isoProcess: Step[] = [
  {
    icon: Search,
    title: { en: 'Initial Assessment', ar: 'التقييم الأولي' },
    desc: { en: 'We understand your organisation, scope, sites and objectives.', ar: 'نتعرّف على مؤسستك ونطاق العمل والمواقع والأهداف.' },
  },
  {
    icon: ScanSearch,
    title: { en: 'Gap Analysis', ar: 'تحليل الفجوات' },
    desc: { en: 'Current practice is measured against every requirement of the standard.', ar: 'نقيس الممارسات الحالية مقابل كل متطلبات المعيار.' },
  },
  {
    icon: FileText,
    title: { en: 'Documentation Development', ar: 'إعداد التوثيق' },
    desc: { en: 'Manuals and system documents written around how you actually work.', ar: 'أدلة ووثائق النظام مكتوبة حول طريقة عملك الفعلية.' },
  },
  {
    icon: ClipboardList,
    title: { en: 'Policies, Procedures & Forms', ar: 'السياسات والإجراءات والنماذج' },
    desc: { en: 'Clear, usable policies, procedures and records for every process.', ar: 'سياسات وإجراءات وسجلات واضحة وقابلة للاستخدام لكل عملية.' },
  },
  {
    icon: Wrench,
    title: { en: 'Implementation Support', ar: 'دعم التطبيق' },
    desc: { en: 'Our consultants work alongside your team until the system runs day to day.', ar: 'يعمل مستشارونا مع فريقك حتى يصبح النظام جزءاً من العمل اليومي.' },
  },
  {
    icon: ClipboardCheck,
    title: { en: 'Internal Audit', ar: 'التدقيق الداخلي' },
    desc: { en: 'A full internal audit and management review to confirm readiness.', ar: 'تدقيق داخلي ومراجعة إدارية شاملة للتأكد من الجاهزية.' },
  },
  {
    icon: Handshake,
    title: { en: 'External Audit Coordination', ar: 'تنسيق التدقيق الخارجي' },
    desc: { en: 'We coordinate with our certification-body partners and support you through the audit.', ar: 'ننسّق مع جهات المنح الشريكة ونرافقك خلال التدقيق.' },
  },
  {
    icon: Award,
    title: { en: 'Certification & Follow-up', ar: 'الحصول على الشهادة والمتابعة' },
    desc: { en: 'Certificate handover, then surveillance-audit support to keep it valid.', ar: 'تسليم الشهادة، ثم دعم تدقيقات المراقبة للحفاظ على سريانها.' },
  },
];


/* ───────────── Division A (continued) — Business consulting services ───────────── */

export interface ConsultingService {
  id: string;
  icon: LucideIcon;
  title: Bi;
  desc: Bi;
  features: { en: string[]; ar: string[] };
}

export const consultingServices: ConsultingService[] = [
  {
    id: 'strategic-consulting',
    icon: Compass,
    title: { en: 'Strategic Consulting Solutions', ar: 'الحلول الاستشارية الاستراتيجية' },
    desc: {
      en: 'Advisory tailored to each client: organisational design, operational efficiency and market-entry strategy.',
      ar: 'استشارات مصممة لكل عميل: التصميم التنظيمي، والكفاءة التشغيلية، واستراتيجيات دخول الأسواق.',
    },
    features: {
      en: ['Organisational design & restructuring', 'Operational efficiency (PDCA & Lean Six Sigma)', 'Market-entry and export-readiness strategy', 'Strategic planning'],
      ar: ['التصميم التنظيمي وإعادة الهيكلة', 'الكفاءة التشغيلية (PDCA ولين سيكس سيجما)', 'استراتيجيات دخول الأسواق والجاهزية للتصدير', 'التخطيط الاستراتيجي'],
    },
  },
  {
    id: 'financial-engineering',
    icon: LineChart,
    title: { en: 'Financial Engineering & Verification', ar: 'الهندسة المالية والتحقق' },
    desc: {
      en: 'Advanced financial analysis, audit verification and portfolio optimisation — including compliance reporting that builds investor confidence.',
      ar: 'تحليل مالي متقدم، وتحقق من نتائج التدقيق، وتحسين المحافظ، مع تقارير امتثال تعزز ثقة المستثمرين.',
    },
    features: {
      en: ['Advanced financial analysis', 'Audit verification', 'Portfolio optimisation strategies', 'Compliance reporting for investors'],
      ar: ['التحليل المالي المتقدم', 'التحقق من التدقيق', 'استراتيجيات تحسين المحافظ', 'تقارير الامتثال للمستثمرين'],
    },
  },
  {
    id: 'administrative-financial',
    icon: Briefcase,
    title: { en: 'Administrative & Financial Consulting', ar: 'الاستشارات الإدارية والمالية' },
    desc: {
      en: 'Organisational structures, policies and financial controls that make a business easier to run and easier to grow.',
      ar: 'هياكل تنظيمية وسياسات وضوابط مالية تجعل إدارة العمل أسهل ونموّه أسرع.',
    },
    features: {
      en: ['Organisational structure & job descriptions', 'Policies & procedures manuals', 'Financial controls & reporting', 'Cost and performance review'],
      ar: ['الهيكل التنظيمي والوصف الوظيفي', 'أدلة السياسات والإجراءات', 'الضوابط والتقارير المالية', 'مراجعة التكاليف والأداء'],
    },
  },
  {
    id: 'project-management',
    icon: FolderKanban,
    title: { en: 'Project Management & Consulting', ar: 'إدارة المشاريع واستشاراتها' },
    desc: {
      en: 'Planning, governance and follow-up that keep projects on scope, on time and on budget.',
      ar: 'تخطيط وحوكمة ومتابعة تُبقي المشاريع ضمن النطاق والوقت والميزانية.',
    },
    features: {
      en: ['Project planning & scheduling', 'Project management office (PMO) setup', 'Progress monitoring & reporting', 'Risk and change control'],
      ar: ['تخطيط المشاريع وجدولتها', 'تأسيس مكتب إدارة المشاريع', 'متابعة الإنجاز وإعداد التقارير', 'ضبط المخاطر والتغيير'],
    },
  },
  {
    id: 'market-research',
    icon: Search,
    title: { en: 'Market Research Studies', ar: 'دراسات أبحاث السوق' },
    desc: {
      en: 'Reliable information on customers, competitors and demand — so decisions rest on evidence, not assumptions.',
      ar: 'معلومات موثوقة عن العملاء والمنافسين والطلب، لتُبنى القرارات على الأدلة لا الافتراضات.',
    },
    features: {
      en: ['Market size & demand analysis', 'Competitor analysis', 'Customer surveys', 'Market entry recommendations'],
      ar: ['تحليل حجم السوق والطلب', 'تحليل المنافسين', 'استبيانات العملاء', 'توصيات دخول السوق'],
    },
  },
  {
    id: 'feasibility-studies',
    icon: Calculator,
    title: { en: 'Economic Feasibility Studies', ar: 'دراسات الجدوى الاقتصادية' },
    desc: {
      en: 'Market, technical and financial feasibility for new projects and expansions, ready for investors and lenders.',
      ar: 'جدوى سوقية وفنية ومالية للمشاريع الجديدة والتوسعات، جاهزة للمستثمرين وجهات التمويل.',
    },
    features: {
      en: ['Market feasibility', 'Technical feasibility', 'Financial projections & return analysis', 'Investor-ready study reports'],
      ar: ['الجدوى السوقية', 'الجدوى الفنية', 'التوقعات المالية وتحليل العائد', 'تقارير دراسة جاهزة للمستثمرين'],
    },
  },
  {
    id: 'governance-risk',
    icon: Landmark,
    title: { en: 'Compliance, Governance & Risk Management', ar: 'الامتثال والحوكمة وإدارة المخاطر' },
    desc: {
      en: 'Practical governance frameworks, compliance programmes and risk management that earn the trust of boards and regulators.',
      ar: 'أطر حوكمة عملية وبرامج امتثال وإدارة مخاطر تكسب ثقة مجالس الإدارة والجهات الرقابية.',
    },
    features: {
      en: ['Governance framework design', 'Enterprise risk management (ISO 31000)', 'Regulatory compliance programmes', 'Anti-money laundering (AML) & risk monitoring systems', 'Board effectiveness reviews', 'Policy development'],
      ar: ['تصميم أطر الحوكمة', 'إدارة المخاطر المؤسسية (ISO 31000)', 'برامج الامتثال التنظيمي', 'أنظمة مكافحة غسل الأموال ومراقبة المخاطر', 'تقييم فعالية مجالس الإدارة', 'تطوير السياسات'],
    },
  },
  {
    id: 'esg',
    icon: Leaf,
    title: { en: 'ESG & Sustainability Advisory', ar: 'استشارات الاستدامة ESG' },
    desc: {
      en: 'Sustainability strategy and reporting aligned with global frameworks and stakeholder expectations.',
      ar: 'استراتيجية استدامة وتقارير متوافقة مع الأطر العالمية وتوقعات أصحاب المصلحة.',
    },
    features: {
      en: ['ESG strategy development', 'Environmental & social impact assessments', 'Materiality assessment', 'Sustainability reporting (GRI / SASB)', 'Carbon footprint analysis', 'Stakeholder engagement', 'ESG rating improvement'],
      ar: ['تطوير استراتيجية ESG', 'تقييم الأثر البيئي والاجتماعي', 'تقييم الأهمية النسبية', 'تقارير الاستدامة (GRI / SASB)', 'تحليل البصمة الكربونية', 'إشراك أصحاب المصلحة', 'تحسين تصنيف ESG'],
    },
  },
  {
    id: 'indoor-environment',
    icon: Wind,
    title: { en: 'Indoor Environment Measurements', ar: 'قياسات بيئة العمل الداخلية' },
    desc: {
      en: 'Workplace environment measurements that support occupational health & safety and environmental compliance.',
      ar: 'قياسات لبيئة العمل الداخلية تدعم متطلبات الصحة والسلامة المهنية والامتثال البيئي.',
    },
    features: {
      en: ['Workplace environment assessment', 'Measurement reports', 'Support for ISO 45001 & ISO 14001', 'Improvement recommendations'],
      ar: ['تقييم بيئة العمل', 'تقارير القياس', 'دعم متطلبات ISO 45001 وISO 14001', 'توصيات التحسين'],
    },
  },
  {
    id: 'recruitment',
    icon: UserPlus,
    title: { en: 'Professional Recruitment', ar: 'التوظيف الاحترافي' },
    desc: {
      en: 'Finding and selecting the right people for key roles, matched to your structure and culture.',
      ar: 'استقطاب واختيار الكفاءات المناسبة للوظائف الأساسية بما يناسب هيكلك وثقافتك.',
    },
    features: {
      en: ['Role profiling', 'Candidate sourcing & screening', 'Interview support', 'Shortlist & placement'],
      ar: ['تحديد متطلبات الوظيفة', 'استقطاب المرشحين وفرزهم', 'دعم المقابلات', 'القائمة المختصرة والتعيين'],
    },
  },
  {
    id: 'training',
    icon: Presentation,
    title: { en: 'Training & Capability Building', ar: 'التدريب وبناء القدرات' },
    desc: {
      en: 'Programmes for client teams that make management systems work — plus integrated training materials for trainers and consultants.',
      ar: 'برامج لفرق العملاء تجعل أنظمة الإدارة تعمل فعلاً، إضافة إلى مواد تدريبية متكاملة للمدربين والمستشارين.',
    },
    features: {
      en: ['Leadership development', 'Technical workshops', 'ISO awareness & internal auditor programmes', 'Custom in-house programmes', 'E-learning support', 'Integrated training materials (PowerPoint)'],
      ar: ['تطوير القيادات', 'ورش عمل فنية', 'برامج التوعية بالأيزو والتدقيق الداخلي', 'برامج مخصصة داخل المؤسسة', 'دعم التعلم الإلكتروني', 'مواد تدريبية متكاملة (PowerPoint)'],
    },
  },
  {
    id: 'commercial-agencies',
    icon: Store,
    title: { en: 'Commercial Agencies', ar: 'الوكالات التجارية' },
    desc: {
      en: 'Support for establishing and managing commercial agency relationships between local and international companies.',
      ar: 'دعم تأسيس وإدارة علاقات الوكالات التجارية بين الشركات المحلية والدولية.',
    },
    features: {
      en: ['Partner identification', 'Agency agreement support', 'Market representation', 'Business matchmaking'],
      ar: ['البحث عن الشركاء', 'دعم اتفاقيات الوكالة', 'التمثيل في السوق', 'ربط الأعمال'],
    },
  },
  {
    id: 'barter-trade',
    icon: Repeat,
    title: { en: 'Barter Trade Services', ar: 'خدمات المقايضة التجارية' },
    desc: {
      en: 'Structured exchange of goods and services between businesses to unlock value and preserve cash flow.',
      ar: 'تبادل منظّم للسلع والخدمات بين الشركات لتحقيق القيمة والمحافظة على السيولة.',
    },
    features: {
      en: ['Matching trade partners', 'Deal structuring', 'Agreement documentation', 'Follow-up & settlement'],
      ar: ['مطابقة الشركاء التجاريين', 'هيكلة الصفقات', 'توثيق الاتفاقيات', 'المتابعة والتسوية'],
    },
  },
];

/** The specialist consultants network listed on pioneersint.com ("مستشارون معتمدون"). */
export const consultantSpecialties: Bi[] = [
  { en: 'Engineering', ar: 'الاستشارات الهندسية' },
  { en: 'Education', ar: 'الاستشارات التربوية' },
  { en: 'Psychological', ar: 'الاستشارات النفسية' },
  { en: 'Financial', ar: 'الاستشارات المالية' },
  { en: 'Management & HR', ar: 'الاستشارات الإدارية والموارد البشرية' },
  { en: 'Medical', ar: 'الاستشارات الطبية' },
  { en: 'Specialised scientific', ar: 'الاستشارات العلمية المتخصصة' },
  { en: 'Economic', ar: 'الاستشارات الاقتصادية' },
  { en: 'Project management', ar: 'استشارات إدارة المشاريع' },
  { en: 'Investment', ar: 'الاستشارات الاستثمارية' },
  { en: 'Real estate', ar: 'الاستشارات العقارية' },
  { en: 'Economic feasibility', ar: 'استشارات الجدوى الاقتصادية' },
  { en: 'Business owners & entrepreneurs', ar: 'استشارات رجال وسيدات الأعمال' },
  { en: 'Environmental & social', ar: 'الاستشارات البيئية والاجتماعية' },
  { en: 'Tax', ar: 'الاستشارات الضريبية' },
  { en: 'Audit', ar: 'استشارات التدقيق' },
  { en: 'Content management', ar: 'استشارات إدارة المحتوى' },
  { en: 'Risk management', ar: 'استشارات إدارة المخاطر' },
  { en: 'Banking', ar: 'الاستشارات البنكية والمصرفية' },
  { en: 'Training & development', ar: 'استشارات التدريب والتطوير' },
  { en: 'Business development', ar: 'استشارات تطوير الأعمال' },
  { en: 'Information technology', ar: 'استشارات تقنية المعلومات' },
  { en: 'Web & software development', ar: 'استشارات تطوير المواقع والبرمجيات' },
  { en: 'Insurance', ar: 'الاستشارات التأمينية' },
  { en: 'Legal', ar: 'الاستشارات القانونية' },
  { en: 'Marketing', ar: 'الاستشارات التسويقية' },
  { en: 'Strategy', ar: 'الاستشارات الاستراتيجية' },
  { en: 'E-commerce', ar: 'استشارات التجارة الإلكترونية' },
  { en: 'Immigration & visas', ar: 'استشارات الهجرة والتأشيرات' },
  { en: 'Legal translation', ar: 'استشارات الترجمة القانونية' },
  { en: 'Tourism & travel', ar: 'استشارات السياحة والسفر' },
  { en: 'Company formation', ar: 'استشارات تأسيس الشركات' },
  { en: 'Professional & career', ar: 'الاستشارات المهنية' },
  { en: 'Total quality management (ISO)', ar: 'استشارات إدارة الجودة الشاملة (الأيزو)' },
];

/** Certification announcements published on pioneersint.com. */
export const certificationAnnouncements: { org: Bi; standard: string }[] = [
  { org: { en: 'Al-Tatawor', ar: 'التطور' }, standard: 'ISO 45001:2018' },
  { org: { en: 'MEGAVERSE Academy', ar: 'أكاديمية ميغافيرس' }, standard: 'ISO 21001:2018' },
  { org: { en: 'Menhaj Management Consulting', ar: 'منهاج للاستشارات الإدارية' }, standard: 'ISO 21001:2018' },
  { org: { en: 'Mashaer International', ar: 'مشاعر الدولية' }, standard: 'ISO 9001:2015' },
  { org: { en: 'Intaj Charity', ar: 'جمعية إنتاج الخيرية' }, standard: 'ISO 9001:2015' },
  { org: { en: 'Specialist Medical Lab', ar: 'المختبر الطبي التخصصي' }, standard: 'GLP' },
];

/** "Success partners" listed on pioneersint.com. */
export const successPartners: Bi[] = [
  { en: 'American Education Business Association', ar: 'American Education Business Association' },
  { en: 'Boutiqaat', ar: 'بوتيكات' },
  { en: 'ERTIFY Assessment Solutions', ar: 'ERTIFY Assessment Solutions' },
  { en: 'MEGAverse', ar: 'ميغافيرس' },
  { en: 'TÜV', ar: 'TÜV' },
  { en: 'CILA', ar: 'CILA' },
  { en: 'Menhaj Management Consulting', ar: 'منهاج للاستشارات الإدارية' },
  { en: 'Tar Parking', ar: 'Tar Parking' },
  { en: 'Ukmargin Investment', ar: 'Ukmargin Investment' },
  { en: 'Quality Day in General Education', ar: 'يوم الجودة في التعليم العام' },
];

/* ───────────── Division B — Digital Solutions & Technology Services ───────────── */

export interface DigitalService {
  id: string;
  icon: LucideIcon;
  title: Bi;
  summary: Bi;
  value: Bi;
  features: { en: string[]; ar: string[] };
}

export const digitalServices: DigitalService[] = [
  {
    id: 'web-applications',
    icon: Boxes,
    title: { en: 'Web Application Development', ar: 'تطوير تطبيقات الويب' },
    summary: {
      en: 'Custom web-based business applications built around your processes, not the other way round.',
      ar: 'تطبيقات أعمال على الويب مبنية حول إجراءاتك، لا العكس.',
    },
    value: {
      en: 'Replace spreadsheets and paperwork with one secure system: fewer errors, faster approvals and real-time visibility for management.',
      ar: 'استبدل الجداول والأوراق بنظام واحد آمن: أخطاء أقل، وموافقات أسرع، ورؤية لحظية للإدارة.',
    },
    features: {
      en: ['Custom web-based business applications', 'Enterprise management systems', 'Tailored business solutions'],
      ar: ['تطبيقات أعمال مخصصة على الويب', 'أنظمة إدارة المؤسسات', 'حلول أعمال مصممة حسب الاحتياج'],
    },
  },
  {
    id: 'strategic-planning-systems',
    icon: Target,
    title: { en: 'Strategic Planning Systems', ar: 'أنظمة التخطيط الاستراتيجي' },
    summary: {
      en: 'Digital platforms that turn your strategy into objectives, KPIs and dashboards everyone can follow.',
      ar: 'منصات رقمية تحوّل استراتيجيتك إلى أهداف ومؤشرات ولوحات متابعة يتابعها الجميع.',
    },
    value: {
      en: 'Leadership sees progress on every objective at a glance; departments know exactly what they own and how they are performing.',
      ar: 'ترى القيادة تقدّم كل هدف بنظرة واحدة، وتعرف كل إدارة بدقة ما تملكه وكيف تؤدي.',
    },
    features: {
      en: ['Digital strategic planning platforms', 'KPI management systems', 'Performance monitoring dashboards', 'Strategic objectives tracking', 'Business performance evaluation'],
      ar: ['منصات التخطيط الاستراتيجي الرقمية', 'أنظمة إدارة مؤشرات الأداء', 'لوحات متابعة الأداء', 'متابعة الأهداف الاستراتيجية', 'تقييم أداء الأعمال'],
    },
  },
  {
    id: 'education-management-systems',
    icon: School,
    title: { en: 'Education Management Systems', ar: 'أنظمة إدارة التعليم' },
    summary: {
      en: 'School and academic platforms that connect administration, teachers, students and parents.',
      ar: 'منصات مدرسية وأكاديمية تربط الإدارة والمعلمين والطلبة وأولياء الأمور.',
    },
    value: {
      en: 'Less administrative load, accurate student records and a modern learning experience — aligned with ISO 21001 practice.',
      ar: 'عبء إداري أقل، وسجلات طلبة دقيقة، وتجربة تعلّم حديثة، بما يتوافق مع ممارسات ISO 21001.',
    },
    features: {
      en: ['School management platforms', 'Student information systems', 'Academic management', 'Educational administration solutions', 'Digital learning management systems'],
      ar: ['منصات إدارة المدارس', 'أنظمة معلومات الطلبة', 'الإدارة الأكاديمية', 'حلول الإدارة التعليمية', 'أنظمة إدارة التعلم الرقمي'],
    },
  },
  {
    id: 'website-design',
    icon: PenTool,
    title: { en: 'Website Design & Development', ar: 'تصميم المواقع وتطويرها' },
    summary: {
      en: 'Corporate websites that look the part, load fast and turn visitors into enquiries.',
      ar: 'مواقع مؤسسية تليق بعلامتك، سريعة التحميل، وتحوّل الزوار إلى استفسارات.',
    },
    value: {
      en: 'A credible digital front door in Arabic and English, easy for your team to update and built for search engines.',
      ar: 'واجهة رقمية موثوقة بالعربية والإنجليزية، سهلة التحديث لفريقك، ومهيأة لمحركات البحث.',
    },
    features: {
      en: ['Corporate website design', 'Website development and customisation', 'Existing website redesign', 'Website maintenance and optimisation', 'Responsive website experiences'],
      ar: ['تصميم المواقع المؤسسية', 'تطوير المواقع وتخصيصها', 'إعادة تصميم المواقع الحالية', 'صيانة المواقع وتحسينها', 'تجارب متجاوبة مع كل الأجهزة'],
    },
  },
  {
    id: 'mobile-apps',
    icon: Smartphone,
    title: { en: 'Mobile & Custom Application Development', ar: 'تطوير تطبيقات الجوال والتطبيقات المخصصة' },
    summary: {
      en: 'Business mobile apps and custom software designed around the people who use them.',
      ar: 'تطبيقات جوال للأعمال وبرمجيات مخصصة مصممة حول مستخدميها.',
    },
    value: {
      en: 'Put services, field work and customer interactions in your users’ pockets, with interfaces they enjoy using.',
      ar: 'ضع الخدمات والعمل الميداني والتواصل مع العملاء في جيب المستخدم، بواجهات يستمتع باستخدامها.',
    },
    features: {
      en: ['Business mobile applications', 'Custom application development', 'Digital platforms and software solutions', 'User-focused application interfaces'],
      ar: ['تطبيقات الجوال للأعمال', 'تطوير التطبيقات المخصصة', 'المنصات والحلول البرمجية', 'واجهات تطبيقات تتمحور حول المستخدم'],
    },
  },
  {
    id: 'ai-digital-transformation',
    icon: BrainCircuit,
    title: { en: 'AI Solutions & Digital Transformation', ar: 'حلول الذكاء الاصطناعي والتحول الرقمي' },
    summary: {
      en: 'A practical roadmap to digitise processes and put AI to work where it creates real value.',
      ar: 'خارطة طريق عملية لرقمنة الإجراءات وتوظيف الذكاء الاصطناعي حيث يحقق قيمة حقيقية.',
    },
    value: {
      en: 'Technology assessments, automation and AI use cases chosen by business value — with the change management that makes them stick.',
      ar: 'تقييمات تقنية وأتمتة وحالات استخدام للذكاء الاصطناعي تُختار حسب قيمتها للعمل، مع إدارة التغيير التي تضمن تبنّيها.',
    },
    features: {
      en: ['Digital strategy roadmaps', 'AI readiness assessment', 'AI strategy & use-case design', 'Process automation (incl. AI)', 'Data analytics & data-driven decisions', 'Technology assessment & cloud migration', 'Change management', 'AI training for teams'],
      ar: ['خرائط طريق الاستراتيجية الرقمية', 'تقييم الجاهزية للذكاء الاصطناعي', 'استراتيجية الذكاء الاصطناعي وحالات الاستخدام', 'أتمتة العمليات (بما فيها الذكاء الاصطناعي)', 'تحليل البيانات والقرارات المبنية عليها', 'تقييم التقنية والانتقال إلى السحابة', 'إدارة التغيير', 'تدريب الفرق على الذكاء الاصطناعي'],
    },
  },
];

/** Flat list used by the contact form's "service of interest" dropdown and footer. */
export const serviceGroups = [
  {
    label: { en: 'ISO Management Systems', ar: 'أنظمة إدارة الأيزو' } as Bi,
    items: isoStandards.filter((s) => s.id !== 'other-standards').map((s) => ({ id: s.id, title: { en: `${s.code} – ${s.name.en}`, ar: `${s.code} – ${s.name.ar}` } as Bi })),
  },
  { label: { en: 'Business Consulting', ar: 'استشارات الأعمال' } as Bi, items: consultingServices.map((s) => ({ id: s.id, title: s.title })) },
  { label: { en: 'Digital Solutions', ar: 'الحلول الرقمية' } as Bi, items: digitalServices.map((s) => ({ id: s.id, title: s.title })) },
];
export const services = serviceGroups.flatMap((g) => g.items);
