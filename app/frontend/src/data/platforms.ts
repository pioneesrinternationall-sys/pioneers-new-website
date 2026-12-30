import type { Bi } from './company';

/** Live platforms designed and built by Pioneers. */
export interface Platform {
  slug: string;
  name: Bi;
  url: string;
  /** Address shown in the browser bar. */
  host: string;
  status: Bi;
  statusTone: 'live' | 'beta' | 'private';
  tagline: Bi;
  points: Bi[];
  tags: Bi[];
}

export const platforms: Platform[] = [
  {
    slug: 'jadwa',
    name: { en: 'Jadwa Lab', ar: 'جدوى لاب' },
    url: 'https://www.pioneersint.com/jadwa/',
    host: 'pioneersint.com/jadwa',
    status: { en: 'Live', ar: 'متاحة' },
    statusTone: 'live',
    tagline: {
      en: 'A feasibility-study builder: test a business idea with real numbers before putting money into it.',
      ar: 'منصة لبناء دراسات الجدوى: جرّب فكرة مشروعك بالأرقام قبل ما تحط فيها مصاري.',
    },
    points: [
      {
        en: 'A guided study in 9 steps: project, market, set-up, staff, costs, sales, technical & legal, financing, final report.',
        ar: 'دراسة موجّهة على 9 خطوات: المشروع، السوق، التأسيس، الموظفون، المصاريف، المبيعات، الفني والقانوني، التمويل، الدراسة النهائية.',
      },
      {
        en: 'An AI assistant that understands Arabic dialect and fills the study from quotes, invoices and Excel files.',
        ar: 'مساعد ذكي بيفهم اللهجة، وبيعبّي الدراسة من عروض الأسعار والفواتير وملفات الإكسل.',
      },
      {
        en: 'Live results as you type: total investment, NPV, IRR, first-year profit and payback period.',
        ar: 'نتائج مباشرة مع كل رقم: إجمالي الاستثمار، صافي القيمة الحالية، العائد الداخلي، ربح السنة الأولى وفترة الاسترداد.',
      },
    ],
    tags: [
      { en: 'Feasibility studies', ar: 'دراسات الجدوى' },
      { en: 'AI assistant', ar: 'ذكاء اصطناعي' },
      { en: '6 countries', ar: '6 دول' },
    ],
  },
  {
    slug: 'passport',
    name: { en: 'Company Passport', ar: 'جواز المنشأة' },
    url: 'https://passport.pioneersint.com/?p=login',
    host: 'passport.pioneersint.com',
    status: { en: 'Beta', ar: 'نسخة تجريبية' },
    statusTone: 'beta',
    tagline: {
      en: 'One passport for all of a company’s papers: upload once, get them verified, share them with a QR code.',
      ar: 'جواز واحد لكل أوراق شركتك: ارفع وثائقك مرة، نطابقها إحنا، وشاركها بباركود مع مين بدك.',
    },
    points: [
      {
        en: 'Keeps the commercial register, professional licence, clearance certificate and ISO certificates in one place.',
        ar: 'بيجمع السجل التجاري ورخصة المهن وبراءة الذمة وشهادات الأيزو بمكان واحد.',
      },
      { en: 'Documents are checked by our team, with clear validity dates.', ar: 'الوثائق بيطابقها فريقنا، مع صلاحية واضحة لكل وثيقة.' },
      { en: 'Shared by QR code, only with the people the company chooses.', ar: 'المشاركة بباركود، وبس مع الجهات اللي بتختارها الشركة.' },
    ],
    tags: [
      { en: 'Document verification', ar: 'مطابقة الوثائق' },
      { en: 'QR sharing', ar: 'مشاركة بالباركود' },
    ],
  },
  {
    slug: 'iso-renewals',
    name: { en: 'ISO Renewals Platform', ar: 'منصة تجديدات الأيزو' },
    url: 'https://iso.pioneersint.com/',
    host: 'iso.pioneersint.com',
    status: { en: 'Internal system', ar: 'نظام داخلي' },
    statusTone: 'private',
    tagline: {
      en: 'Our internal system for following up our clients’ ISO certificates and their renewals.',
      ar: 'نظامنا الداخلي لمتابعة شهادات الأيزو لعملائنا وتجديداتها.',
    },
    points: [
      { en: 'Follows each certified client and the renewal of their ISO certificates.', ar: 'بيتابع كل عميل حاصل على شهادة، وتجديد شهادات الأيزو تبعته.' },
      { en: 'Secure sign-in for the Pioneers team, with access granted by the administrator.', ar: 'دخول آمن لفريق رواد الفكر، والصلاحيات بيمنحها المدير.' },
    ],
    tags: [
      { en: 'ISO renewals', ar: 'تجديدات الأيزو' },
      { en: 'Client follow-up', ar: 'متابعة العملاء' },
    ],
  },
];
