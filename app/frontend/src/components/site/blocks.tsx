import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Globe2, Layers, Users2, Award } from 'lucide-react';
import { certificatesHeadline } from '@/data/certifiedClients';
import { countries } from '@/data/profile';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { isoStandards, isoProcess, digitalServices } from '@/data/services';
import { Reveal, CountUp, SectionHeading, CtaLink, DirArrow, Eyebrow } from './primitives';
import { StrategyDashboard, EducationMock, DevicesMock } from './PlatformMockups';

/* ───────────── Statistics ───────────── */
export const StatsBand: React.FC<{ overlap?: boolean }> = ({ overlap = true }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const items = [
    { icon: Users2, big: <CountUp value="120+" />, label: ar ? 'شركة ومؤسسة خدمناها' : 'Companies served' },
    { icon: Award, big: <CountUp value={certificatesHeadline} />, label: ar ? 'شهادة حققها عملاؤنا منذ 2023' : 'certificates achieved by clients since 2023' },
    { icon: Globe2, big: <CountUp value={String(countries.length)} />, label: ar ? 'دول في الشرق الأوسط وأوروبا' : 'countries across the Middle East & Europe' },
    { icon: Layers, big: <CountUp value="30+" />, label: ar ? 'عاماً من خبرة المؤسس' : 'years of founder leadership experience' },
  ];
  return (
    <section className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${overlap ? '-mt-16' : ''}`}>
      <div className="grid gap-px overflow-hidden rounded-3xl border border-slate-200/70 bg-slate-200/70 shadow-[0_30px_80px_-40px_rgba(1,64,104,0.45)] grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <Reveal key={i} delay={i * 90} className="relative bg-white p-5 sm:p-8">
              <Icon className="mb-3 h-5 w-5 text-[#FD9D35] sm:mb-5 sm:h-6 sm:w-6" aria-hidden="true" />
              <div className="font-display text-2xl font-extrabold text-[#014068] sm:text-[2.1rem]">{it.big}</div>
              <div className="mt-1.5 text-[13px] leading-snug text-slate-500 sm:mt-2 sm:text-[15px]">{it.label}</div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

/* ───────────── The two divisions ───────────── */
export const Divisions: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'قسمان متكاملان' : 'Two integrated divisions'}
          title={ar ? 'من المعايير الدولية إلى الأنظمة الرقمية' : 'From international standards to digital systems'}
          desc={
            ar
              ? 'نساعد المؤسسات على بناء أنظمة إدارة معتمدة دولياً، ثم نمنحها الأدوات الرقمية التي تجعل الأداء الممتاز عادة يومية.'
              : 'We help organisations build internationally recognised management systems — then give them the digital tools that make excellent performance a daily habit.'
          }
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal className="card-lift relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#F4F7FA] p-8 sm:p-12">
            <div className="dot-pattern absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative">
              <div className="font-display text-sm font-bold text-[#EF8616]">A</div>
              <h3 className="mt-3 font-display text-3xl font-bold text-[#022B47] sm:text-4xl">
                {ar ? 'الاستشارات وأنظمة إدارة الأيزو' : 'Business Consulting & ISO Management Systems'}
              </h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
                {ar
                  ? 'نرافق الشركات والمصانع والمؤسسات من التقييم الأولي حتى الحصول على شهادة الأيزو، مع تنسيق التدقيق عبر شركائنا من جهات منح الشهادات الدولية.'
                  : 'We guide companies, factories and institutions from initial assessment to ISO certification — coordinating audits through our international certification-body partners.'}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {isoStandards.slice(0, 9).map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/iso-consulting#${s.id}`}
                      className="inline-block rounded-full border border-[#014068]/15 bg-white px-4 py-2 text-sm font-semibold text-[#014068] transition-colors hover:border-[#FD9D35] hover:text-[#EF8616]"
                    >
                      {s.code}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[15px] leading-relaxed text-slate-600">
                {ar
                  ? 'إضافة إلى الاستشارات الإدارية والمالية، ودراسات الجدوى وأبحاث السوق، وإدارة المشاريع، والحوكمة والاستدامة، والتوظيف الاحترافي.'
                  : 'Plus administrative and financial consulting, feasibility and market studies, project management, governance and ESG, and professional recruitment.'}{' '}
                <Link to="/iso-consulting#business-consulting" className="font-semibold text-[#014068] underline-offset-4 hover:underline">
                  {ar ? 'كل الاستشارات' : 'All consulting services'}
                </Link>
              </p>
              <div className="mt-10">
                <CtaLink to="/iso-consulting" variant="navy">
                  {ar ? 'خدمات الأيزو والاستشارات' : 'ISO & Business Consulting'}
                </CtaLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="card-lift bg-brand-hero relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12">
            <div className="grid-lines absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <div className="font-display text-sm font-bold text-[#FFB460]">B</div>
              <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                {ar ? 'الحلول الرقمية والخدمات التقنية' : 'Digital Solutions & Technology Services'}
              </h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
                {ar
                  ? 'نصمّم ونطوّر تطبيقات الويب، وأنظمة التخطيط الاستراتيجي، وأنظمة إدارة التعليم، والمواقع والتطبيقات التي ترفع الكفاءة وتؤتمت العمل.'
                  : 'We design and build web applications, strategic planning systems, education management systems, websites and apps that raise efficiency and automate work.'}
              </p>
              <ul className="mt-8 space-y-3">
                {digitalServices.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.id}>
                      <Link to={`/digital-solutions#${s.id}`} className="group flex items-center gap-3 text-[15px] font-medium text-slate-200 hover:text-white">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#FFB460]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {L(s.title, lang)}
                        <DirArrow className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-10">
                <CtaLink to="/digital-solutions">{ar ? 'الحلول الرقمية' : 'Digital Solutions'}</CtaLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ───────────── ISO delivery process ───────────── */
export const IsoProcess: React.FC<{ tone?: 'light' | 'mist' }> = ({ tone = 'mist' }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section id="how-we-work" className={`scroll-mt-24 py-24 sm:py-28 ${tone === 'mist' ? 'bg-[#F4F7FA]' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'منهجية العمل' : 'Our delivery process'}
          title={ar ? 'ثماني مراحل واضحة من التقييم حتى الشهادة' : 'Eight clear stages from assessment to certificate'}
          desc={
            ar
              ? 'منهجية مجرّبة تجعل الطريق إلى الشهادة واضحاً وقابلاً للتخطيط، وتضمن نظاماً يعمل فعلاً بعد التدقيق.'
              : 'A proven method that makes the road to certification clear and predictable — and leaves you with a system that keeps working after the audit.'
          }
        />
        <ol className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {isoProcess.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="li" key={i} delay={(i % 4) * 90} className="card-lift relative rounded-3xl border border-slate-200 bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#014068] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-[#FD9D35]/25">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-[#022B47]">{L(s.title, lang)}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{L(s.desc, lang)}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

/* ───────────── Digital showcase (interactive) ───────────── */
export const DigitalShowcase: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [active, setActive] = useState(1);
  const s = digitalServices[active];
  const visual =
    s.id === 'education-management-systems' ? <EducationMock /> : s.id === 'website-design' || s.id === 'mobile-apps' ? <DevicesMock className="mx-auto max-w-md pb-8 pe-4" /> : <StrategyDashboard />;

  return (
    <section className="bg-brand-hero relative isolate overflow-hidden py-24 text-white sm:py-32">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="dark"
          eyebrow={ar ? 'الحلول الرقمية' : 'Digital solutions'}
          title={
            ar ? (
              <>
                تقنية مبنية <span className="text-orange-grad">بعقل استشاري</span>
              </>
            ) : (
              <>
                Technology built <span className="text-orange-grad">with a consultant’s mind</span>
              </>
            )
          }
          desc={
            ar
              ? 'نفهم الإجراءات والمعايير قبل كتابة سطر برمجي واحد؛ لذلك تأتي أنظمتنا عملية، وتوفّر الوقت، وتؤتمت العمل، وترفع الإنتاجية.'
              : 'We understand processes and standards before we write a line of code — so our systems are practical, save time, automate work and lift productivity.'
          }
        />
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div role="tablist" aria-label={ar ? 'الحلول الرقمية' : 'Digital solutions'} className="space-y-2">
            {digitalServices.map((d, i) => {
              const Icon = d.icon;
              const on = i === active;
              return (
                <button
                  key={d.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`w-full rounded-2xl border p-5 text-start transition-all duration-300 ${
                    on ? 'border-[#FD9D35]/50 bg-white/[0.07]' : 'border-transparent hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? 'bg-[#FD9D35] text-[#022B47]' : 'bg-white/10 text-[#FFB460]'}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-semibold">{L(d.title, lang)}</span>
                  </div>
                  <div className={`grid transition-all duration-500 ${on ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="overflow-hidden ps-[3.75rem] text-[15px] leading-relaxed text-slate-300">{L(d.value, lang)}</p>
                  </div>
                </button>
              );
            })}
            <div className="ps-5 pt-6">
              <CtaLink to={`/digital-solutions#${s.id}`} variant="outline-light">
                {ar ? 'تفاصيل الحل' : 'Explore this solution'}
              </CtaLink>
            </div>
          </div>
          <div key={s.id} className="animate-zoom-in relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[#FD9D35]/10 blur-3xl" aria-hidden="true" />
            {visual}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────────── Why Pioneers ───────────── */
export const WhyPioneers: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const reasons = [
    {
      t: { en: 'Local insight, global standards', ar: 'فهم محلي ومعايير عالمية' },
      d: { en: 'A partner that understands the local business environment and international requirements alike.', ar: 'شريك يفهم بيئة الأعمال المحلية والمتطلبات الدولية معاً.' },
    },
    {
      t: { en: 'Recognised international affiliations', ar: 'ارتباطات دولية معترف بها' },
      d: { en: 'AAA accreditation, Exemplar Global recognition and exclusive AEBA representation in MENA — plus agreements with IAF-accredited certification bodies.', ar: 'اعتماد AAA، واعتراف Exemplar Global، والتمثيل الحصري لـ AEBA في المنطقة، واتفاقيات مع جهات منح معتمدة من IAF.' },
    },
    {
      t: { en: 'Full sector coverage', ar: 'تغطية شاملة للقطاعات' },
      d: { en: 'From healthcare and education to manufacturing, hospitality, finance and NGOs.', ar: 'من الرعاية الصحية والتعليم إلى الصناعة والضيافة والمالية والمنظمات غير الربحية.' },
    },
    {
      t: { en: 'Proven success across countries', ar: 'نجاحات مثبتة في عدة دول' },
      d: { en: 'Success stories in Jordan, Saudi Arabia, the UAE and beyond.', ar: 'قصص نجاح في الأردن والسعودية والإمارات وغيرها.' },
    },
    {
      t: { en: 'Consulting and technology under one roof', ar: 'الاستشارات والتقنية تحت سقف واحد' },
      d: { en: 'The partner that builds your management system can also digitise it.', ar: 'الشريك الذي يبني نظامك الإداري قادر أيضاً على رقمنته.' },
    },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow className="mb-5">{ar ? 'لماذا رواد الفكر' : 'Why choose Pioneers'}</Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-[1.15] text-[#022B47] sm:text-4xl lg:text-5xl text-balance">
            {ar ? (
              <>
                شريك واحد للمعايير <span className="text-[#EF8616]">والتقنية</span>.
              </>
            ) : (
              <>
                One partner for standards <span className="text-[#EF8616]">and technology</span>.
              </>
            )}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            {ar
              ? 'نجمع خبرة أنظمة الإدارة الدولية مع قدرات تطوير البرمجيات، لنقدّم نتائج ملموسة تدوم بعد انتهاء المشروع.'
              : 'We combine international management-system expertise with software development capability to deliver tangible results that last beyond the project.'}
          </p>
          <div className="mt-8">
            <CtaLink to="/about" variant="outline-dark">
              {ar ? 'تعرّف علينا' : 'About Pioneers'}
            </CtaLink>
          </div>
        </Reveal>
        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {reasons.map((r, i) => (
            <Reveal as="li" key={i} delay={i * 70} className="group flex gap-6 py-7">
              <span className="font-display text-sm font-bold text-[#FD9D35]">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#022B47] transition-colors group-hover:text-[#014068]">{L(r.t, lang)}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{L(r.d, lang)}</p>
              </div>
              <Check className="ms-auto mt-1 h-5 w-5 shrink-0 text-[#FD9D35] opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};
