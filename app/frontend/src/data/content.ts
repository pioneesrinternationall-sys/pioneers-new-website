import type { Bi } from './company';

/* ───────────── Team ───────────── */
export const team = {
  consultants: 9,
  coverage: '90%',
  units: [
    {
      id: 'consultants',
      t: { en: 'In-house consultants', ar: 'مستشارون داخليون' },
      d: {
        en: 'Senior consultants and auditors with expertise in ISO standards, risk management, healthcare compliance and financial auditing.',
        ar: 'مستشارون ومدققون أوائل بخبرة في معايير الأيزو وإدارة المخاطر والامتثال الصحي والتدقيق المالي.',
      },
    },
    {
      id: 'accounting',
      t: { en: 'Accounting department', ar: 'قسم المحاسبة' },
      d: { en: 'Supports financial consulting, feasibility studies and financial verification work.', ar: 'يدعم الاستشارات المالية ودراسات الجدوى وأعمال التحقق المالي.' },
    },
    {
      id: 'marketing',
      t: { en: 'Marketing department', ar: 'قسم التسويق' },
      d: { en: 'Supports market research, market-entry work and our clients’ positioning.', ar: 'يدعم أبحاث السوق ودخول الأسواق وتموضع عملائنا.' },
    },
    {
      id: 'external',
      t: { en: 'External specialists', ar: 'خبراء من خارج الشركة' },
      d: {
        en: 'When a project needs it, we bring in trusted external experts and partner organisations.',
        ar: 'عند حاجة المشروع، نستعين بخبراء ومؤسسات شريكة موثوقة من خارج الشركة.',
      },
    },
  ] as { id: string; t: Bi; d: Bi }[],
};

