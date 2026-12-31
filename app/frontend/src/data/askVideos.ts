import type { Bi } from './company';

/** Dr. Wael's short videos, each answering one question. */
export interface AskVideo {
  id: string;
  question: Bi;
  /** file name in /public/videos (without extension); a .webp poster has the same name */
  file: string;
  shape: 'portrait' | 'square' | 'landscape';
  seconds: number;
}

export const askVideos: AskVideo[] = [
  {
    id: 'fail',
    question: { en: 'Why do companies fail?', ar: 'ليش الشركات بتفشل؟' },
    file: 'ask-why-companies-fail',
    shape: 'portrait',
    seconds: 50,
  },
  {
    id: 'need-iso',
    question: { en: 'Does my company really need ISO?', ar: 'هل شركتي فعلاً بحاجة للأيزو؟' },
    file: 'ask-does-your-company-need-iso',
    shape: 'portrait',
    seconds: 52,
  },
  {
    id: 'iso-9001',
    question: { en: 'How do I get ISO 9001?', ar: 'كيف بحصل على شهادة ISO 9001؟' },
    file: 'ask-iso-9001',
    shape: 'portrait',
    seconds: 46,
  },
  {
    id: 'consulting-cost',
    question: { en: 'Is consulting a cost or an investment?', ar: 'الاستشارة خسارة ولا استثمار؟' },
    file: 'ask-consulting-cost-or-investment',
    shape: 'square',
    seconds: 51,
  },
  {
    id: 'before-invest',
    question: { en: 'What should I check before investing in a project?', ar: 'شو لازم أعرف قبل ما أستثمر بأي مشروع؟' },
    file: 'ask-before-you-invest',
    shape: 'portrait',
    seconds: 56,
  },
  {
    id: 'choose-consultant',
    question: { en: 'How do I choose the right consultancy?', ar: 'كيف بختار الجهة الاستشارية الصح؟' },
    file: 'ask-choosing-a-consultant',
    shape: 'landscape',
    seconds: 52,
  },
  {
    id: 'exhibition',
    question: { en: 'Dr. Wael’s TV interview at the exhibition', ar: 'مقابلة د. وائل التلفزيونية في المعرض' },
    file: 'ask-exhibition-interview',
    shape: 'portrait',
    seconds: 94,
  },
];
