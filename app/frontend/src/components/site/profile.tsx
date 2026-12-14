import React, { useEffect, useMemo, useState } from 'react';
import { Download, X, Quote, Search, ShieldAlert, Leaf, LineChart, Expand, MapPin, Building2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import {
  profileUrl,
  foundation,
  companyStory,
  countries,
  coreValues,
  timeline,
  roadmap,
  methodology,
  accreditations,
  caseStudies,
  csr,
  insights,
  disclaimer,
  thanksLetter,
  type Accreditation,
} from '@/data/profile';
import { certifiedClients, totalCertificates, standardCounts, yearly, certificatesHeadline } from '@/data/certifiedClients';
import { clients, clientLogoSrc } from '@/data/clients';
import { Reveal, SectionHeading, Eyebrow, CtaLink } from './primitives';
import { track } from '@/lib/analytics';

/* ───────────── Download button ───────────── */
export const ProfileDownload: React.FC<{ variant?: 'orange' | 'navy' | 'outline-light' | 'outline-dark'; className?: string }> = ({
  variant = 'outline-dark',
  className = '',
}) => {
  const { lang } = useI18n();
  const styles = {
    orange: 'bg-[#FD9D35] text-[#022B47] hover:bg-[#FFB460]',
    navy: 'bg-[#014068] text-white hover:bg-[#022B47]',
    'outline-light': 'border border-white/25 text-white hover:bg-white/[0.06]',
    'outline-dark': 'border border-[#014068]/25 text-[#014068] hover:border-[#014068] hover:bg-[#014068]/[0.04]',
  };
  return (
    <a
      href={profileUrl}
      onClick={() => track('profile_download')}
      download="Pioneers-Company-Profile.pdf"
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold transition-all ${styles[variant]} ${className}`}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {lang === 'ar' ? 'تحميل الملف التعريفي' : 'Download Company Profile'}
      <span className="text-xs font-medium opacity-70">PDF</span>
    </a>
  );
};

/* ───────────── Generic image lightbox ───────────── */
export const ImageLightbox: React.FC<{ src: string; alt: string; caption?: React.ReactNode; onClose: () => void }> = ({ src, alt, caption, onClose }) => {
  const { lang } = useI18n();
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={alt} onClick={onClose} className="animate-fade-in fixed inset-0 z-[70] flex flex-col bg-[#011D31]/95 p-4 backdrop-blur-sm">
      <div className="flex justify-end">
        <button onClick={onClose} className="rounded-full p-2 text-white hover:bg-white/10" aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}>
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="flex flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={alt} className="animate-zoom-in max-h-[80vh] max-w-full rounded-xl bg-white object-contain shadow-2xl" />
      </div>
      {caption && (
        <div className="pt-4 text-center text-white" onClick={(e) => e.stopPropagation()}>
          {caption}
        </div>
      )}
    </div>
  );
};

/* ───────────── Who we are + founder ───────────── */
export const CompanyStory: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
        <Reveal>
          <Eyebrow className="mb-5">{ar ? 'شركتنا' : 'Our company'}</Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#022B47] sm:text-4xl text-balance">
            {ar ? 'شركة فتية، بخبرة تمتد لأكثر من ثلاثة عقود' : 'A young company built on more than three decades of expertise'}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
            <p>{L(companyStory.company, lang)}</p>
            <p>{L(companyStory.context, lang)}</p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
            {[
              { v: foundation.year, k: ar ? `التأسيس في ${foundation.where.ar}` : `Founded in ${foundation.where.en}` },
              { v: foundation.founderYears, k: ar ? 'عاماً من خبرة المؤسس' : 'years of founder experience' },
              { v: String(countries.length), k: ar ? 'دول عملنا فيها' : 'countries served' },
            ].map((s) => (
              <div key={s.k}>
                <div className="font-display text-3xl font-extrabold text-[#014068]">{s.v}</div>
                <div className="mt-1 text-sm text-slate-500">{s.k}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120} className="relative">
          <div className="img-reveal overflow-hidden rounded-[2rem] bg-[#022B47]">
            <img src="/brand/founder.webp" alt={L(foundation.founder, lang)} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
          </div>
          <div className="absolute inset-x-4 -bottom-8 rounded-2xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(1,64,104,0.6)] sm:inset-x-8">
            <div className="font-display text-xl font-bold text-[#022B47]">{L(foundation.founder, lang)}</div>
            <div className="text-sm font-medium text-[#EF8616]">{L(foundation.founderTitle, lang)}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export const FounderStory: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="bg-brand-hero relative isolate overflow-hidden py-24 text-white sm:py-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <Eyebrow tone="dark" className="mb-5">
            {ar ? 'قصتنا' : 'Our story'}
          </Eyebrow>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl text-balance">
            {ar ? 'من مسيرة قيادية إلى شركة استشارات إقليمية' : 'From a leadership career to a regional consultancy'}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">{L(companyStory.story, lang)}</p>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">{L(companyStory.reach, lang)}</p>
        </Reveal>
        <Reveal delay={120} className="self-center">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#FFB460]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {ar ? 'حضورنا' : 'Where we work'}
            </div>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {countries.map((c) => (
                <li key={c.en} className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[15px] text-white">
                  {L(c, lang)}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-400">
              {ar ? 'الشرق الأوسط وأوروبا، مع مكاتب في عمّان والمملكة المتحدة.' : 'The Middle East and Europe, from Amman and the United Kingdom.'}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ───────────── Core values ───────────── */
export const CoreValues: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={ar ? 'قيمنا' : 'Core values'} title={ar ? 'ست قيم نعمل بها كل يوم' : 'Six values we work by every day'} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((v, i) => (
            <Reveal key={v.t.en} delay={(i % 3) * 80} className="card-lift rounded-3xl border border-slate-200 bg-white p-8">
              <div className="font-display text-sm font-bold text-[#EF8616]">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#022B47]">{L(v.t, lang)}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{L(v.d, lang)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────── Timeline + roadmap ───────────── */
export const GrowthTimeline: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="bg-[#F4F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={ar ? 'مسيرة النمو' : 'Timeline of growth'} title={ar ? 'محطات صنعت رواد الفكر' : 'Milestones that shaped Pioneers'} />
        <ol className="relative mx-auto mt-14 max-w-4xl">
          <span className="absolute bottom-0 top-0 start-[27px] w-px bg-gradient-to-b from-[#FD9D35] via-[#014068]/30 to-transparent" aria-hidden="true" />
          {timeline.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 70} className="relative mb-5 flex gap-6">
              <span className="z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#FD9D35] bg-white font-display text-sm font-bold text-[#014068]">
                {t.year}
              </span>
              <p className="flex-1 rounded-2xl border border-slate-200 bg-white px-6 py-4 leading-relaxed text-slate-700">{L(t.t, lang)}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-20 text-center">
          <Eyebrow className="mb-4">{ar ? 'نحو 2030' : 'Looking ahead'}</Eyebrow>
          <h3 className="font-display text-2xl font-bold text-[#022B47] sm:text-3xl">{ar ? 'خارطة طريق النمو 2026–2030' : 'Growth roadmap 2026–2030'}</h3>
          <p className="mt-2 text-slate-500">{ar ? 'أهداف استراتيجية نعمل على تحقيقها.' : 'Strategic goals we are working towards.'}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {roadmap.map((r, i) => (
            <Reveal key={r.year} delay={i * 70} className="rounded-3xl border border-dashed border-[#014068]/25 bg-white p-6">
              <div className="font-display text-2xl font-extrabold text-[#FD9D35]">{r.year}</div>
              <div className="mt-2 font-display font-bold text-[#022B47]">{L(r.t, lang)}</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {r.items.map((it) => (
                  <li key={it.en} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#014068]" />
                    {L(it, lang)}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────── PDCA methodology ───────────── */
export const Methodology: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'منهجيتنا' : 'Our methodology'}
          title={ar ? 'دورة PDCA مع مبادئ لين سيكس سيجما' : 'The PDCA cycle, combined with Lean Six Sigma'}
          desc={
            ar
              ? 'منهجية مبنية على أفضل الممارسات العالمية ومكيّفة لكل عميل، تضمن تقدماً منهجياً وتحسيناً مستمراً وتميّزاً تشغيلياً بأقل هدر.'
              : 'Rooted in global best practice and adapted to each client — ensuring systematic progress, continuous improvement and operational excellence with minimal waste.'
          }
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {methodology.map((m, i) => (
            <Reveal key={m.k} delay={i * 90} className="card-lift relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8">
              <span className="absolute -end-4 -top-6 font-display text-[7rem] font-extrabold leading-none text-[#014068]/[0.06]" aria-hidden="true">
                {m.k}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FD9D35] font-display text-xl font-extrabold text-[#022B47]">{m.k}</span>
              <h3 className="mt-6 font-display text-xl font-bold text-[#022B47]">{L(m.t, lang)}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{L(m.d, lang)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────── Accreditations & partnerships ───────────── */
export const Accreditations: React.FC<{ tone?: 'white' | 'mist' }> = ({ tone = 'white' }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [open, setOpen] = useState<Accreditation | null>(null);
  return (
    <section id="accreditations" className={`scroll-mt-24 py-24 sm:py-28 ${tone === 'mist' ? 'bg-[#F4F7FA]' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'اعتماداتنا وشراكاتنا' : 'Accreditations & strategic partners'}
          title={ar ? 'شراكات دولية تدعم خدماتنا' : 'Global partnerships that support our services'}
          desc={
            ar
              ? 'اعتمادات وتفويضات وشراكات مع جهات دولية، إضافة إلى اتفاقيات تعاون مع جهات منح شهادات معتمدة من المنتدى الدولي للاعتماد (IAF).'
              : 'Accreditations, authorisations and partnerships with international bodies — plus cooperation agreements with certification bodies accredited by the International Accreditation Forum (IAF).'
          }
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
          {accreditations.map((a, i) => (
            <Reveal key={a.id} delay={(i % 4) * 70}>
              <button
                onClick={() => setOpen(a)}
                className="card-lift group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-start sm:rounded-3xl"
              >
                <span className="relative flex h-32 items-center justify-center overflow-hidden bg-[#EEF2F6] p-3 sm:h-52 sm:p-4">
                  <img src={a.img} alt="" loading="lazy" className="max-h-full max-w-full rounded-md object-contain shadow-md transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#014068] opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
                <span className="flex-1 p-3.5 sm:p-5">
                  <span className="block font-display text-sm font-bold leading-snug text-[#022B47] sm:text-base">{L(a.name, lang)}</span>
                  <span className="mt-1 block text-xs text-slate-600 sm:text-sm">{L(a.role, lang)}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <DisclaimerNote className="mt-10" />
      </div>
      {open && (
        <ImageLightbox
          src={open.img}
          alt={L(open.name, lang)}
          onClose={() => setOpen(null)}
          caption={
            <>
              <div className="font-display text-lg font-bold">{L(open.name, lang)}</div>
              <div className="text-sm text-slate-300">{L(open.role, lang)}</div>
            </>
          }
        />
      )}
    </section>
  );
};

export const DisclaimerNote: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang } = useI18n();
  return (
    <Reveal className={`flex gap-4 rounded-2xl border border-[#014068]/15 bg-[#014068]/[0.03] p-6 text-[15px] leading-relaxed text-slate-700 ${className}`}>
      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#014068]" aria-hidden="true" />
      <p>{L(disclaimer, lang)}</p>
    </Reveal>
  );
};

/* ───────────── Case studies ───────────── */
export const CaseStudies: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const row = (label: string, text: string, accent = false) => (
    <div>
      <div className={`text-xs font-bold uppercase tracking-label ${accent ? 'text-[#EF8616]' : 'text-slate-400'}`}>{label}</div>
      <p className={`mt-1 leading-relaxed ${accent ? 'font-medium text-[#022B47]' : 'text-slate-600'}`}>{text}</p>
    </div>
  );
  return (
    <section id="case-studies" className="scroll-mt-24 bg-[#F4F7FA] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={ar ? 'دراسات حالة' : 'Case studies'} title={ar ? 'التحدي، والحل، والنتيجة' : 'Challenge, solution, result'} />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.client.en} delay={(i % 3) * 80} className="card-lift flex flex-col rounded-3xl border border-slate-200 bg-white p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#022B47]">{L(c.client, lang)}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {L(c.country, lang)}
                  </div>
                </div>
                <span className="font-display text-3xl font-extrabold text-[#014068]/10">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full bg-[#014068] px-2.5 py-1 text-xs font-semibold text-white" dir="ltr">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex-1 space-y-4">
                {row(ar ? 'التحدي' : 'Challenge', L(c.challenge, lang))}
                {row(ar ? 'الحل' : 'Solution', L(c.solution, lang))}
                {row(ar ? 'النتيجة' : 'Result', L(c.result, lang), true)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────── Thank-you letter ───────────── */
export const ThanksLetter: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [open, setOpen] = useState(false);
  const logo = clients.find((c) => c.slug === thanksLetter.logo);
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_30px_80px_-50px_rgba(1,64,104,0.55)] sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <Eyebrow className="mb-5">{ar ? 'كتب الشكر والتقدير' : 'Letters of appreciation'}</Eyebrow>
            <Quote className="h-10 w-10 text-[#FD9D35]" aria-hidden="true" />
            <blockquote className="mt-4 font-display text-2xl font-semibold leading-relaxed text-[#022B47] sm:text-[1.7rem]" dir="rtl" lang="ar">
              {thanksLetter.quote.ar}
            </blockquote>
            {!ar && <p className="mt-4 text-[15px] italic leading-relaxed text-slate-500">“{thanksLetter.quote.en}” (translation)</p>}
            <div className="mt-8 flex items-center gap-4">
              {logo && <img src={clientLogoSrc(logo)} alt="" className="h-14 w-28 rounded-xl border border-slate-200 bg-white object-contain p-1.5" />}
              <div>
                <div className="font-display font-bold text-[#022B47]">{L(thanksLetter.from, lang)}</div>
                <div className="text-sm text-slate-500">{L(thanksLetter.signer, lang)}</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <button onClick={() => setOpen(true)} className="group relative mx-auto block w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
              <img src={thanksLetter.img} alt={ar ? 'كتاب شكر من بلدية معان الكبرى' : "Thank-you letter from Greater Ma'an Municipality"} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-[#022B47]/90 py-3 text-sm font-semibold text-white">
                <Expand className="h-4 w-4" aria-hidden="true" />
                {ar ? 'عرض الكتاب كاملاً' : 'View the full letter'}
              </span>
            </button>
          </Reveal>
        </div>
      </div>
      {open && <ImageLightbox src={thanksLetter.img} alt={L(thanksLetter.from, lang)} onClose={() => setOpen(false)} />}
    </section>
  );
};

/* ───────────── Certified clients table ───────────── */
export const CertifiedClients: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [q, setQ] = useState('');
  const [std, setStd] = useState<string | null>(null);
  const rows = useMemo(
    () =>
      certifiedClients.filter(
        (c) => (!std || c.standards.includes(std)) && (!q || `${c.ar} ${c.en}`.toLowerCase().includes(q.trim().toLowerCase()))
      ),
    [q, std]
  );
  const max = standardCounts[0]?.[1] ?? 1;
  return (
    <section id="certified-clients" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'سجل الشهادات' : 'Certification record'}
          title={ar ? `${certificatesHeadline} شهادة منذ 2023` : `${certificatesHeadline} certificates since 2023`}
          desc={
            ar
              ? 'نمو مستمر عاماً بعد عام في عدد المؤسسات التي حصلت على شهادات أنظمة الإدارة بدعم من رواد الفكر.'
              : 'Steady year-on-year growth in organisations achieving management-system certification with Pioneers’ support.'
          }
        />

        <Reveal className="mx-auto mt-12 grid max-w-4xl grid-cols-4 items-end gap-3 sm:gap-8">
          {yearly.map((y) => {
            const maxC = Math.max(...yearly.map((x) => x.certificates));
            return (
              <div key={y.year} className="text-center">
                <div className="font-display text-2xl font-extrabold text-[#014068] sm:text-3xl">
                  {y.approx ? '~' : ''}
                  {y.certificates}
                </div>
                <div className="text-xs text-slate-500 sm:text-sm">{ar ? 'شهادة' : 'certificates'}</div>
                <div className="mx-auto mt-3 flex h-40 w-full max-w-[7rem] items-end overflow-hidden rounded-t-2xl bg-slate-100">
                  <div
                    className={`w-full rounded-t-2xl transition-all duration-1000 ${y.approx ? 'bg-[#014068]/70' : 'bg-gradient-to-t from-[#014068] to-[#FD9D35]'}`}
                    style={{ height: `${(y.certificates / maxC) * 100}%`, ['--w' as string]: '100%' } as React.CSSProperties}
                  />
                </div>
                <div className="mt-3 font-display text-lg font-bold text-[#022B47]">{y.year}</div>
                <div className="text-xs text-slate-500 sm:text-sm">
                  {y.approx ? '~' : ''}
                  {y.companies} {ar ? 'مؤسسة' : 'organisations'}
                </div>
              </div>
            );
          })}
        </Reveal>
        <p className="mt-4 text-center text-xs text-slate-400">{ar ? 'أرقام 2023 و2024 و2025 تقريبية.' : '2023, 2024 and 2025 figures are approximate.'}</p>

        <Reveal className="mt-16 text-center">
          <h3 className="font-display text-2xl font-bold text-[#022B47] sm:text-3xl">
            {ar ? `اعتمادات 2026: ${totalCertificates} شهادة لـ ${certifiedClients.length} مؤسسة` : `Certified in 2026: ${totalCertificates} certificates for ${certifiedClients.length} organisations`}
          </h3>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[20rem_1fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 font-display font-bold text-[#022B47]">
                <LineChart className="h-5 w-5 text-[#FD9D35]" aria-hidden="true" />
                {ar ? 'شهادات 2026 حسب المعيار' : '2026 certificates by standard'}
              </div>
              <ul className="mt-5 space-y-2.5">
                {standardCounts.map(([s, n]) => (
                  <li key={s}>
                    <button
                      onClick={() => setStd(std === s ? null : s)}
                      aria-pressed={std === s}
                      className={`w-full rounded-lg px-2 py-1.5 text-start transition-colors ${std === s ? 'bg-[#014068]/[0.06]' : 'hover:bg-slate-50'}`}
                    >
                      <span className="flex justify-between text-sm">
                        <span className="font-semibold text-[#022B47]" dir="ltr">
                          {s}
                        </span>
                        <span className="text-slate-500">{n}</span>
                      </span>
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <span className="block h-full rounded-full bg-gradient-to-r from-[#014068] to-[#FD9D35]" style={{ width: `${(n / max) * 100}%` }} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="relative flex-1">
                <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <span className="sr-only">{ar ? 'ابحث عن مؤسسة' : 'Search organisations'}</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={ar ? 'ابحث باسم المؤسسة…' : 'Search by organisation name…'}
                  className="w-full rounded-full border border-slate-200 bg-white py-3 pe-4 ps-11 text-[15px] focus:border-[#014068] focus:outline-none focus:ring-4 focus:ring-[#014068]/10"
                />
              </label>
              {std && (
                <button onClick={() => setStd(null)} className="inline-flex items-center gap-2 self-start rounded-full bg-[#014068] px-4 py-2.5 text-sm font-semibold text-white">
                  <span dir="ltr">{std}</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="mt-3 text-sm text-slate-500">
              {ar ? `يظهر ${rows.length} من ${certifiedClients.length}` : `Showing ${rows.length} of ${certifiedClients.length}`}
            </p>
            <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
              {rows.map((c) => {
                const logo = c.logo ? clients.find((x) => x.slug === c.logo) : undefined;
                return (
                  <li key={c.ar} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
                    <div className="flex flex-1 items-center gap-4">
                      <span className="flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white" style={logo?.bg ? { background: logo.bg } : undefined}>
                        {logo ? (
                          <img src={clientLogoSrc(logo)} alt="" loading="lazy" className="h-full w-full object-contain p-1" />
                        ) : (
                          <Building2 className="h-5 w-5 text-[#014068]/35" aria-hidden="true" />
                        )}
                      </span>
                      <span>
                        <span className="block font-semibold text-[#022B47]" lang="ar">
                          {c.ar}
                        </span>
                        {!ar && c.en !== c.ar && <span className="block text-sm text-slate-500">{c.en}</span>}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:max-w-[45%] sm:justify-end">
                      {c.standards.map((s) => (
                        <button
                          key={s}
                          onClick={() => setStd(s)}
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${std === s ? 'bg-[#FD9D35] text-[#022B47]' : 'bg-[#014068]/[0.07] text-[#014068] hover:bg-[#014068]/15'}`}
                          dir="ltr"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </li>
                );
              })}
              {rows.length === 0 && <li className="p-8 text-center text-slate-500">{ar ? 'لا توجد نتائج.' : 'No matching organisations.'}</li>}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ───────────── CSR + insights + promise ───────────── */
export const CsrAndInsights: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="bg-[#F4F7FA] py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="rounded-[2rem] bg-white p-8 shadow-sm sm:p-10">
          <Leaf className="h-8 w-8 text-[#FD9D35]" aria-hidden="true" />
          <h2 className="mt-5 font-display text-2xl font-bold text-[#022B47]">{ar ? 'المسؤولية الاجتماعية والاستدامة' : 'CSR & sustainability'}</h2>
          <p className="mt-4 leading-relaxed text-slate-600">{L(csr, lang)}</p>
        </Reveal>
        <Reveal delay={100} className="bg-brand-hero rounded-[2rem] p-8 text-white sm:p-10">
          <LineChart className="h-8 w-8 text-[#FFB460]" aria-hidden="true" />
          <h2 className="mt-5 font-display text-2xl font-bold">{ar ? 'أبحاث ورؤى' : 'Research & insights'}</h2>
          <p className="mt-3 text-slate-300">
            {ar ? 'يرصد فريقنا اتجاهات السوق والتطورات التنظيمية عبر القطاعات. من أبرز ما نلاحظه:' : 'Our team tracks market trends and regulatory developments across industries. Key insights:'}
          </p>
          <ul className="mt-5 space-y-3">
            {insights.map((x) => (
              <li key={x.en} className="flex gap-3 text-slate-200">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FD9D35]" />
                {L(x, lang)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

/* ───────────── Promise band ───────────── */
export const PromiseBand: React.FC<{ text: string }> = ({ text }) => {
  const { lang } = useI18n();
  return (
    <section className="py-20">
      <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Eyebrow className="mb-5">{lang === 'ar' ? 'وعدنا' : 'Our promise'}</Eyebrow>
        <p className="font-display text-2xl font-semibold leading-relaxed text-[#022B47] sm:text-3xl text-balance">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CtaLink to="/contact">{lang === 'ar' ? 'ابدأ معنا' : 'Start with us'}</CtaLink>
          <ProfileDownload />
        </div>
      </Reveal>
    </section>
  );
};
