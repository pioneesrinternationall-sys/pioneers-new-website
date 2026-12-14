/**
 * Real project photographs: certificate handovers, signings, visits and events.
 * Images live in public/projects/. Captions only state what is known for certain.
 *
 * To add a photo: put it in public/projects/ (WebP/JPG, ~1600 px) and add an entry.
 */
import type { Bi } from './company';

export type ProjectCategory = 'certification' | 'partnership' | 'events';

export interface ProjectPhoto {
  slug: string;
  category: ProjectCategory;
  /** Client name, when known. */
  client?: Bi;
  caption: Bi;
  /** Pixel size, used to reserve space and avoid layout shift. */
  w: number;
  h: number;
  /** Shown on the homepage preview. */
  featured?: boolean;
}

export const projectCategories: { id: ProjectCategory | 'all'; label: Bi }[] = [
  { id: 'all', label: { en: 'All', ar: 'الكل' } },
  { id: 'certification', label: { en: 'Certificate Handovers', ar: 'تسليم الشهادات' } },
  { id: 'partnership', label: { en: 'Agreements & Meetings', ar: 'الاتفاقيات والاجتماعات' } },
  { id: 'events', label: { en: 'Events & Site Visits', ar: 'الفعاليات والزيارات الميدانية' } },
];

const medline: Bi = { en: 'Medline Medical Supplies', ar: 'ميدلاين للمستلزمات الطبية' };
const panorama: Bi = { en: 'Panorama Printing Press', ar: 'مطابع بانوراما' };
const esnad: Bi = { en: 'ESNAD for Businesses Development', ar: 'إسناد لتطوير الأعمال' };
const blueray: Bi = { en: 'BlueRay Web Solutions', ar: 'بلوراي لحلول الويب' };
const fintech: Bi = { en: 'JO Fintech Festival 2026', ar: 'مهرجان JO Fintech 2026' };

const handover: Bi = { en: 'Certificate handover', ar: 'تسليم الشهادة' };