/* ───────────── FAQ ───────────── */
export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: 'Does Pioneers issue ISO certificates?', ar: 'هل تُصدر رواد الفكر شهادات الأيزو؟' },
    a: {
      en: 'No. We provide consulting, implementation support and certification coordination. Certificates are issued only by independent, accredited certification bodies. We prepare you, coordinate the external audit with our certification-body partners and support you through it.',
      ar: 'لا. نقدّم الاستشارات ودعم التطبيق وتنسيق الحصول على الشهادة، أما الشهادات فتصدر فقط عن جهات منح مستقلة ومعتمدة. نحن نجهّزك وننسّق التدقيق الخارجي مع جهات المنح الشريكة ونرافقك خلاله.',
    },
  },
  {
    q: { en: 'Which standards can you help with?', ar: 'ما المعايير التي يمكنكم المساعدة فيها؟' },
    a: {
      en: 'We support around 90% of ISO management-system standards of all types — including ISO 9001, 14001, 45001, 22000, 21001, 27001, 50001, 41001, 13485, 22301, 31000, plus HACCP, GMP and GLP.',
      ar: 'ندعم نحو 90% من معايير أنظمة الإدارة الصادرة عن الأيزو بمختلف أنواعها، ومنها ISO 9001 و14001 و45001 و22000 و21001 و27001 و50001 و41001 و13485 و22301 و31000، إضافة إلى HACCP وGMP وGLP.',
    },
  },
  {
    q: { en: 'How long does it take to get ISO 9001 certified?', ar: 'كم تستغرق مدة الحصول على شهادة ISO 9001؟' },
    a: {
      en: 'It depends on your size, number of sites and how mature your current processes are. For many small and medium organisations the journey typically takes a few months from gap analysis to the certification audit. We give you a realistic timeline after the initial assessment.',
      ar: 'يعتمد ذلك على حجم المؤسسة وعدد مواقعها ومدى نضج إجراءاتها الحالية. في كثير من المؤسسات الصغيرة والمتوسطة تستغرق الرحلة عادةً بضعة أشهر من تحليل الفجوات حتى تدقيق المنح. ونعطيك جدولاً زمنياً واقعياً بعد التقييم الأولي.',
    },
  },
  {
    q: { en: 'What affects the cost?', ar: 'ما الذي يحدد التكلفة؟' },
    a: {
      en: 'The main factors are the number of employees and sites, the scope of activities, how many standards you need and how ready you already are. Certification-body audit fees are separate from consulting fees. Contact us for a tailored proposal.',
      ar: 'العوامل الأساسية هي عدد الموظفين والمواقع، ونطاق الأنشطة، وعدد المعايير المطلوبة، ومستوى الجاهزية الحالي. وتكون رسوم تدقيق جهة المنح منفصلة عن أتعاب الاستشارة. تواصل معنا لعرض مخصص.',
    },
  },
  {
    q: { en: 'How long is an ISO certificate valid?', ar: 'كم مدة صلاحية شهادة الأيزو؟' },
    a: {
      en: 'Accredited management-system certificates are normally valid for three years, with surveillance audits in between to confirm the system is maintained. We can support you through those audits and the recertification.',
      ar: 'تكون شهادات أنظمة الإدارة المعتمدة عادةً صالحة لثلاث سنوات، مع تدقيقات مراقبة دورية خلالها للتأكد من استمرار تطبيق النظام. ويمكننا دعمك خلال هذه التدقيقات وإعادة المنح.',
    },
  },
  {
    q: { en: 'Can we implement several standards together?', ar: 'هل يمكن تطبيق أكثر من معيار معاً؟' },
    a: {
      en: 'Yes. Many clients build an integrated management system — for example ISO 9001, 14001 and 45001 together — which reduces duplication in documents, audits and training.',
      ar: 'نعم. كثير من عملائنا يبنون نظام إدارة متكاملاً، مثل ISO 9001 و14001 و45001 معاً، ما يقلل التكرار في الوثائق والتدقيقات والتدريب.',
    },
  },
  {
    q: { en: 'Do we have to stop work during implementation?', ar: 'هل نحتاج إلى إيقاف العمل خلال التطبيق؟' },
    a: {
      en: 'No. We build the system around the way you already work and schedule workshops and audits to fit your operations.',
      ar: 'لا. نبني النظام حول طريقة عملك الحالية، ونجدول الورش والتدقيقات بما يناسب عملياتك.',
    },
  },
  {
    q: { en: 'Who will work on our project?', ar: 'من سيعمل على مشروعنا؟' },
    a: {
      en: 'Our team of nine in-house consultants, supported by our accounting and marketing departments and — when a project needs it — trusted external specialists. Projects are led by experienced consultants under the supervision of our CEO, Dr. Wael Alkhatib.',
      ar: 'فريقنا المكوّن من تسعة مستشارين داخليين، بدعم من قسمي المحاسبة والتسويق، وعند الحاجة خبراء موثوقون من خارج الشركة. ويقود المشاريع مستشارون ذوو خبرة بإشراف الرئيس التنفيذي الدكتور وائل الخطيب.',
    },
  },
  {
    q: { en: 'Do you work outside Jordan?', ar: 'هل تعملون خارج الأردن؟' },
    a: {
      en: 'Yes. We have worked with organisations in Jordan, the UK, Saudi Arabia, Iraq, Palestine, Lebanon, Libya, the UAE and Hungary.',
      ar: 'نعم. عملنا مع مؤسسات في الأردن والمملكة المتحدة والسعودية والعراق وفلسطين ولبنان وليبيا والإمارات والمجر.',
    },
  },
  {
    q: { en: 'Can you digitise our management system?', ar: 'هل يمكنكم رقمنة نظام الإدارة لدينا؟' },
    a: {
      en: 'Yes. Our digital team builds web applications for document control, KPIs, audits and strategic planning, so your system runs online instead of on paper.',
      ar: 'نعم. يطوّر فريقنا الرقمي تطبيقات ويب لضبط الوثائق والمؤشرات والتدقيق والتخطيط الاستراتيجي، ليعمل نظامك إلكترونياً بدلاً من الورق.',
    },
  },
  {
    q: { en: 'How can I verify an ISO certificate?', ar: 'كيف أتحقق من صحة شهادة أيزو؟' },
    a: {
      en: 'Check the certificate on IAF CertSearch or on the issuing certification body’s website using the certificate number. Our Verify a Certificate page explains the steps.',
      ar: 'تحقق من الشهادة عبر IAF CertSearch أو من موقع جهة المنح باستخدام رقم الشهادة. صفحة "التحقق من شهادة" تشرح الخطوات.',
    },
  },
];

