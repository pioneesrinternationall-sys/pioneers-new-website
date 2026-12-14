import React, { useState } from 'react';
import { Check, Eye, Target, BadgeCheck, Network, Landmark, HeartPulse, Banknote, GraduationCap, Factory, Truck, ChevronDown, Users, UtensilsCrossed } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { company, L } from '@/data/company';
import { consultingServices, consultantSpecialties, certificationAnnouncements, successPartners } from '@/data/services';
import { Reveal, SectionHeading, CtaLink, Eyebrow, BrandLogo } from './primitives';
import { vision, mission, foundation, slogan, countries } from '@/data/profile';
import { ProfileDownload } from './profile';
export { vision, mission };

/* ───────────── Company overview + vision & mission ───────────── */
export const CompanyOverview: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="bg-[#F4F7FA] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <Eyebrow className="mb-5">{ar ? 'لمحة عن شركتنا' : 'Company overview'}</Eyebrow>
            <h2 className="font-display text-3xl font-bold leading-[1.15] text-[#022B47] sm:text-4xl lg:text-[2.85rem] text-balance">
              {ar ? (
                <>
                  نحن <span className="text-[#EF8616]">شريكك للنجاح</span>
                </>
              ) : (
                <>
                  We are your <span className="text-[#EF8616]">partner for success</span>
                </>
              )}
            </h2>
            <p className="mt-4 font-display text-lg font-semibold text-[#014068]">{L(slogan, lang)}</p>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-600">
              <p>
                {ar
                  ? `تأسست ${L(company.name, lang)} عام ${foundation.year} في الأردن والمملكة المتحدة، على خبرة تتجاوز ثلاثة عقود في استشارات الأعمال والإدارة وضمان الجودة، بقيادة مؤسسها ${foundation.founder.ar}. نقدّم استشارات تجمع المعرفة العميقة بالمنطقة مع الالتزام بالمعايير العالمية، ونعمل بجدية على حل المشكلات مع عملائنا لا الاكتفاء بتقديم النصيحة.`
                  : `${L(company.name, lang)} was founded in ${foundation.year} in Jordan and the United Kingdom, built on more than three decades of expertise in business consulting, management and quality assurance under its founder, ${foundation.founder.en}. We combine deep regional knowledge with globally recognised standards — and we actively solve problems alongside our clients rather than simply advising.`}
              </p>
              <p>
                {ar
                  ? `نخدم المؤسسات في ${countries.length} دول في الشرق الأوسط وأوروبا عبر استشارات أنظمة الأيزو، والاستشارات الإدارية والمالية والاستراتيجية، وشبكة من المستشارين المعتمدين في ${consultantSpecialties.length} تخصصاً، وفريق رقمي يطوّر الأنظمة والمواقع والتطبيقات.`
                  : `We serve organisations in ${countries.length} countries across the Middle East and Europe through ISO management-system consulting, administrative, financial and strategic advisory, a network of accredited consultants in ${consultantSpecialties.length} specialisms, and a digital team that builds systems, websites and apps.`}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink to="/about" variant="navy">
                {ar ? 'المزيد عن رواد الفكر' : 'More about Pioneers'}
              </CtaLink>
              <ProfileDownload />
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={100} className="flex items-center justify-center rounded-[2rem] bg-white p-8 shadow-sm">
              <BrandLogo className="h-28 w-auto sm:h-32" />
            </Reveal>
            <Reveal delay={160} className="rounded-[2rem] bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-[#FD9D35]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#022B47]">{ar ? 'رؤيتنا' : 'Our Vision'}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-slate-600">{L(vision, lang)}</p>
            </Reveal>
            <Reveal delay={220} className="bg-brand-hero rounded-[2rem] p-8 text-white">
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-[#FFB460]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">{ar ? 'رسالتنا' : 'Our Mission'}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-slate-300">{L(mission, lang)}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────────── Business consulting services ───────────── */
export const ConsultingServicesGrid: React.FC<{ tone?: 'white' | 'mist' }> = ({ tone = 'white' }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="business-consulting" className={`scroll-mt-24 py-24 sm:py-28 ${tone === 'mist' ? 'bg-[#F4F7FA]' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'استشارات الأعمال' : 'Business consulting'}
          title={ar ? 'استشارات تغطي كل مراحل نمو عملك' : 'Consulting for every stage of your growth'}
          desc={
            ar
              ? 'إلى جانب أنظمة الأيزو، نقدّم استشارات إدارية ومالية ودراسات وخدمات أعمال متخصصة تدعم قراراتك وتوسّعك.'
              : 'Beyond ISO, we provide administrative and financial consulting, studies and specialist business services that support your decisions and expansion.'
          }
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {consultingServices.map((s, i) => {
            const Icon = s.icon;
            const isOpen = open === s.id;
            return (
              <Reveal key={s.id} delay={(i % 3) * 80}>
                <article id={s.id} className="card-lift flex h-full scroll-mt-28 flex-col rounded-3xl border border-slate-200 bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FD9D35]/15 text-[#EF8616]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#022B47]">{L(s.title, lang)}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{L(s.desc, lang)}</p>
                  <button
                    onClick={() => setOpen(isOpen ? null : s.id)}
                    aria-expanded={isOpen}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#014068] hover:text-[#EF8616]"
                  >
                    {ar ? 'ما يشمله' : "What's included"}
                    <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <div className={`grid transition-all duration-500 ${isOpen ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <ul className="space-y-2 overflow-hidden">
                      {(ar ? s.features.ar : s.features.en).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[14.5px] text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EF8616]" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ───────────── Accredited consultants network ───────────── */
export const ExpertNetwork: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="bg-brand-hero relative isolate overflow-hidden py-24 text-white sm:py-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FD9D35] text-[#022B47]">
            <Network className="h-7 w-7" aria-hidden="true" />
          </span>
          <Eyebrow tone="dark" className="mb-5 mt-8">
            {ar ? 'مستشارون معتمدون' : 'Accredited consultants'}
          </Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl text-balance">
            {ar ? `نخبة من المستشارين في ${consultantSpecialties.length} تخصصاً` : `An elite network of consultants across ${consultantSpecialties.length} specialisms`}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            {ar
              ? 'إذا احتجت إلى استشارة ودعم، نصلك فوراً بالمستشار المناسب، من الضرائب والتدقيق والقانون إلى التقنية والتسويق والاستثمار.'
              : 'When you need advice and support, we connect you straight away with the right consultant — from tax, audit and legal to technology, marketing and investment.'}
          </p>
          <div className="mt-8">
            <CtaLink to="/contact">{ar ? 'اطلب استشارة' : 'Request a consultation'}</CtaLink>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ul className="flex flex-wrap gap-2.5">
            {consultantSpecialties.map((c) => (
              <li
                key={c.en}
                className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-[14.5px] text-slate-200 transition-colors hover:border-[#FD9D35]/60 hover:bg-white/[0.09] hover:text-white"
              >
                {L(c, lang)}
              </li>
            ))}
            <li className="rounded-full border border-dashed border-white/25 px-4 py-2.5 text-[14.5px] text-slate-400">
              {ar ? 'واستشارات أخرى' : 'and other fields'}
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

/* ───────────── Certification announcements ───────────── */
export const CertificationAnnouncements: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'أبرز الإعلانات' : 'Recent announcements'}
          title={ar ? 'نبارك لعملائنا حصولهم على الشهادات' : 'Congratulations to our newly certified clients'}
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificationAnnouncements.map((c, i) => (
            <Reveal as="li" key={c.org.en} delay={(i % 3) * 80} className="card-lift flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#014068] text-[#FFB460]">
                <BadgeCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-lg font-bold text-[#022B47]">{L(c.org, lang)}</span>
                <span className="block text-sm font-semibold text-[#EF8616]" dir="ltr">
                  {c.standard}
                </span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

/* ───────────── Success partners (names) ───────────── */
export const SuccessPartners: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="bg-[#F4F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={ar ? 'شركاء النجاح' : 'Success partners'} title={ar ? 'انضم لشركاء النجاح' : 'Join our success partners'} />
        <Reveal className="mt-12">
          <ul className="flex flex-wrap justify-center gap-3">
            {successPartners.map((p) => (
              <li key={p.en} className="rounded-full border border-slate-200 bg-white px-6 py-3 font-display text-[15px] font-semibold text-[#014068] shadow-sm">
                {L(p, lang)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

/* ───────────── Industries served ───────────── */
export const Industries: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const items = [
    { icon: HeartPulse, t: { en: 'Healthcare', ar: 'الرعاية الصحية' }, d: { en: 'ISO 13485 compliance, patient-safety systems and hospital accreditation support.', ar: 'الامتثال لمعيار ISO 13485، وأنظمة سلامة المرضى، ودعم اعتماد المستشفيات.' } },
    { icon: GraduationCap, t: { en: 'Education', ar: 'التعليم' }, d: { en: 'ISO 21001 quality management for schools and universities, and modern governance frameworks.', ar: 'إدارة الجودة وفق ISO 21001 للمدارس والجامعات، وأطر حوكمة حديثة.' } },
    { icon: UtensilsCrossed, t: { en: 'Hospitality & Tourism', ar: 'الضيافة والسياحة' }, d: { en: 'ISO 22000 food safety and HSE frameworks that enhance guest experience in hotels and theme parks.', ar: 'سلامة الغذاء ISO 22000 وأطر الصحة والسلامة لتجربة ضيوف أفضل في الفنادق والمدن الترفيهية.' } },
    { icon: Banknote, t: { en: 'Banking & Finance', ar: 'البنوك والمالية' }, d: { en: 'ISO 31000 risk management and AML compliance that strengthen governance.', ar: 'إدارة المخاطر ISO 31000 والامتثال لمكافحة غسل الأموال بما يعزز الحوكمة.' } },
    { icon: Users, t: { en: 'NGOs & Charities', ar: 'المنظمات والجمعيات الخيرية' }, d: { en: 'ISO 9001-based systems for transparency, accountability and donor confidence.', ar: 'أنظمة مبنية على ISO 9001 للشفافية والمساءلة وثقة المانحين.' } },
    { icon: Factory, t: { en: 'Manufacturing & Agriculture', ar: 'الصناعة والزراعة' }, d: { en: 'ISO 9001, ISO 14001 and Lean Six Sigma to raise productivity and reduce waste.', ar: 'ISO 9001 وISO 14001 ولين سيكس سيجما لرفع الإنتاجية وتقليل الهدر.' } },
    { icon: Landmark, t: { en: 'Government & Municipalities', ar: 'الحكومة والبلديات' }, d: { en: 'Quality management that improves public-service performance.', ar: 'إدارة جودة ترفع أداء الخدمات العامة.' } },
    { icon: Truck, t: { en: 'Logistics, Contracting & Energy', ar: 'اللوجستيات والمقاولات والطاقة' }, d: { en: 'Integrated ISO 9001, 14001 and 45001 systems and project governance.', ar: 'أنظمة متكاملة ISO 9001 و14001 و45001 وحوكمة المشاريع.' } },
  ];
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'القطاعات' : 'Industries'}
          title={ar ? 'خبرة عميقة في القطاعات الرئيسية' : 'Deep expertise across key industries'}
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t.en} delay={(i % 4) * 70} className="group bg-white p-7 transition-colors hover:bg-[#F4F7FA]">
              <Icon className="h-7 w-7 text-[#014068] transition-colors group-hover:text-[#EF8616]" aria-hidden="true" />
              <h3 className="mt-5 font-display text-lg font-bold text-[#022B47]">{L(t, lang)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{L(d, lang)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