export const projects: ProjectPhoto[] = [
  { slug: 'medline-iso9001-1', category: 'certification', client: medline, caption: { en: 'ISO 9001:2015 certificate handover', ar: 'تسليم شهادة ISO 9001:2015' }, w: 1200, h: 1600, featured: true },
  { slug: 'alarabia-iso45001', category: 'certification', client: { en: 'Alarabia Company for Projects Management & Oil Services', ar: 'الشركة العربية لإدارة المشاريع والخدمات النفطية' }, caption: { en: 'ISO 45001:2018 certificate handover', ar: 'تسليم شهادة ISO 45001:2018' }, w: 960, h: 1280, featured: true },
  { slug: 'panorama-certificate', category: 'certification', client: panorama, caption: handover, w: 865, h: 1280, featured: true },
  { slug: 'asas-plast-iso9001', category: 'certification', client: { en: 'ASAS Plastic Industries', ar: 'أساس للصناعات البلاستيكية' }, caption: { en: 'ISO 9001:2015 certificate handover', ar: 'تسليم شهادة ISO 9001:2015' }, w: 720, h: 626, featured: true },
  { slug: 'blueray-certificate', category: 'certification', client: blueray, caption: handover, w: 1280, h: 720, featured: true },
  { slug: 'qasr-alhadla-certificate', category: 'certification', client: { en: 'Qasr Al-Hadla Food Products Factory', ar: 'مصنع قصر الهدلة للمنتجات الغذائية' }, caption: handover, w: 648, h: 501, featured: true },
  { slug: 'alhaffer-certificate', category: 'certification', client: { en: 'AlHaffer Construction Contracting', ar: 'شركة الحفر للمقاولات الإنشائية' }, caption: handover, w: 694, h: 891, featured: true },
  { slug: 'medline-iso9001-2', category: 'certification', client: medline, caption: { en: 'Framed ISO 9001:2015 certificate', ar: 'شهادة ISO 9001:2015 بعد تأطيرها' }, w: 1200, h: 1600 },
  { slug: 'school-team-1', category: 'certification', caption: { en: 'Certification celebration with an educational institution’s team', ar: 'احتفال بالاعتماد مع فريق مؤسسة تعليمية' }, w: 1280, h: 960, featured: true },
  { slug: 'iso9001-handover-1', category: 'certification', caption: { en: 'ISO 9001:2015 certificate handover', ar: 'تسليم شهادة ISO 9001:2015' }, w: 1200, h: 1600 },
  { slug: 'iso9001-handover-2', category: 'certification', caption: handover, w: 721, h: 1600 },
  { slug: 'certificate-handover-3', category: 'certification', caption: handover, w: 960, h: 1280 },
  { slug: 'certificate-handover-4', category: 'certification', caption: handover, w: 694, h: 829 },
  { slug: 'certificate-handover-5', category: 'certification', caption: handover, w: 698, h: 931 },
  { slug: 'education-centre-2', category: 'certification', caption: { en: 'Certificate handover at an education centre', ar: 'تسليم شهادة في مركز تعليمي' }, w: 1200, h: 1600 },
  { slug: 'school-team-2', category: 'certification', caption: { en: 'Celebrating certification with the school team', ar: 'الاحتفال بالاعتماد مع فريق المدرسة' }, w: 1280, h: 960 },
  { slug: 'school-team-3', category: 'certification', caption: { en: 'Celebrating certification with the school team', ar: 'الاحتفال بالاعتماد مع فريق المدرسة' }, w: 1280, h: 960 },
  { slug: 'blueray-plaque', category: 'partnership', client: blueray, caption: { en: 'Appreciation plaque presentation', ar: 'تقديم درع تقدير' }, w: 1280, h: 720 },
  { slug: 'esnad-signing', category: 'partnership', client: esnad, caption: { en: 'Agreement signing', ar: 'توقيع الاتفاقية' }, w: 1392, h: 841, featured: true },
  { slug: 'esnad-meeting', category: 'partnership', client: esnad, caption: { en: 'Partnership meeting', ar: 'اجتماع شراكة' }, w: 1600, h: 719 },
  { slug: 'panorama-agreement', category: 'partnership', client: panorama, caption: { en: 'Partnership agreement', ar: 'اتفاقية شراكة' }, w: 1280, h: 960 },
  { slug: 'school-signing-1', category: 'partnership', caption: { en: 'Agreement signing with a school administration', ar: 'توقيع اتفاقية مع إدارة مدرسة' }, w: 1600, h: 702 },
  { slug: 'school-signing-2', category: 'partnership', caption: { en: 'Agreement signing with a school administration', ar: 'توقيع اتفاقية مع إدارة مدرسة' }, w: 1600, h: 702 },
  { slug: 'education-centre-1', category: 'partnership', caption: { en: 'Partnership handshake at an education centre', ar: 'مصافحة شراكة في مركز تعليمي' }, w: 1200, h: 1600 },
  { slug: 'partnership-handshake', category: 'partnership', caption: { en: 'Client partnership', ar: 'شراكة مع عميل' }, w: 1200, h: 1600 },
  { slug: 'appreciation-plaque', category: 'partnership', caption: { en: 'Appreciation plaque presentation', ar: 'تقديم درع تقدير' }, w: 1200, h: 1600 },
  { slug: 'solar-site-visit', category: 'events', caption: { en: 'Site visit to a solar energy project', ar: 'زيارة ميدانية لمشروع طاقة شمسية' }, w: 1086, h: 1448 },
  { slug: 'jo-fintech-3', category: 'events', client: fintech, caption: { en: 'Participation in JO Fintech Festival 2026', ar: 'المشاركة في مهرجان JO Fintech 2026' }, w: 1280, h: 960 },
  { slug: 'jo-fintech-2', category: 'events', client: fintech, caption: { en: 'At the festival exhibition area', ar: 'في منطقة معرض المهرجان' }, w: 960, h: 1280 },
  { slug: 'jo-fintech-1', category: 'events', client: fintech, caption: { en: 'JO Fintech Festival 2026', ar: 'مهرجان JO Fintech 2026' }, w: 960, h: 1280 },
  { slug: 'activity-01', category: 'partnership', caption: { en: 'Client partnership meeting', ar: 'اجتماع شراكة مع عميل' }, w: 960, h: 720 },
  { slug: 'activity-02', category: 'certification', caption: { en: 'Certificates and appreciation plaques', ar: 'شهادات ودروع تقدير' }, w: 768, h: 576 },
  { slug: 'activity-03', category: 'partnership', caption: { en: 'Appreciation plaque presentation', ar: 'تقديم درع تقدير' }, w: 576, h: 768 },
  { slug: 'activity-04', category: 'certification', caption: { en: 'Certificate handover', ar: 'تسليم الشهادة' }, w: 576, h: 768 },
  { slug: 'activity-05', category: 'events', caption: { en: 'At an exhibition', ar: 'خلال أحد المعارض' }, w: 750, h: 488 },
  { slug: 'activity-06', category: 'partnership', caption: { en: 'Appreciation plaque presentation', ar: 'تقديم درع تقدير' }, w: 420, h: 560 },
  { slug: 'activity-07', category: 'events', caption: { en: 'Pioneers team at an exhibition stand', ar: 'فريق رواد الفكر في جناح أحد المعارض' }, w: 800, h: 536 },
  { slug: 'activity-08', category: 'partnership', caption: { en: 'Appreciation plaque presentation', ar: 'تقديم درع تقدير' }, w: 600, h: 800 },
  { slug: 'activity-09', category: 'certification', caption: { en: 'Certificate handover', ar: 'تسليم الشهادة' }, w: 420, h: 560 },
  { slug: 'activity-10', category: 'certification', caption: { en: 'Certificate handover', ar: 'تسليم الشهادة' }, w: 768, h: 576 },
  { slug: 'activity-11', category: 'events', caption: { en: 'Client site visit', ar: 'زيارة لموقع أحد العملاء' }, w: 768, h: 576 },
  { slug: 'activity-12', category: 'events', caption: { en: 'Honoured at the Arab International Exhibition', ar: 'تكريم في المعرض العربي الدولي' }, w: 800, h: 533 },
];

export const projectSrc = (p: ProjectPhoto) => `/projects/${p.slug}.webp`;
