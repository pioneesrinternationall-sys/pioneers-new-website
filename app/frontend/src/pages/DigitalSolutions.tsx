import React from 'react';
import { Gauge, Zap, TrendingUp, RefreshCcw, Check } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { digitalServices } from '@/data/services';
import { Reveal, SectionHeading, CtaLink } from '@/components/site/primitives';
import { PageHero, ContactBand } from '@/components/site/sections';
import { StrategyDashboard, EducationMock, DevicesMock } from '@/components/site/PlatformMockups';
import Platforms from '@/components/site/Platforms';

const AppMock: React.FC = () => (
  <div className="glass-dark mx-auto max-w-sm rounded-[2rem] p-4" dir="ltr" aria-hidden="true">
    <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/20" />
    <div className="space-y-3">
      <div className="h-28 rounded-2xl bg-gradient-to-br from-[#FD9D35]/80 to-[#EF8616]/40" />
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-16 rounded-xl bg-white/[0.07]" />
        ))}
      </div>
      {[70, 55, 85].map((w) => (
        <div key={w} className="flex items-center gap-3 rounded-xl bg-white/[0.05] p-3">
          <div className="h-8 w-8 rounded-lg bg-white/10" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 rounded bg-white/25" style={{ width: `${w}%` }} />
            <div className="h-2 w-1/3 rounded bg-white/10" />
          </div>
        </div>
      ))}
      <div className="h-11 rounded-xl bg-[#FD9D35]" />
    </div>
  </div>
);

