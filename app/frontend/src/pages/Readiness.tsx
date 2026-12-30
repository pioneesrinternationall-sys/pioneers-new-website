import React, { useMemo, useState } from 'react';
import { getQueryParam } from '@/lib/query';
import { Check, RotateCcw, MessageCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { track } from '@/lib/analytics';
import { company, L } from '@/data/company';
import { readinessQuestions, readinessSectors } from '@/data/content';
import { PageHero } from '@/components/site/sections';
import { CtaLink, Reveal } from '@/components/site/primitives';

type Answer = 0 | 1 | 2;

const Readiness: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [sector, setSector] = useState<string>(() => {
    const q = getQueryParam('sector');
    return readinessSectors.some((s) => s.id === q) ? q : '';
  });
  const [answers, setAnswers] = useState<(Answer | null)[]>(() => readinessQuestions.map(() => null));
  const [done, setDone] = useState(false);

  const answered = answers.filter((a) => a !== null).length;
  const score = useMemo(() => Math.round((answers.reduce<number>((s, a) => s + (a ?? 0), 0) / (readinessQuestions.length * 2)) * 100), [answers]);
  const sec = readinessSectors.find((s) => s.id === sector) ?? readinessSectors[0];
  const gaps = readinessQuestions.filter((_, i) => answers[i] !== 2);

  const level =
    score >= 75
      ? { t: ar ? 'جاهزية عالية' : 'Well prepared', d: ar ? 'لديك أساس قوي. غالباً تحتاج إلى سدّ فجوات محددة وتدقيق داخلي قبل تدقيق المنح.' : 'You have a strong foundation. You will likely need to close specific gaps and run an internal audit before the certification audit.', c: '#16a34a' }
      : score >= 40
        ? { t: ar ? 'جاهزية متوسطة' : 'Partly prepared', d: ar ? 'بعض العناصر موجودة. تحليل الفجوات وتوثيق الإجراءات سيقرّبانك كثيراً من الشهادة.' : 'Some elements are in place. A gap analysis and documented processes will bring you much closer to certification.', c: '#EF8616' }
        : { t: ar ? 'بداية الطريق' : 'Early stage', d: ar ? 'هذه نقطة بداية جيدة. سنبني النظام معك خطوة بخطوة من التقييم الأولي حتى الشهادة.' : 'A good place to start. We will build the system with you step by step, from initial assessment to certificate.', c: '#014068' };

  const set = (i: number, v: Answer) => setAnswers((prev) => prev.map((a, j) => (j === i ? v : a)));
  const finish = () => {
    setDone(true);
    track('readiness_completed', { score, sector: sec.id });
    requestAnimationFrame(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const reset = () => {
    setAnswers(readinessQuestions.map(() => null));
    setDone(false);
  };

  const waText = encodeURIComponent(
    ar
      ? `مرحباً، أجريت تقييم الجاهزية للأيزو على موقعكم. النتيجة: ${score}%. القطاع: ${sec.label.ar}. المعايير المقترحة: ${sec.standards.join('، ')}. أود حجز تقييم أولي.`
      : `Hello, I completed the ISO readiness check on your website. Score: ${score}%. Sector: ${sec.label.en}. Suggested standards: ${sec.standards.join(', ')}. I would like to book an initial assessment.`
  );

  const opts: { v: Answer; t: string }[] = [
    { v: 2, t: ar ? 'نعم' : 'Yes' },
    { v: 1, t: ar ? 'جزئياً' : 'Partly' },
    { v: 0, t: ar ? 'لا' : 'No' },
  ];

  return (
    <Layout>
      <PageHero
        crumb={ar ? 'تقييم الجاهزية' : 'ISO readiness check'}
        eyebrow={ar ? 'أداة مجانية' : 'Free tool'}
        title={
          ar ? (
            <>
              هل مؤسستك <span className="text-orange-grad">جاهزة للأيزو؟</span>
            </>
          ) : (
            <>
              Is your organisation <span className="text-orange-grad">ready for ISO?</span>
            </>
          )
        }
        desc={
          ar
            ? 'أجب عن 10 أسئلة سريعة لتعرف نسبة جاهزيتك والمعايير الأنسب لقطاعك. إجاباتك تبقى في متصفحك.'
            : 'Answer 10 quick questions to see your readiness score and the standards that fit your sector. Your answers stay in your browser.'
        }
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* sector */}
          <Reveal className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <label htmlFor="sector" className="font-display text-lg font-bold text-[#022B47]">
              {ar ? '1. ما قطاع مؤسستك؟' : '1. What is your sector?'}
            </label>
            <select
              id="sector"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="mt-4 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[16px] text-[#022B47] focus:border-[#014068] focus:outline-none focus:ring-4 focus:ring-[#014068]/10"
            >
              <option value="">{ar ? 'اختر القطاع' : 'Choose a sector'}</option>
              {readinessSectors.map((s) => (
                <option key={s.id} value={s.id}>
                  {L(s.label, lang)}
                </option>
              ))}
            </select>
          </Reveal>

          {/* progress */}
          <div className="sticky top-[80px] z-10 mt-6 rounded-full bg-white/90 p-1 shadow-sm backdrop-blur">
            <div className="flex items-center gap-3 px-3 py-1.5 text-sm text-slate-600">
              <span className="whitespace-nowrap font-semibold text-[#014068]">
                {answered}/{readinessQuestions.length}
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <span className="block h-full rounded-full bg-gradient-to-r from-[#014068] to-[#FD9D35] transition-all duration-500" style={{ width: `${(answered / readinessQuestions.length) * 100}%` }} />
              </span>
            </div>
          </div>

          <ol className="mt-6 space-y-4">
            {readinessQuestions.map((q, i) => (
              <li key={q.en} className={`rounded-3xl border bg-white p-6 transition-colors ${answers[i] !== null ? 'border-[#014068]/20' : 'border-slate-200'}`}>
                <fieldset>
                  <legend className="font-medium text-[#022B47]">
                    <span className="me-2 font-display font-bold text-[#EF8616]">{i + 2}.</span>
                    {L(q, lang)}
                  </legend>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {opts.map((o) => {
                      const on = answers[i] === o.v;
                      return (
                        <button
                          key={o.v}
                          type="button"
                          onClick={() => set(i, o.v)}
                          aria-pressed={on}
                          className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                            on ? 'border-[#014068] bg-[#014068] text-white' : 'border-slate-200 text-slate-600 hover:border-[#014068]/40'
                          }`}
                        >
                          {o.t}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={finish}
              disabled={answered < readinessQuestions.length || !sector}
              className="inline-flex items-center gap-2 rounded-full bg-[#FD9D35] px-8 py-3.5 font-semibold text-[#022B47] shadow-[0_12px_30px_-12px_rgba(253,157,53,0.9)] transition-all hover:bg-[#FFB460] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              {ar ? 'اعرض النتيجة' : 'See my result'}
            </button>
            {(answered < readinessQuestions.length || !sector) && (
              <span className="text-sm text-slate-500">{ar ? 'اختر القطاع وأجب عن كل الأسئلة.' : 'Choose a sector and answer every question.'}</span>
            )}
          </div>

          {done && (
            <div id="result" className="animate-zoom-in mt-12 scroll-mt-28 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_80px_-40px_rgba(1,64,104,0.5)]" role="status">
              <div className="bg-brand-hero p-8 text-white sm:p-10">
                <div className="text-sm font-semibold uppercase tracking-label text-[#FFB460]">{ar ? 'نتيجتك' : 'Your result'}</div>
                <div className="mt-4 flex flex-wrap items-end gap-6">
                  <div className="font-display text-7xl font-extrabold">{score}%</div>
                  <div className="pb-2">
                    <div className="font-display text-2xl font-bold" style={{ color: level.c === '#014068' ? '#FFB460' : level.c }}>
                      {level.t}
                    </div>
                  </div>
                </div>
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#FFB460] to-[#FD9D35]" style={{ width: `${score}%` }} />
                </div>
                <p className="mt-5 text-lg text-slate-200">{level.d}</p>
              </div>
              <div className="grid gap-8 p-8 sm:grid-cols-2 sm:p-10">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#022B47]">{ar ? 'المعايير المقترحة لقطاعك' : 'Suggested standards for your sector'}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {sec.standards.map((s) => (
                      <li key={s} className="rounded-full bg-[#014068] px-4 py-2 text-sm font-semibold text-white" dir="ltr">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-slate-500">
                    {ar ? 'اقتراح عام؛ نحدد المعيار المناسب بدقة بعد التقييم الأولي.' : 'A general suggestion — we confirm the right standard after an initial assessment.'}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#022B47]">{ar ? 'أين تركّز أولاً' : 'Where to focus first'}</h3>
                  {gaps.length ? (
                    <ul className="mt-4 space-y-2 text-[15px] text-slate-600">
                      {gaps.slice(0, 4).map((g) => (
                        <li key={g.en} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD9D35]" />
                          {L(g, lang)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-[15px] text-slate-600">{ar ? 'لم تظهر فجوات واضحة. التدقيق الداخلي هو خطوتك التالية.' : 'No obvious gaps — an internal audit is your next step.'}</p>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-slate-100 p-8 sm:px-10">
                <CtaLink to="/contact">{ar ? 'اطلب تقييماً أولياً' : 'Request an initial assessment'}</CtaLink>
                <a
                  href={`${company.whatsappHref}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', { from: 'readiness' })}
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-[15px] font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {ar ? 'أرسل النتيجة عبر واتساب' : 'Send my result on WhatsApp'}
                </a>
                <button onClick={reset} className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-slate-500 hover:text-[#014068]">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  {ar ? 'إعادة التقييم' : 'Start again'}
                </button>
              </div>
            </div>
          )}
          <p className="mt-8 text-center text-sm text-slate-500">
            {ar
              ? 'هذا التقييم إرشادي ولا يغني عن تحليل الفجوات الكامل.'
              : 'This check is indicative and does not replace a full gap analysis.'}
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Readiness;
