import type { Bi } from './company';

/** Dr. Wael's short videos, each answering one question. */
export interface AskVideo {
  id: string;
  question: Bi;
  /** file name in /public/videos (without extension); a .webp poster has the same name */
  file: string;
  shape: 'portrait' | 'square' | 'landscape';
  seconds: number;
  topic: 'iso' | 'strategy' | 'investment' | 'media';
  summary: Bi;
}

export const videoTopics: { id: AskVideo['topic']; label: Bi }[] = [
  { id: 'iso', label: { en: 'ISO & quality', ar: 'الأيزو والجودة' } },
  { id: 'strategy', label: { en: 'Management & strategy', ar: 'الإدارة والاستراتيجية' } },
  { id: 'investment', label: { en: 'Investment', ar: 'الاستثمار' } },
  { id: 'media', label: { en: 'In the media', ar: 'في الإعلام' } },
];

export const askVideos: AskVideo[] = [
  {
    id: 'fail',
    question: { en: 'Why do companies fail?', ar: 'ليش الشركات بتفشل؟' },
    file: 'ask-why-companies-fail',
    shape: 'portrait',
    seconds: 50,
    topic: 'strategy',
    summary: { en: 'Dr. Wael explains why companies really fail — often the problem starts inside the management itself, not in the market.', ar: 'د. وائل بيشرح ليش الشركات فعلاً بتفشل، وكيف المشكلة كثير مرات بتبدأ من داخل الإدارة نفسها مش من السوق.' },
  },
  {
    id: 'need-iso',
    question: { en: 'Does my company really need ISO?', ar: 'هل شركتي فعلاً بحاجة للأيزو؟' },
    file: 'ask-does-your-company-need-iso',
    shape: 'portrait',
    seconds: 52,
    topic: 'iso',
    summary: { en: 'What a quality management system actually changes in a company, and how to know whether yours needs one.', ar: 'شو بيغيّر نظام إدارة الجودة فعلياً بالشركة، وكيف بتعرف إذا شركتك بحاجة إله.' },
  },
  {
    id: 'iso-9001',
    question: { en: 'How do I get ISO 9001?', ar: 'كيف بحصل على شهادة ISO 9001؟' },
    file: 'ask-iso-9001',
    shape: 'portrait',
    seconds: 46,
    topic: 'iso',
    summary: { en: 'The steps to get ISO 9001 certified, and how the right preparation makes the journey easier.', ar: 'خطوات الحصول على شهادة ISO 9001، وكيف التحضير الصح بيسهّل الرحلة.' },
  },
  {
    id: 'consulting-cost',
    question: { en: 'Is consulting a cost or an investment?', ar: 'الاستشارة خسارة ولا استثمار؟' },
    file: 'ask-consulting-cost-or-investment',
    shape: 'square',
    seconds: 51,
    topic: 'strategy',
    summary: { en: 'Why good consulting is the fastest way to profit and the shortest route to your goals — not an expense.', ar: 'ليش الاستشارة الصح هي أسرع طريق للربح وأقصر طريق للهدف، مش مصروف.' },
  },
  {
    id: 'before-invest',
    question: { en: 'What should I check before investing in a project?', ar: 'شو لازم أعرف قبل ما أستثمر بأي مشروع؟' },
    file: 'ask-before-you-invest',
    shape: 'portrait',
    seconds: 56,
    topic: 'investment',
    summary: { en: 'Why a proper feasibility study comes before any investment: the market, the numbers and the risks.', ar: 'ليش دراسة الجدوى الصح لازم تسبق أي استثمار: السوق والأرقام والمخاطر.' },
  },
  {
    id: 'choose-consultant',
    question: { en: 'How do I choose the right consultancy?', ar: 'كيف بختار الجهة الاستشارية الصح؟' },
    file: 'ask-choosing-a-consultant',
    shape: 'landscape',
    seconds: 52,
    topic: 'strategy',
    summary: { en: 'Practical advice on choosing the right consultancy for your business, and following its recommendations.', ar: 'نصائح عملية لاختيار الجهة الاستشارية الصح لأعمالك، والالتزام بتوصياتها.' },
  },
  {
    id: 'exhibition',
    question: { en: 'Dr. Wael’s TV interview at the exhibition', ar: 'مقابلة د. وائل التلفزيونية في المعرض' },
    file: 'ask-exhibition-interview',
    shape: 'portrait',
    seconds: 94,
    topic: 'media',
    summary: { en: 'Dr. Wael Alkhatib, our CEO, speaks to TV at the Pioneers stand during an exhibition.', ar: 'د. وائل الخطيب، الرئيس التنفيذي، بمقابلة تلفزيونية من جناح رواد الفكر بالمعرض.' },
  },
];