/* ───────────── ISO readiness check ───────────── */
export const readinessQuestions: Bi[] = [
  { en: 'Our main processes are documented and followed consistently.', ar: 'إجراءات العمل الرئيسية موثقة ويتم الالتزام بها.' },
  { en: 'Roles, responsibilities and authorities are clearly defined.', ar: 'الأدوار والمسؤوليات والصلاحيات محددة بوضوح.' },
  { en: 'We have measurable objectives and track them regularly.', ar: 'لدينا أهداف قابلة للقياس ونتابعها بانتظام.' },
  { en: 'We identify and assess risks and opportunities.', ar: 'نحدد المخاطر والفرص ونقيّمها.' },
  { en: 'Documents and records are controlled (versions, approvals, storage).', ar: 'الوثائق والسجلات مضبوطة (الإصدارات والاعتماد والحفظ).' },
  { en: 'We know the legal and regulatory requirements that apply to us.', ar: 'نعرف المتطلبات القانونية والتنظيمية التي تنطبق علينا.' },
  { en: 'Customer feedback and complaints are recorded and acted on.', ar: 'ملاحظات العملاء وشكاواهم تُسجَّل ويُتخذ بشأنها إجراء.' },
  { en: 'Staff training and competence are planned and recorded.', ar: 'تدريب الموظفين وكفاءتهم مخطط لها وموثقة.' },
  { en: 'We carry out internal audits or regular process reviews.', ar: 'نُجري تدقيقات داخلية أو مراجعات دورية للعمليات.' },
  { en: 'Management reviews performance and acts on problems found.', ar: 'تراجع الإدارة الأداء وتعالج المشكلات المكتشفة.' },
];

export const readinessSectors: { id: string; label: Bi; standards: string[] }[] = [
  { id: 'general', label: { en: 'General / services', ar: 'عام / خدمات' }, standards: ['ISO 9001'] },
  { id: 'manufacturing', label: { en: 'Manufacturing / industry', ar: 'صناعة / تصنيع' }, standards: ['ISO 9001', 'ISO 14001', 'ISO 45001'] },
  { id: 'food', label: { en: 'Food / hospitality', ar: 'أغذية / ضيافة' }, standards: ['ISO 22000', 'HACCP', 'ISO 9001'] },
  { id: 'education', label: { en: 'Education / training', ar: 'تعليم / تدريب' }, standards: ['ISO 21001', 'ISO 9001'] },
  { id: 'healthcare', label: { en: 'Healthcare / medical', ar: 'صحة / طبي' }, standards: ['ISO 9001', 'ISO 13485', 'ISO 45001'] },
  { id: 'construction', label: { en: 'Construction / contracting / energy', ar: 'مقاولات / طاقة' }, standards: ['ISO 9001', 'ISO 14001', 'ISO 45001'] },
  { id: 'logistics', label: { en: 'Logistics / transport', ar: 'لوجستيات / نقل' }, standards: ['ISO 9001', 'ISO 45001', 'ISO 28000'] },
  { id: 'tech', label: { en: 'Technology / data', ar: 'تقنية / بيانات' }, standards: ['ISO 27001', 'ISO 9001', 'ISO 20000-1'] },
  { id: 'finance', label: { en: 'Finance / NGOs', ar: 'مالية / منظمات' }, standards: ['ISO 9001', 'ISO 31000', 'ISO 37001'] },
];

/* ───────────── Videos (YouTube IDs) ─────────────
 * Add Dr. Wael's videos here once they are on YouTube, e.g.
 * { id: 'dQw4w9WgXcQ', title: { en: 'Common strategic planning mistakes', ar: 'أخطاء شائعة في التخطيط الاستراتيجي' } },
 * The video section stays hidden while this list is empty. */
export const videos: { id: string; title: Bi }[] = [];

/* ───────────── Articles ───────────── */
export interface Article {
  id: string;
  title: Bi;
  summary: Bi;
  tag: Bi;
  minutes: number;
  body: { h?: Bi; p: Bi }[];
}

