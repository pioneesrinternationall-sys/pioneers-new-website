import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Globe2, Quote } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { foundation, companyStory, vision, countries } from '@/data/profile';
import { certificatesHeadline } from '@/data/certifiedClients';
import { Reveal, DirArrow } from '@/components/site/primitives';

/** A premium spotlight on the founder, using his real portrait. */
const FounderSpotlight: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';

  const stats = [
    { big: foundation.founderYears, label: ar ? 'سنة في القيادة والإدارة' : 'years in business leadership' },
    { big: String(countries.length), label: ar ? 'دول عملنا فيها' : 'countries served' },
    { big: '120+', label: ar ? 'شركة خدمناها' : 'companies served' },
    { big: certificatesHeadline, label: ar ? 'شهادة منذ 2023' : 'certificates since 2023' },
  ];

  return (
    <section className="relative overflow-hidden bg-[#011D31] py-24 text-white sm:py-32" aria-labelledby="founder-heading">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 start-[-10%] h-[36rem] w-[36rem] rounded-full bg-[#014068] opacity-60 blur-[120px]" />
        <div className="absolute -bottom-48 end-[-10%] h-[30rem] w-[30rem] rounded-full bg-[#FD9D35] opacity-[0.12] blur-[120px]" />
        <div className="grid-lines absolute inset-0 opacity-[0.07]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
        {/* Portrait */}
        <Reveal className="relative mx-auto w-full max-w-md">
          {/* gold frame offset behind the photo */}
          <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[2.4rem] border border-[#FFB460]/40 rtl:-translate-x-4" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] p-[1.5px] [background:linear-gradient(140deg,#FFB460,rgba(255,180,96,0.15)_40%,rgba(255,255,255,0.08)_60%,#FD9D35)]">
            <div className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-[#022B47]">
              <img
                src="/brand/founder-portrait.webp"
                alt={L(foundation.founder, lang)}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011D31] via-[#011D31]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="font-display text-2xl font-extrabold">{L(foundation.founder, lang)}</div>
                <div className="mt-1 text-sm text-white/75">{L(foundation.founderTitle, lang)}</div>
              </div>
            </div>
          </div>

          {/* floating chips */}
          <div className="animate-float absolute -end-4 top-10 hidden rounded-2xl bg-white px-4 py-3 text-[#022B47] shadow-2xl sm:block lg:-end-10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FD9D35] text-[#022B47]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-[15px] font-extrabold leading-tight">{ar ? 'رئيس تنفيذي سابق' : 'Former CEO'}</span>
                <span className="block text-xs text-slate-500">{ar ? 'لعدة شركات ومجالس إدارة' : 'of several companies & boards'}</span>
              </span>
            </div>
          </div>
          <div className="animate-float-delayed absolute -start-4 bottom-28 hidden rounded-2xl bg-[#014068]/90 px-4 py-3 shadow-2xl ring-1 ring-white/15 backdrop-blur sm:block lg:-start-10">
            <div className="flex items-center gap-3">
              <Globe2 className="h-5 w-5 text-[#FFB460]" aria-hidden="true" />
              <span className="text-sm font-semibold">{ar ? `${countries.length} دول · الشرق الأوسط وأوروبا` : `${countries.length} countries · Middle East & Europe`}</span>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-label text-[#FFB460]">
              <span className="h-px w-10 bg-[#FFB460]" aria-hidden="true" />
              {ar ? 'تعرّف على مؤسسنا' : 'Meet our founder'}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="founder-heading" className="mt-5 font-display text-3xl font-extrabold leading-[1.15] sm:text-5xl">
              {ar ? (
                <>
                  قيادة مبنية على <span className="text-orange-grad">ثلاثة عقود</span> من الخبرة
                </>
              ) : (
                <>
                  Leadership built on <span className="text-orange-grad">three decades</span> of experience
                </>
              )}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{L(companyStory.story, lang)}</p>
          </Reveal>

          {/* official vision */}
          <Reveal delay={200}>
            <figure className="relative mt-9 rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
              <Quote className="absolute -top-4 start-7 h-8 w-8 rounded-full bg-[#FD9D35] p-1.5 text-[#022B47]" aria-hidden="true" />
              <blockquote className="font-display text-xl font-semibold leading-relaxed text-white sm:text-2xl">{L(vision, lang)}</blockquote>
              <figcaption className="mt-4 text-sm text-white/60">{ar ? 'رؤية رواد الفكر الدولية' : 'The vision of Pioneers International'}</figcaption>
            </figure>
          </Reveal>

          {/* stats */}
          <Reveal delay={260} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-extrabold text-[#FFB460]">{s.big}</div>
                <div className="mt-1 text-sm leading-snug text-white/65">{s.label}</div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={320} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[#FD9D35] px-6 py-3.5 text-[15px] font-semibold text-[#022B47] transition-colors hover:bg-[#FFB460]"
            >
              {ar ? 'قصتنا كاملة' : 'Read our story'}
              <DirArrow className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-white/60"
            >
              {ar ? 'احجز اجتماعاً مع فريقنا' : 'Book a meeting with our team'}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default FounderSpotlight;
