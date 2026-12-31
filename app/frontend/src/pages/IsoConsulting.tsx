import React from 'react';
import { Factory, Building2, GraduationCap, HeartPulse, Info } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { isoStandards } from '@/data/services';
import { projects, projectSrc } from '@/data/projects';
import { Reveal, SectionHeading, CtaLink, Eyebrow } from '@/components/site/primitives';
import { PageHero, ContactBand } from '@/components/site/sections';
import { VideoStrip } from '@/components/site/VideoBits';
import { IsoProcess } from '@/components/site/blocks';
import { ConsultingServicesGrid, CertificationAnnouncements } from '@/components/site/more';
import { Accreditations, DisclaimerNote, ProfileDownload } from '@/components/site/profile';
import { moreStandards } from '@/data/services';
import { FaqList, ReadinessBand } from '@/components/site/resources';

const IsoConsulting: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const proof = projects.filter((p) => p.category === 'certification' && p.client).slice(0, 4);

  const who = [
    { icon: Factory, t: ar ? 'المصانع ومنشآت الإنتاج' : 'Factories & production sites' },
    { icon: Building2, t: ar ? 'الشركات التجارية والخدمية' : 'Commercial & service companies' },
    { icon: GraduationCap, t: ar ? 'المدارس والمؤسسات التعليمية' : 'Schools & educational institutions' },
    { icon: HeartPulse, t: ar ? 'المراكز الطبية والصحية' : 'Medical & healthcare organisations' },
  ];

  return (
    <Layout>
      <PageHero
        crumb={ar ? 'الأيزو والاستشارات' : 'ISO & Business Consulting'}
        eyebrow={ar ? 'القسم A' : 'Division A'}
        title={
          ar ? (
            <>
              الاستشارات وأنظمة <span className="text-orange-grad">إدارة الأيزو</span>
            </>
          ) : (
            <>
              Business Consulting &amp; <span className="text-orange-grad">ISO Management Systems</span>
            </>
          )
        }
        desc={
          ar
            ? 'ندعم الشركات والمصانع والمؤسسات في تطبيق أنظمة الإدارة الدولية والحصول على شهادات الأيزو، من التقييم الأولي حتى تسليم الشهادة وما بعدها. ويغطي فريقنا من تسعة مستشارين نحو 90% من معايير أنظمة الإدارة بمختلف أنواعها.'
            : 'We support companies, factories and institutions in implementing international management systems and obtaining ISO certification — from the first assessment to the certificate and beyond. Our team of nine consultants covers around 90% of ISO management-system standards of every type.'
        }
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <CtaLink to="/contact">{ar ? 'اطلب تقييماً أولياً' : 'Request an initial assessment'}</CtaLink>
          <CtaLink to="#standards" variant="outline-light" external>
            {ar ? 'المعايير التي نغطيها' : 'Standards we cover'}
          </CtaLink>
          <ProfileDownload variant="outline-light" />
        </div>
      </PageHero>

      {/* Positioning */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <Eyebrow className="mb-5">{ar ? 'كيف نعمل' : 'How we work'}</Eyebrow>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#022B47] sm:text-4xl text-balance">
              {ar ? 'استشارات، ودعم تطبيق، وتنسيق للشهادة، في مسار واحد.' : 'Consulting, implementation support and certification coordination — in one path.'}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              {ar
                ? 'نبني نظام الإدارة مع فريقك ونرافقه حتى يعمل فعلياً، ثم ننسّق التدقيق الخارجي من خلال شراكاتنا مع جهات منح شهادات دولية. القرار النهائي بمنح الشهادة يعود دائماً لجهة المنح المستقلة، ودورنا أن نصل بك إليه جاهزاً وواثقاً.'
                : 'We build the management system with your team and stay until it genuinely works, then coordinate the external audit through our partnerships with international certification bodies. The certification decision always rests with the independent certification body — our role is to bring you to it ready and confident.'}
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#FD9D35]/30 bg-[#FD9D35]/[0.06] p-5 text-[15px] text-slate-700">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#EF8616]" aria-hidden="true" />
              {ar
                ? 'نعمل مع المؤسسات الساعية للحصول على الشهادة وتطبيق الأنظمة، ولا نقدّم دورات تدريبية للأفراد.'
                : 'We work with organisations pursuing certification and system implementation — not with individuals seeking training courses.'}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-[2rem] bg-[#F4F7FA] p-8 sm:p-10">
              <h3 className="font-display text-xl font-bold text-[#022B47]">{ar ? 'من نخدم' : 'Who we serve'}</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {who.map(({ icon: Icon, t }) => (
                  <li key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-[15px] font-medium text-[#022B47] shadow-sm">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#014068] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-display text-xl font-bold text-[#022B47]">{ar ? 'ما الذي تكسبه' : 'What you gain'}</h3>
              <ul className="mt-4 space-y-3 text-[15px] text-slate-600">
                {(ar
                  ? ['أهلية أقوى للمناقصات والعقود والتصدير', 'إجراءات أوضح ومسؤوليات محددة', 'إدارة أفضل للمخاطر والامتثال', 'ثقة أكبر لدى العملاء والشركاء']
                  : ['Stronger eligibility for tenders, contracts and export', 'Clearer processes and defined responsibilities', 'Better control of risk and compliance', 'Greater confidence among customers and partners']
                ).map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD9D35]" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Standards */}
      <section id="standards" className="scroll-mt-24 bg-[#F4F7FA] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={ar ? 'المعايير' : 'Standards'}
            title={ar ? 'أنظمة الإدارة التي نطبّقها معك' : 'Management systems we implement with you'}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {isoStandards.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 80}>
                <article id={s.id} className="card-lift group h-full scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold text-[#014068]" dir="ltr">
                      {s.code}
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FD9D35] transition-transform group-hover:scale-150" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#022B47]">{L(s.name, lang)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{L(s.desc, lang)}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 rounded-3xl border border-slate-200 bg-white p-7">
            <h3 className="font-display text-lg font-bold text-[#022B47]">{ar ? 'ومعايير أخرى ندعمها' : 'More standards we support'}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {moreStandards.map((m) => (
                <li key={m.code} className="rounded-full border border-slate-200 bg-[#F4F7FA] px-4 py-2 text-sm text-slate-700">
                  <span className="font-semibold text-[#014068]" dir="ltr">{m.code}</span> · {L(m.name, lang)}
                </li>
              ))}
            </ul>
          </Reveal>
          <DisclaimerNote className="mt-6" />
        </div>
      </section>

      <IsoProcess tone="light" />
      <VideoStrip
        ids={['iso-9001', 'need-iso']}
        tone="mist"
        eyebrow={{ en: 'Your ISO questions', ar: 'أسئلتك عن الأيزو' }}
        title={{ en: 'Thinking about ISO? Start here', ar: 'بتفكر بالأيزو؟ ابدأ من هون' }}
      />
      <ConsultingServicesGrid />
      <VideoStrip
        ids={['consulting-cost', 'before-invest']}
        tone="mist"
        eyebrow={{ en: 'Before you decide', ar: 'قبل ما تقرّر' }}
        title={{ en: 'Is consulting worth it?', ar: 'هل الاستشارة بتستاهل؟' }}
      />
      <ReadinessBand />
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="mb-8 text-center font-display text-3xl font-bold text-[#022B47]">{ar ? 'أسئلة شائعة' : 'Frequently asked questions'}</h2>
          <FaqList limit={5} />
          <div className="mt-8 text-center">
            <CtaLink to="/faq" variant="outline-dark">{ar ? 'كل الأسئلة' : 'All questions'}</CtaLink>
          </div>
        </div>
      </section>
      <CertificationAnnouncements />
      <Accreditations tone="mist" />

      {/* Proof */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={ar ? 'نتائج حقيقية' : 'Real results'} title={ar ? 'شهادات سلّمناها مع عملائنا' : 'Certificates we have delivered with clients'} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {proof.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80} className="img-reveal group relative aspect-[3/4] overflow-hidden rounded-3xl">
                <img src={projectSrc(p)} alt={`${L(p.client!, lang)} — ${L(p.caption, lang)}`} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011D31]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="text-xs font-semibold uppercase tracking-label text-[#FFB460]">{L(p.client!, lang)}</div>
                  <div className="mt-1 text-[15px] font-medium text-white">{L(p.caption, lang)}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <CtaLink to="/projects" variant="outline-dark">
              {ar ? 'كل المشاريع' : 'All projects'}
            </CtaLink>
          </Reveal>
        </div>
      </section>

      <ContactBand
        title={ar ? 'أي معيار تحتاجه مؤسستك؟' : 'Which standard does your organisation need?'}
        desc={
          ar
            ? 'أرسل لنا نشاطك وعدد الموظفين والمواقع، وسنعود إليك بخطة وجدول زمني واضح.'
            : 'Share your activity, headcount and sites, and we will come back with a clear plan and timeline.'
        }
      />
    </Layout>
  );
};

export default IsoConsulting;
