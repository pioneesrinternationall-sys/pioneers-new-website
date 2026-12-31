import React from 'react';
import { ArrowUpRight, Check, Lock } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { platforms, type Platform } from '@/data/platforms';
import { Reveal, SectionHeading } from '@/components/site/primitives';
import { VideoChip } from '@/components/site/VideoBits';

const statusStyle: Record<Platform['statusTone'], string> = {
  live: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  beta: 'bg-amber-50 text-amber-700 ring-amber-200',
  private: 'bg-slate-100 text-slate-600 ring-slate-200',
};

/** A screenshot inside a simple browser window. */
const BrowserShot: React.FC<{ p: Platform; lang: 'en' | 'ar' }> = ({ p, lang }) => (
  <a
    href={p.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_60px_-35px_rgba(1,29,49,0.45)] transition-transform duration-500 hover:-translate-y-1"
    aria-label={`${L(p.name, lang)} — ${p.host}`}
  >
    <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-2.5" dir="ltr">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </span>
      <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1 text-[11px] text-slate-500 ring-1 ring-slate-200">
        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="truncate">{p.host}</span>
      </span>
      <span className="w-[42px]" aria-hidden="true" />
    </div>
    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
      <img
        src={`/platforms/${p.slug}.webp`}
        alt={lang === 'ar' ? `صورة من منصة ${p.name.ar}` : `Screenshot of ${p.name.en}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </div>
  </a>
);

const PlatformText: React.FC<{ p: Platform; lang: 'en' | 'ar'; large?: boolean }> = ({ p, lang, large }) => (
  <div>
    <div className="flex flex-wrap items-center gap-3">
      <h3 className={`font-display font-extrabold text-[#022B47] ${large ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>{L(p.name, lang)}</h3>
      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${statusStyle[p.statusTone]}`}>{L(p.status, lang)}</span>
    </div>
    <p className={`mt-3 leading-relaxed text-slate-600 ${large ? 'text-lg' : 'text-[15px]'}`}>{L(p.tagline, lang)}</p>
    <ul className="mt-5 space-y-2.5">
      {p.points.map((pt) => (
        <li key={pt.en} className="flex gap-3 text-[15px] leading-relaxed text-slate-700">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FD9D35]/15 text-[#EF8616]">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          <span>{L(pt, lang)}</span>
        </li>
      ))}
    </ul>
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {p.tags.map((t) => (
        <span key={t.en} className="rounded-full bg-[#014068]/[0.06] px-3 py-1 text-xs font-medium text-[#014068]">
          {L(t, lang)}
        </span>
      ))}
    </div>
    {p.slug === 'jadwa' && (
      <div className="mt-6">
        <VideoChip id="before-invest" />
      </div>
    )}
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#014068] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#022B47]"
    >
      {p.statusTone === 'private' ? (lang === 'ar' ? 'صفحة الدخول' : 'Sign-in page') : lang === 'ar' ? 'زيارة المنصة' : 'Visit the platform'}
      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
    </a>
  </div>
);

/** "Platforms we built": the company's own live web platforms. */
const Platforms: React.FC<{ tone?: 'white' | 'mist' }> = ({ tone = 'white' }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [featured, ...rest] = platforms;

  return (
    <section id="platforms" className={`scroll-mt-24 py-24 sm:py-28 ${tone === 'mist' ? 'bg-[#F3F6F9]' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'من تطويرنا' : 'Built by Pioneers'}
          title={ar ? 'منصات رقمية صمّمناها وطوّرناها' : 'Digital platforms we designed and built'}
          desc={
            ar
              ? 'أمثلة حيّة على شغلنا التقني: أنظمة تعمل اليوم لخدمة الشركات وروّاد الأعمال، صمّمها وطوّرها فريق رواد الفكر.'
              : 'Live examples of our technology work: systems running today for businesses and entrepreneurs, designed and developed by the Pioneers team.'
          }
        />

        {/* Featured platform */}
        <Reveal className="mt-14 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <BrowserShot p={featured} lang={lang} />
          <PlatformText p={featured} lang={lang} large />
        </Reveal>

        {/* The others */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:gap-12">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 120} className="flex flex-col gap-7">
              <BrowserShot p={p} lang={lang} />
              <PlatformText p={p} lang={lang} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;