const AutomationMock: React.FC = () => {
  const steps = ['Request', 'Review', 'AI check', 'Approve', 'Report'];
  return (
    <div className="glass-dark rounded-2xl p-6" dir="ltr" aria-hidden="true">
      <div className="mb-5 flex items-center justify-between text-[11px] text-slate-400">
        <span>Automated workflow</span>
        <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 font-semibold text-emerald-300">Live</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        {steps.map((st, i) => (
          <React.Fragment key={st}>
            <div className={`flex h-14 flex-1 items-center justify-center rounded-xl text-[11px] font-semibold ${i === 2 ? 'bg-[#FD9D35] text-[#022B47]' : 'bg-white/[0.07] text-slate-200'}`}>{st}</div>
            {i < steps.length - 1 && <div className="h-px w-3 bg-[#FD9D35]/60" />}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[['1,284', 'Tasks automated'], ['97%', 'On-time'], ['24/7', 'Processing']].map(([v, k]) => (
          <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
            <div className="font-display text-lg font-bold text-white">{v}</div>
            <div className="text-[11px] text-slate-400">{k}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {[80, 64, 92].map((w) => (
          <div key={w} className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <div className="grow-bar h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-300" style={{ ['--w' as string]: `${w}%` } as React.CSSProperties} />
          </div>
        ))}
      </div>
    </div>
  );
};

const visualFor = (id: string) => {
  switch (id) {
    case 'strategic-planning-systems':
      return <StrategyDashboard />;
    case 'education-management-systems':
      return <EducationMock />;
    case 'website-design':
      return <DevicesMock className="mx-auto max-w-md pb-8 pe-4" />;
    case 'mobile-apps':
      return <AppMock />;
    case 'ai-digital-transformation':
      return <AutomationMock />;
    default:
      return <StrategyDashboard />;
  }
};

const DigitalSolutions: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';

  const values = [
    { icon: Gauge, t: ar ? 'كفاءة تشغيلية' : 'Operational efficiency', d: ar ? 'إجراءات أقصر وأخطاء أقل.' : 'Shorter processes and fewer errors.' },
    { icon: Zap, t: ar ? 'أتمتة' : 'Automation', d: ar ? 'المهام المتكررة تُنجز تلقائياً.' : 'Repetitive work handled automatically.' },
    { icon: TrendingUp, t: ar ? 'إنتاجية' : 'Productivity', d: ar ? 'فرق تركّز على العمل ذي القيمة.' : 'Teams focused on work that matters.' },
    { icon: RefreshCcw, t: ar ? 'تحول رقمي' : 'Digital transformation', d: ar ? 'بيانات لحظية لقرارات أفضل.' : 'Real-time data for better decisions.' },
  ];

  return (
    <Layout>
      <PageHero
        crumb={ar ? 'الحلول الرقمية' : 'Digital Solutions'}
        eyebrow={ar ? 'القسم B' : 'Division B'}
        title={
          ar ? (
            <>
              الحلول الرقمية <span className="text-orange-grad">والخدمات التقنية</span>
            </>
          ) : (
            <>
              Digital Solutions &amp; <span className="text-orange-grad">Technology Services</span>
            </>
          )
        }
        desc={
          ar
            ? 'نصمّم ونطوّر البرمجيات التي تحتاجها المؤسسات الحديثة: تطبيقات الويب، وأنظمة التخطيط الاستراتيجي، وأنظمة التعليم، والمواقع، وتطبيقات الجوال.'
            : 'We design and develop the software modern organisations run on: web applications, strategic planning systems, education platforms, websites and mobile apps.'
        }
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <CtaLink to="/contact">{ar ? 'ناقش مشروعك معنا' : 'Discuss your project'}</CtaLink>
        </div>
      </PageHero>

      {/* Value */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-[0_30px_80px_-40px_rgba(1,64,104,0.45)] sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 80} className="bg-white p-7">
              <Icon className="h-6 w-6 text-[#FD9D35]" aria-hidden="true" />
              <div className="mt-4 font-display text-lg font-bold text-[#022B47]">{t}</div>
              <div className="mt-1 text-[15px] text-slate-500">{d}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Our own live platforms */}
      <Platforms />

      {/* Services */}
      <section className="bg-[#F3F6F9] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={ar ? 'ما نبنيه' : 'What we build'}
            title={ar ? 'ستة مجالات رقمية، بمعايير الجودة نفسها' : 'Six digital practices, one standard of quality'}
          />
          <div className="mt-16 space-y-8">
            {digitalServices.map((s, i) => {
              const Icon = s.icon;
              const flip = i % 2 === 1;
              return (
                <article key={s.id} id={s.id} className="scroll-mt-28">
                  <Reveal className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-[#F4F7FA] p-7 sm:p-12 lg:grid-cols-2 lg:gap-16">
                    <div className={flip ? 'lg:order-2' : ''}>
                      <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#014068] text-white">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="font-display text-sm font-bold text-[#EF8616]">0{i + 1}</span>
                      </div>
                      <h3 className="mt-6 font-display text-2xl font-bold text-[#022B47] sm:text-3xl">{L(s.title, lang)}</h3>
                      <p className="mt-3 text-lg font-medium text-slate-700">{L(s.summary, lang)}</p>
                      <p className="mt-4 leading-relaxed text-slate-600">{L(s.value, lang)}</p>
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {(ar ? s.features.ar : s.features.en).map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EF8616]" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <CtaLink to="/contact" variant="navy">
                          {ar ? 'اطلب عرضاً' : 'Request a proposal'}
                        </CtaLink>
                      </div>
                    </div>
                    <div className={`rounded-3xl bg-[#022B47] p-5 sm:p-8 ${flip ? 'lg:order-1' : ''}`}>{visualFor(s.id)}</div>
                  </Reveal>
                </article>
              );
            })}
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            {ar ? 'الواجهات المعروضة توضيحية لأنواع الأنظمة التي نطوّرها.' : 'Interfaces shown are illustrative of the kinds of systems we build.'}
          </p>
        </div>
      </section>

      <ContactBand
        title={ar ? 'لديك فكرة نظام أو موقع؟' : 'Have a system or website in mind?'}
        desc={
          ar
            ? 'أخبرنا بما تحتاجه وسنقترح الحل المناسب ونطاق العمل والجدول الزمني.'
            : 'Tell us what you need and we will propose the right solution, scope and timeline.'
        }
      />
    </Layout>
  );
};

export default DigitalSolutions;