export const articles: Article[] = [
  {
    id: 'iso-9001-certification-jordan',
    tag: { en: 'ISO 9001', ar: 'ISO 9001' },
    minutes: 5,
    title: { en: 'ISO 9001 certification in Jordan: the steps, the timeline and what drives cost', ar: 'شهادة ISO 9001 في الأردن: الخطوات والمدة وما يحدد التكلفة' },
    summary: {
      en: 'A practical guide for companies and factories preparing for their first quality-management certification.',
      ar: 'دليل عملي للشركات والمصانع التي تستعد لأول شهادة لإدارة الجودة.',
    },
    body: [
      { p: { en: 'ISO 9001 is the world’s most widely used management-system standard. For many Jordanian companies it opens the door to tenders, export contracts and larger customers — and, done properly, it makes daily work more predictable.', ar: 'معيار ISO 9001 هو أكثر معايير أنظمة الإدارة انتشاراً في العالم. وبالنسبة لكثير من الشركات الأردنية، يفتح الباب أمام المناقصات وعقود التصدير والعملاء الأكبر، وعندما يُطبَّق بشكل صحيح يجعل العمل اليومي أكثر انتظاماً.' } },
      { h: { en: '1. Start with a gap analysis', ar: '1. ابدأ بتحليل الفجوات' }, p: { en: 'Compare how you work today with each requirement of the standard. The result is a clear list of what already exists, what needs adjusting and what must be created — the foundation for a realistic plan.', ar: 'قارن طريقة عملك الحالية بكل متطلب في المعيار. والنتيجة قائمة واضحة بما هو موجود وما يحتاج تعديلاً وما يجب إنشاؤه، وهي أساس الخطة الواقعية.' } },
      { h: { en: '2. Build documentation around real work', ar: '2. ابنِ التوثيق حول العمل الفعلي' }, p: { en: 'Policies, procedures and forms should describe how your team actually works. Over-documented systems are the most common reason ISO fails after the certificate is issued.', ar: 'يجب أن تصف السياسات والإجراءات والنماذج طريقة عمل فريقك الفعلية. فالأنظمة المثقلة بالوثائق هي السبب الأكثر شيوعاً لفشل الأيزو بعد الحصول على الشهادة.' } },
      { h: { en: '3. Implement, train and collect evidence', ar: '3. طبّق ودرّب واجمع الأدلة' }, p: { en: 'Run the system for a period, train staff on their responsibilities and keep records. Auditors look for evidence that the system is working, not just written.', ar: 'شغّل النظام لفترة، ودرّب الموظفين على مسؤولياتهم، واحتفظ بالسجلات. فالمدقق يبحث عن دليل على أن النظام يعمل، لا أنه مكتوب فقط.' } },
      { h: { en: '4. Internal audit and management review', ar: '4. التدقيق الداخلي ومراجعة الإدارة' }, p: { en: 'Before the external audit, a full internal audit and a management review confirm readiness and close any remaining gaps.', ar: 'قبل التدقيق الخارجي، يؤكد التدقيق الداخلي الشامل ومراجعة الإدارة الجاهزية ويغلقان أي فجوات متبقية.' } },
      { h: { en: '5. The certification audit', ar: '5. تدقيق المنح' }, p: { en: 'An accredited certification body audits your system, usually in two stages. If it conforms, the certification body issues the certificate, normally valid for three years with surveillance audits in between.', ar: 'تُدقق جهة منح معتمدة نظامك، عادةً على مرحلتين. وإذا كان مطابقاً تصدر جهة المنح الشهادة، وتكون عادةً صالحة لثلاث سنوات مع تدقيقات مراقبة خلالها.' } },
      { h: { en: 'What drives timeline and cost?', ar: 'ما الذي يحدد المدة والتكلفة؟' }, p: { en: 'Headcount, number of sites, the scope of activities and your starting point. Consulting fees and certification-body fees are separate. A short initial assessment is the fastest way to get a reliable estimate.', ar: 'عدد الموظفين، وعدد المواقع، ونطاق الأنشطة، ونقطة البداية. وأتعاب الاستشارة منفصلة عن رسوم جهة المنح. والتقييم الأولي القصير هو أسرع طريق لتقدير موثوق.' } },
    ],
  },
  {
    id: 'consultant-vs-certification-body',
    tag: { en: 'Good to know', ar: 'معلومة مهمة' },
    minutes: 3,
    title: { en: 'Consultant or certification body? Who does what in ISO certification', ar: 'المستشار أم جهة المنح؟ من يفعل ماذا في شهادات الأيزو' },
    summary: {
      en: 'Why the organisation that helps you build the system cannot be the one that certifies it — and why that protects you.',
      ar: 'لماذا لا يمكن للجهة التي تساعدك في بناء النظام أن تكون هي من يمنحك الشهادة، ولماذا يحميك ذلك.',
    },
    body: [
      { p: { en: 'International rules for certification bodies (ISO/IEC 17021-1) require impartiality. A certification body may not certify a system it helped design, and a consultant may not issue certificates.', ar: 'تفرض القواعد الدولية لجهات المنح (ISO/IEC 17021-1) مبدأ الحيادية؛ فلا يجوز لجهة المنح أن تمنح الشهادة لنظام ساعدت في تصميمه، ولا يجوز للمستشار أن يُصدر الشهادات.' } },
      { h: { en: 'The consultant’s role', ar: 'دور المستشار' }, p: { en: 'Assess, design, document, train, implement and prepare you for the audit — and coordinate with the certification body on your behalf.', ar: 'التقييم والتصميم والتوثيق والتدريب والتطبيق وتجهيزك للتدقيق، والتنسيق مع جهة المنح نيابة عنك.' } },
      { h: { en: 'The certification body’s role', ar: 'دور جهة المنح' }, p: { en: 'Independently audit your system and decide whether to issue the certificate. Its own accreditation (under an IAF member) is what gives the certificate international recognition.', ar: 'تدقيق نظامك بشكل مستقل واتخاذ قرار منح الشهادة. واعتمادها من جهة عضو في IAF هو ما يمنح الشهادة الاعتراف الدولي.' } },
      { h: { en: 'What this means for you', ar: 'ماذا يعني ذلك لك' }, p: { en: 'Choose a consultant who is open about this separation and works with accredited certification bodies. At Pioneers we keep advisory work strictly separate from certification, and every certificate our clients receive is issued by an independent accredited body.', ar: 'اختر مستشاراً واضحاً بشأن هذا الفصل ويعمل مع جهات منح معتمدة. في رواد الفكر نفصل العمل الاستشاري عن المنح فصلاً صارماً، وكل شهادة يحصل عليها عملاؤنا تصدر عن جهة مستقلة ومعتمدة.' } },
    ],
  },
  {
    id: 'common-iso-implementation-mistakes',
    tag: { en: 'Implementation', ar: 'التطبيق' },
    minutes: 4,
    title: { en: 'Five common mistakes when implementing an ISO management system', ar: 'خمسة أخطاء شائعة عند تطبيق نظام إدارة أيزو' },
    summary: {
      en: 'What we see most often in the field — and how to avoid it.',
      ar: 'أكثر ما نراه في الميدان، وكيف تتجنبه.',
    },
    body: [
      { h: { en: '1. Treating ISO as paperwork', ar: '1. التعامل مع الأيزو كأوراق' }, p: { en: 'Copying templates produces a system nobody uses. Write documents around your real processes and keep them short.', ar: 'نسخ النماذج الجاهزة ينتج نظاماً لا يستخدمه أحد. اكتب الوثائق حول إجراءاتك الفعلية واجعلها مختصرة.' } },
      { h: { en: '2. Leaving it to one person', ar: '2. تركه لشخص واحد' }, p: { en: 'A quality officer cannot carry the system alone. Leadership commitment and clear responsibilities in every department are requirements, not extras.', ar: 'لا يستطيع مسؤول الجودة حمل النظام وحده. فالتزام القيادة ووضوح المسؤوليات في كل قسم متطلبات أساسية لا إضافات.' } },
      { h: { en: '3. Objectives that cannot be measured', ar: '3. أهداف غير قابلة للقياس' }, p: { en: '“Improve quality” is not an objective. Set a few measurable targets, assign owners and review them regularly.', ar: '"تحسين الجودة" ليس هدفاً. ضع أهدافاً قليلة قابلة للقياس، وحدّد مسؤولين عنها، وراجعها بانتظام.' } },
      { h: { en: '4. Skipping the internal audit', ar: '4. تجاوز التدقيق الداخلي' }, p: { en: 'The internal audit is your rehearsal. Organisations that rush past it usually meet their nonconformities in the certification audit instead.', ar: 'التدقيق الداخلي هو البروفة. والمؤسسات التي تتجاوزه بسرعة غالباً ما تواجه حالات عدم المطابقة في تدقيق المنح.' } },
      { h: { en: '5. Stopping after the certificate', ar: '5. التوقف بعد الحصول على الشهادة' }, p: { en: 'The certificate is the start. Surveillance audits check that the system lives on — and the real value comes from continual improvement.', ar: 'الشهادة هي البداية. فتدقيقات المراقبة تتحقق من استمرار النظام، والقيمة الحقيقية تأتي من التحسين المستمر.' } },
    ],
  },
];

