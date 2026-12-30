import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, Search } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { isoStandards, consultingServices, digitalServices } from '@/data/services';
import { readinessSectors } from '@/data/content';
import { certificatesHeadline } from '@/data/certifiedClients';
import { track } from '@/lib/analytics';

type Tab = 'iso' | 'consulting' | 'digital';

const POPULAR_ISO = ['iso-9001', 'iso-14001', 'iso-45001', 'iso-22000', 'iso-27001', 'iso-21001'];

/** Hero widget: pick what you need and go straight to the right next step. */
const ServiceFinder: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const navigate = useNavigate();

  const [tab, setTab] = useState<Tab>('iso');
  const [choice, setChoice] = useState<string>('');
  const [sector, setSector] = useState<string>('');

  const recommended = useMemo(() => readinessSectors.find((s) => s.id === sector)?.standards ?? [], [sector]);

  const chips = useMemo(() => {
    if (tab === 'iso')
      return isoStandards
        .filter((s) => POPULAR_ISO.includes(s.id))
        .map((s) => ({ id: s.id, label: s.code, hint: L(s.name, lang), hot: recommended.includes(s.code) }));
    if (tab === 'consulting') return consultingServices.slice(0, 6).map((s) => ({ id: s.id, label: L(s.title, lang), hint: '', hot: false }));
    return digitalServices.map((s) => ({ id: s.id, label: L(s.title, lang), hint: '', hot: false }));
  }, [tab, lang, recommended]);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'iso', label: ar ? 'شهادات الأيزو' : 'ISO certification' },
    { id: 'consulting', label: ar ? 'استشارات الأعمال' : 'Business consulting' },
    { id: 'digital', label: ar ? 'الحلول الرقمية' : 'Digital solutions' },
  ];

  const goContact = () => {
    track('finder_submit', { tab, service: choice || 'none' });
    navigate(choice ? `/contact?service=${encodeURIComponent(choice)}` : '/contact');
  };
  const goReadiness = () => {
    track('finder_readiness', { sector: sector || 'none' });
    navigate(sector ? `/iso-readiness?sector=${encodeURIComponent(sector)}` : '/iso-readiness');
  };

  return (
    <div className="w-full max-w-xl">
      {/* tabs */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={ar ? 'نوع الخدمة' : 'Type of service'}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => {
              setTab(t.id);
              setChoice('');
            }}
            className={`rounded-t-xl px-4 py-2.5 text-[13px] font-semibold transition-colors ${
              tab === t.id ? 'bg-white text-[#022B47]' : 'bg-white/10 text-white/80 backdrop-blur hover:bg-white/20'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* card */}
      <div className="rounded-2xl rounded-ss-none bg-white p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-6">
        {tab === 'iso' && (
          <label className="mb-4 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-[#FD9D35]">
            <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="sr-only">{ar ? 'قطاع مؤسستك' : 'Your sector'}</span>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full bg-transparent text-[15px] text-[#022B47] outline-none"
            >
              <option value="">{ar ? 'ما قطاع مؤسستك؟' : 'What is your sector?'}</option>
              {readinessSectors.map((s) => (
                <option key={s.id} value={s.id}>
                  {L(s.label, lang)}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="text-xs font-semibold uppercase tracking-label text-slate-500">
          {tab === 'iso'
            ? sector
              ? ar
                ? 'المعايير المقترحة لقطاعك مميّزة'
                : 'Suggested standards for your sector are highlighted'
              : ar
                ? 'أكثر المعايير طلباً'
                : 'Most requested standards'
            : ar
              ? 'اختر ما تحتاجه'
              : 'Choose what you need'}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChoice(choice === c.id ? '' : c.id)}
              title={c.hint || undefined}
              aria-pressed={choice === c.id}
              className={`rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all ${
                choice === c.id
                  ? 'border-[#014068] bg-[#014068] text-white'
                  : c.hot
                    ? 'border-[#FD9D35] bg-[#FD9D35]/10 text-[#B4600B]'
                    : 'border-slate-200 text-[#022B47] hover:border-[#014068]'
              }`}
              dir={tab === 'iso' ? 'ltr' : undefined}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={goContact}
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FD9D35] px-4 py-3.5 text-sm font-bold sm:px-5 sm:text-[15px] text-[#022B47] transition-colors hover:bg-[#FFB460] sm:flex-none"
          >
            {tab === 'iso' ? (ar ? 'اطلب عرض سعر' : 'Request a quote') : tab === 'consulting' ? (ar ? 'تحدّث مع مستشار' : 'Talk to a consultant') : ar ? 'ناقش مشروعك' : 'Discuss your project'}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
          {tab === 'iso' && (
            <button
              type="button"
              onClick={goReadiness}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-semibold sm:px-5 sm:text-[15px] text-[#022B47] transition-colors hover:border-[#014068] sm:flex-none"
            >
              <ClipboardCheck className="h-4 w-4 text-[#EF8616]" aria-hidden="true" />
              {ar ? 'فحص الجاهزية المجاني' : 'Free readiness check'}
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 text-[13px] font-medium text-white/70">
        {ar
          ? `+120 شركة · ${certificatesHeadline} شهادة منذ 2023 · 9 مستشارين داخل الفريق`
          : `120+ companies · ${certificatesHeadline} certificates since 2023 · 9 in-house consultants`}
      </p>
    </div>
  );
};

export default ServiceFinder;
