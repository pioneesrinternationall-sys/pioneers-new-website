/** Verified company details (from pioneersint.com and official materials). */
export type Bi = { en: string; ar: string };

export const company = {
  name: {
    en: 'Pioneers International for Business Consulting',
    ar: 'رواد الفكر الدولية لاستشارات الأعمال',
  } as Bi,
  short: { en: 'Pioneers International', ar: 'رواد الفكر الدولية' } as Bi,
  tagline: { en: 'International Thought for Business Consulting', ar: 'نحن شريكك للنجاح' } as Bi,
  phoneDisplay: '+962 78 159 5846',
  phoneHref: 'tel:+962781595846',
  whatsappHref: 'https://wa.me/962781595846',
  email: 'info@pioneersint.com',
  /** Department inboxes, shown on the Contact page. */
  departments: [
    { name: { en: 'General enquiries', ar: 'الاستفسارات العامة' } as Bi, email: 'info@pioneersint.com' },
    { name: { en: 'Office of the CEO', ar: 'مكتب المدير التنفيذي' } as Bi, email: 'ceo@pioneersint.com' },
    { name: { en: 'Administration', ar: 'الإدارة' } as Bi, email: 'admin@pioneersint.com' },
    { name: { en: 'Accounting & finance', ar: 'المحاسبة والمالية' } as Bi, email: 'accounting@pioneersint.com' },
  ],
  address: {
    en: 'Kalboneh Commercial Center, 4th Floor, Office 7, Wadi Saqra St., Amman, Jordan',
    ar: 'عمّان – وادي صقر، مجمع كلبونة التجاري، الطابق الرابع، مكتب 7',
  } as Bi,
  mapHref: 'https://www.google.com/maps/search/?api=1&query=Kalboneh+Commercial+Center+Wadi+Saqra+Amman+Jordan',
  social: {
    linkedin: 'https://www.linkedin.com/in/pioneers-international-thought-for-business-consulting-6394812a4/',
    instagram: 'https://www.instagram.com/pioneers_consulting',
    facebook: 'https://www.facebook.com/61553890694368',
  },
};

export const L = (b: Bi, lang: 'en' | 'ar') => (lang === 'ar' ? b.ar : b.en);