/* ───────────── Legal ───────────── */
export const privacy: { h: Bi; p: Bi }[] = [
  { h: { en: 'Who we are', ar: 'من نحن' }, p: { en: 'This website is operated by Pioneers International for Business Consulting, Kalboneh Commercial Center, 4th Floor, Office 7, Wadi Saqra St., Amman, Jordan (info@pioneersint.com).', ar: 'يُدار هذا الموقع من قبل رواد الفكر الدولية لاستشارات الأعمال، مجمع كلبونة التجاري، الطابق الرابع، مكتب 7، وادي صقر، عمّان، الأردن (info@pioneersint.com).' } },
  { h: { en: 'Information we collect', ar: 'المعلومات التي نجمعها' }, p: { en: 'When you use the contact form we collect your name, email, phone number, company, the service you are interested in and your message. If you use the ISO readiness check, your answers stay in your browser unless you choose to send them to us.', ar: 'عند استخدام نموذج التواصل نجمع اسمك وبريدك الإلكتروني ورقم هاتفك وشركتك والخدمة التي تهمك ورسالتك. وإذا استخدمت أداة تقييم الجاهزية، تبقى إجاباتك في متصفحك ما لم تختر إرسالها إلينا.' } },
  { h: { en: 'How we use it', ar: 'كيف نستخدمها' }, p: { en: 'Only to answer your enquiry, prepare proposals and provide the services you request. We do not sell your information.', ar: 'فقط للرد على استفسارك وإعداد العروض وتقديم الخدمات التي تطلبها. ولا نبيع معلوماتك.' } },
  { h: { en: 'Cookies and browser storage', ar: 'ملفات الارتباط والتخزين في المتصفح' }, p: { en: 'The site stores your language choice in your browser. If website analytics are enabled, anonymous usage statistics may be collected to improve the site.', ar: 'يحفظ الموقع اختيار اللغة في متصفحك. وإذا تم تفعيل أدوات تحليل الموقع، فقد تُجمع إحصاءات استخدام مجهولة الهوية لتحسين الموقع.' } },
  { h: { en: 'Your rights', ar: 'حقوقك' }, p: { en: 'You can ask us to access, correct or delete your personal data at any time by emailing info@pioneersint.com.', ar: 'يمكنك طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها في أي وقت عبر البريد info@pioneersint.com.' } },
];

