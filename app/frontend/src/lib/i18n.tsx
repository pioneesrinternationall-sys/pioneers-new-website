import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.sectors': 'Sectors',
    'nav.academy': 'Academy',
    'nav.insights': 'Insights',
    'nav.caseStudies': 'Case Studies',
    'nav.careers': 'Careers',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.logout': 'Logout',
    // Hero
    'hero.title': 'From strategy to systems.',
    'hero.subtitle': 'We build institutions that lead.',
    'hero.description': 'Pioneers International combines management consulting with in-house software engineering — ISO certification, strategic planning and governance, plus the planning platforms, education systems, websites and apps that make them work every day.',
    'hero.cta': 'Book a Consultation',
    'hero.learnMore': 'Learn More',
    // Stats
    'stats.clients': 'Organisations served',
    'stats.projects': 'Projects delivered',
    'stats.countries': 'Countries reached',
    'stats.years': 'Years of expertise',
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Consulting that sets the direction, and digital systems that keep you on it.',
    'services.iso.title': 'ISO Certification',
    'services.iso.desc': 'End-to-end ISO certification support including gap analysis, implementation, training, and audit preparation for ISO 9001, 14001, 27001, and more.',
    'services.esg.title': 'ESG Advisory',
    'services.esg.desc': 'Comprehensive ESG strategy development, materiality assessment, sustainability reporting, and stakeholder engagement aligned with global frameworks.',
    'services.governance.title': 'Corporate Governance',
    'services.governance.desc': 'Board effectiveness, risk management frameworks, compliance programs, and governance structure optimization for organizations.',
    'services.digital.title': 'Digital Transformation',
    'services.digital.desc': 'Strategic technology roadmaps, process digitization, change management, and innovation frameworks for organizational excellence.',
    'services.training.title': 'Training & Development',
    'services.training.desc': 'Professional development programs, leadership training, technical workshops, and customized learning solutions for teams.',
    'services.ai.title': 'AI Solutions',
    'services.ai.desc': 'AI strategy consulting, implementation support, and training to help organizations leverage artificial intelligence effectively.',
    // Sectors
    'sectors.title': 'Sectors We Serve',
    'sectors.subtitle': 'From municipalities and schools to factories, logistics and healthcare — we speak the language of your sector.',
    'sectors.government': 'Government',
    'sectors.healthcare': 'Healthcare',
    'sectors.finance': 'Finance',
    'sectors.energy': 'Energy',
    'sectors.education': 'Education',
    'sectors.technology': 'Technology',
    // About
    'about.title': 'About Pioneers International',
    'about.subtitle': 'Consultants who build. Engineers who understand strategy.',
    'about.story': 'Founded in Amman, Jordan, Pioneers International has spent more than 15 years helping organisations across the region earn international certifications, build sharper strategies and govern with confidence — and today we also engineer the digital systems that run them.',
    'about.mission': 'Our Mission',
    'about.missionText': 'To help every organisation we serve reach international standards of excellence — through practical consulting and digital systems that deliver measurable results.',
    'about.vision': 'Our Vision',
    'about.visionText': 'To be the region’s most trusted partner for institutional excellence, where strategy, standards and technology meet.',
    'about.values': 'Our Values',
    'about.value1': 'Excellence',
    'about.value2': 'Integrity',
    'about.value3': 'Innovation',
    'about.value4': 'Partnership',
    // Academy
    'academy.title': 'Pioneers Academy',
    'academy.subtitle': 'Professional development programs designed by industry experts',
    'academy.enroll': 'Enroll Now',
    'academy.enrolled': 'Enrolled',
    'academy.loginRequired': 'Login to Enroll',
    // Insights
    'insights.title': 'Insights & Thought Leadership',
    'insights.subtitle': 'Expert perspectives on industry trends and best practices',
    'insights.readMore': 'Read More',
    'insights.minRead': 'min read',
    // Case Studies
    'caseStudies.title': 'Case Studies',
    'caseStudies.subtitle': 'Real results for real organizations',
    'caseStudies.challenge': 'Challenge',
    'caseStudies.solution': 'Solution',
    'caseStudies.results': 'Results',
    // Careers
    'careers.title': 'Join Our Team',
    'careers.subtitle': 'Build your career with the leading consulting firm in the MENA region',
    'careers.apply': 'Apply Now',
    'careers.department': 'Department',
    'careers.location': 'Location',
    'careers.type': 'Type',
    // Contact
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'Tell us where you want to go. We will map the shortest path — and walk it with you.',
    'contact.name': 'Full Name',
    'contact.email': 'Email Address',
    'contact.phone': 'Phone Number',
    'contact.company': 'Company Name',
    'contact.service': 'Service Interest',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',
    'contact.success': 'Message sent successfully! We\'ll be in touch soon.',
    'contact.address': 'Amman, Jordan',
    'contact.selectService': 'Select a service',
    // Footer
    'footer.description': 'Management consulting and digital solutions from Amman: ISO certification, strategic planning, governance, and the web platforms that bring them to life.',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.contact': 'Contact Us',
    'footer.rights': 'All rights reserved.',
    // Share
    'share.button': 'Share',
    'share.title': 'Share this page',
    'share.description': 'Anyone with this link can open the page you are viewing right now.',
    'share.linkLabel': 'Page link',
    'share.copy': 'Copy link',
    'share.copied': 'Link copied',
    'share.copyFailed': 'Could not copy the link. Select it and copy manually.',
    'share.native': 'More options',
    'share.nativeFailed': 'Sharing was cancelled.',
    'share.whatsapp': 'WhatsApp',
    'share.linkedin': 'LinkedIn',
    'share.email': 'Email',
    'share.emailSubject': 'Pioneers International',
    'share.openInNewTab': 'Open link',
    // Common
    'common.loading': 'Loading...',
    'common.viewAll': 'View All',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'عن الشركة',
    'nav.services': 'الخدمات',
    'nav.sectors': 'القطاعات',
    'nav.academy': 'الأكاديمية',
    'nav.insights': 'المقالات',
    'nav.caseStudies': 'دراسات الحالة',
    'nav.careers': 'الوظائف',
    'nav.contact': 'اتصل بنا',
    'nav.login': 'تسجيل الدخول',
    'nav.logout': 'تسجيل الخروج',
    // Hero
    'hero.title': 'من الاستراتيجية إلى الأنظمة.',
    'hero.subtitle': 'نبني مؤسسات تقود.',
    'hero.description': 'رواد الفكر الدولية تجمع الاستشارات الإدارية مع فريق هندسة برمجيات داخلي: شهادات الأيزو والتخطيط الاستراتيجي والحوكمة، ومعها منصات التخطيط وأنظمة التعليم والمواقع والتطبيقات التي تجعلها واقعاً يومياً.',
    'hero.cta': 'احجز استشارة',
    'hero.learnMore': 'اعرف المزيد',
    // Stats
    'stats.clients': 'مؤسسة خدمناها',
    'stats.projects': 'مشروع منجز',
    'stats.countries': 'دولة وصلنا إليها',
    'stats.years': 'عاماً من الخبرة',
    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'استشارات ترسم الاتجاه، وأنظمة رقمية تُبقيك عليه.',
    'services.iso.title': 'شهادات ISO',
    'services.iso.desc': 'دعم شامل لشهادات ISO بما في ذلك تحليل الفجوات والتنفيذ والتدريب والتحضير للتدقيق لمعايير ISO 9001 و14001 و27001 وغيرها.',
    'services.esg.title': 'استشارات ESG',
    'services.esg.desc': 'تطوير استراتيجية ESG شاملة وتقييم الأهمية النسبية وتقارير الاستدامة وإشراك أصحاب المصلحة بما يتوافق مع الأطر العالمية.',
    'services.governance.title': 'حوكمة الشركات',
    'services.governance.desc': 'فعالية مجلس الإدارة وأطر إدارة المخاطر وبرامج الامتثال وتحسين هيكل الحوكمة للمؤسسات.',
    'services.digital.title': 'التحول الرقمي',
    'services.digital.desc': 'خرائط طريق تكنولوجية استراتيجية ورقمنة العمليات وإدارة التغيير وأطر الابتكار للتميز المؤسسي.',
    'services.training.title': 'التدريب والتطوير',
    'services.training.desc': 'برامج التطوير المهني والتدريب القيادي وورش العمل التقنية وحلول التعلم المخصصة للفرق.',
    'services.ai.title': 'حلول الذكاء الاصطناعي',
    'services.ai.desc': 'استشارات استراتيجية الذكاء الاصطناعي ودعم التنفيذ والتدريب لمساعدة المؤسسات على الاستفادة من الذكاء الاصطناعي بفعالية.',
    // Sectors
    'sectors.title': 'القطاعات التي نخدمها',
    'sectors.subtitle': 'من البلديات والمدارس إلى المصانع واللوجستيات والرعاية الصحية: نتحدث لغة قطاعك.',
    'sectors.government': 'الحكومة',
    'sectors.healthcare': 'الرعاية الصحية',
    'sectors.finance': 'المالية',
    'sectors.energy': 'الطاقة',
    'sectors.education': 'التعليم',
    'sectors.technology': 'التكنولوجيا',
    // About
    'about.title': 'عن رواد الفكر الدولية',
    'about.subtitle': 'مستشارون يبنون، ومهندسون يفهمون الاستراتيجية.',
    'about.story': 'تأسست رواد الفكر الدولية في عمّان، وعلى مدى أكثر من 15 عاماً ساعدت المؤسسات في المنطقة على نيل الشهادات الدولية، وبناء استراتيجيات أوضح، وحوكمة أكثر ثقة، واليوم نبني أيضاً الأنظمة الرقمية التي تُدار بها.',
    'about.mission': 'مهمتنا',
    'about.missionText': 'أن نوصل كل مؤسسة نخدمها إلى معايير التميّز الدولية، عبر استشارات عملية وأنظمة رقمية تحقق نتائج قابلة للقياس.',
    'about.vision': 'رؤيتنا',
    'about.visionText': 'أن نكون الشريك الأكثر ثقة في المنطقة للتميّز المؤسسي، حيث تلتقي الاستراتيجية بالمعايير والتقنية.',
    'about.values': 'قيمنا',
    'about.value1': 'التميز',
    'about.value2': 'النزاهة',
    'about.value3': 'الابتكار',
    'about.value4': 'الشراكة',
    // Academy
    'academy.title': 'أكاديمية رواد الفكر',
    'academy.subtitle': 'برامج تطوير مهني صممها خبراء الصناعة',
    'academy.enroll': 'سجل الآن',
    'academy.enrolled': 'مسجل',
    'academy.loginRequired': 'سجل دخول للتسجيل',
    // Insights
    'insights.title': 'المقالات والقيادة الفكرية',
    'insights.subtitle': 'وجهات نظر الخبراء حول اتجاهات الصناعة وأفضل الممارسات',
    'insights.readMore': 'اقرأ المزيد',
    'insights.minRead': 'دقائق قراءة',
    // Case Studies
    'caseStudies.title': 'دراسات الحالة',
    'caseStudies.subtitle': 'نتائج حقيقية لمؤسسات حقيقية',
    'caseStudies.challenge': 'التحدي',
    'caseStudies.solution': 'الحل',
    'caseStudies.results': 'النتائج',
    // Careers
    'careers.title': 'انضم إلى فريقنا',
    'careers.subtitle': 'ابنِ مسيرتك المهنية مع شركة الاستشارات الرائدة في منطقة الشرق الأوسط',
    'careers.apply': 'قدم الآن',
    'careers.department': 'القسم',
    'careers.location': 'الموقع',
    'careers.type': 'النوع',
    // Contact
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'أخبرنا إلى أين تريد الوصول، وسنرسم لك أقصر طريق ونسير فيه معك.',
    'contact.name': 'الاسم الكامل',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'رقم الهاتف',
    'contact.company': 'اسم الشركة',
    'contact.service': 'الخدمة المطلوبة',
    'contact.message': 'رسالتك',
    'contact.send': 'إرسال الرسالة',
    'contact.success': 'تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.',
    'contact.address': 'عمّان، الأردن',
    'contact.selectService': 'اختر خدمة',
    // Footer
    'footer.description': 'استشارات إدارية وحلول رقمية من عمّان: شهادات الأيزو، والتخطيط الاستراتيجي، والحوكمة، ومنصات الويب التي تجعلها واقعاً.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.services': 'الخدمات',
    'footer.contact': 'اتصل بنا',
    'footer.rights': 'جميع الحقوق محفوظة.',
    // Share
    'share.button': 'مشاركة',
    'share.title': 'مشاركة هذه الصفحة',
    'share.description': 'يمكن لأي شخص لديه هذا الرابط فتح الصفحة التي تشاهدها الآن.',
    'share.linkLabel': 'رابط الصفحة',
    'share.copy': 'نسخ الرابط',
    'share.copied': 'تم نسخ الرابط',
    'share.copyFailed': 'تعذّر نسخ الرابط. حدّده وانسخه يدوياً.',
    'share.native': 'خيارات أخرى',
    'share.nativeFailed': 'تم إلغاء المشاركة.',
    'share.whatsapp': 'واتساب',
    'share.linkedin': 'لينكدإن',
    'share.email': 'البريد الإلكتروني',
    'share.emailSubject': 'رواد الفكر الدولية',
    'share.openInNewTab': 'فتح الرابط',
    // Common
    'common.loading': 'جاري التحميل...',
    'common.viewAll': 'عرض الكل',
  },
};

const I18nContext = createContext<I18nContextType | null>(null);

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
};

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('pioneers-lang');
    return (saved === 'ar' ? 'ar' : 'en') as Language;
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('pioneers-lang', newLang);
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <I18nContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </I18nContext.Provider>
  );
};