export const terms: { h: Bi; p: Bi }[] = [
  { h: { en: 'Use of this website', ar: 'استخدام الموقع' }, p: { en: 'Content on this website is provided for general information about our services and does not constitute professional advice for a specific situation.', ar: 'المحتوى في هذا الموقع معلومات عامة عن خدماتنا، ولا يُعد استشارة مهنية لحالة بعينها.' } },
  { h: { en: 'Certification', ar: 'الشهادات' }, p: { en: 'Pioneers International does not issue ISO management-system certificates. Certification decisions are made exclusively by independent accredited certification bodies.', ar: 'لا تُصدر رواد الفكر الدولية شهادات أنظمة إدارة الأيزو؛ فقرارات المنح تتخذها حصرياً جهات منح مستقلة ومعتمدة.' } },
  { h: { en: 'Intellectual property', ar: 'الملكية الفكرية' }, p: { en: 'Text, design and the Pioneers name and logo belong to Pioneers International. Client names and logos are shown with reference to work carried out and remain the property of their owners.', ar: 'النصوص والتصميم واسم رواد الفكر وشعارها ملك للشركة. وتُعرض أسماء العملاء وشعاراتهم إشارةً إلى أعمال منجزة، وتبقى ملكاً لأصحابها.' } },
  { h: { en: 'External links', ar: 'الروابط الخارجية' }, p: { en: 'Links to third-party websites, such as certification registries, are provided for convenience; we are not responsible for their content.', ar: 'الروابط إلى مواقع خارجية، مثل سجلات الشهادات، مقدمة للتسهيل، ولسنا مسؤولين عن محتواها.' } },
  { h: { en: 'Governing law', ar: 'القانون الواجب التطبيق' }, p: { en: 'These terms are governed by the laws of the Hashemite Kingdom of Jordan.', ar: 'تخضع هذه الشروط لقوانين المملكة الأردنية الهاشمية.' } },
];
