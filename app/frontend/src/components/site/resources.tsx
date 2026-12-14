import React, { useState } from 'react';
import { Users, Calculator, Megaphone, Network, Play, ClipboardCheck } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { team, videos, faqs } from '@/data/content';
import { Reveal, SectionHeading, CtaLink, Eyebrow } from './primitives';

const unitIcons: Record<string, React.ElementType> = { consultants: Users, accounting: Calculator, marketing: Megaphone, external: Network };

/* ───────────── Team ───────────── */
export const TeamSection: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <Eyebrow className="mb-5">{ar ? 'فريقنا' : 'Our team'}</Eyebrow>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#022B47] sm:text-4xl text-balance">
              {ar ? 'فريق متكامل يغطي نحو 90% من معايير الأيزو' : 'A complete team covering around 90% of ISO standards'}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              {ar
                ? 'تسعة مستشارين داخليين، وقسما المحاسبة والتسويق، وشبكة من الخبراء الخارجيين عند الحاجة، بقيادة الدكتور وائل الخطيب. هذا ما يمكّننا من دعم معظم معايير أنظمة الإدارة بمختلف أنواعها.'
                : 'Nine in-house consultants, dedicated accounting and marketing departments and trusted external experts when a project needs them — led by Dr. Wael Alkhatib. That is how we support most management-system standards of every type.'}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-[#014068] p-6 text-white">
                <div className="font-display text-5xl font-extrabold text-[#FFB460]">{team.consultants}</div>
                <div className="mt-1 text-sm text-slate-200">{ar ? 'مستشارون داخليون' : 'in-house consultants'}</div>
              </div>
              <div className="rounded-3xl bg-[#FD9D35] p-6 text-[#022B47]">
                <div className="font-display text-5xl font-extrabold">~{team.coverage}</div>
                <div className="mt-1 text-sm font-medium">{ar ? 'من معايير الأيزو ندعمها' : 'of ISO standards supported'}</div>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {team.units.map((u, i) => {
              const Icon = unitIcons[u.id] ?? Users;
              return (
                <Reveal key={u.id} delay={i * 80} className="card-lift rounded-3xl border border-slate-200 bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#014068]/[0.07] text-[#014068]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#022B47]">{L(u.t, lang)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{L(u.d, lang)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────────── Videos (YouTube, click-to-load) ───────────── */
const VideoCard: React.FC<{ id: string; title: string }> = ({ id, title }) => {
  const [play, setPlay] = useState(false);
  return (
    <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="relative aspect-video bg-[#022B47]">
        {play ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={title}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-90" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FD9D35] text-[#022B47] shadow-xl transition-transform group-hover:scale-110">
                <Play className="ms-1 h-7 w-7" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-5 font-display font-semibold text-[#022B47]">{title}</figcaption>
    </figure>
  );
};

export const VideoInsights: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  if (videos.length === 0) return null;
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ar ? 'رؤى من الدكتور وائل الخطيب' : 'Insights from Dr. Wael Alkhatib'}
          title={ar ? 'التخطيط الاستراتيجي والتميّز المؤسسي في دقائق' : 'Strategic planning and business excellence, in minutes'}
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <Reveal key={v.id} delay={(i % 3) * 80}>
              <VideoCard id={v.id} title={L(v.title, lang)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────── Readiness CTA band ───────────── */
export const ReadinessBand: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#FD9D35] p-8 sm:p-12 lg:flex-row lg:items-center">
        <div className="flex items-start gap-5">
          <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#022B47] text-[#FFB460] sm:flex">
            <ClipboardCheck className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#022B47] sm:text-3xl">
              {ar ? 'هل مؤسستك جاهزة للأيزو؟' : 'Is your organisation ready for ISO?'}
            </h2>
            <p className="mt-2 max-w-xl text-[#022B47]/80">
              {ar
                ? '10 أسئلة، أقل من دقيقتين: اعرف نسبة جاهزيتك والمعايير الأنسب لقطاعك.'
                : '10 questions, under two minutes: see your readiness score and the standards that fit your sector.'}
            </p>
          </div>
        </div>
        <CtaLink to="/iso-readiness" variant="navy">
          {ar ? 'ابدأ التقييم' : 'Start the readiness check'}
        </CtaLink>
      </Reveal>
    </section>
  );
};

/* ───────────── FAQ list (accordion) ───────────── */
export const FaqList: React.FC<{ limit?: number }> = ({ limit }) => {
  const { lang } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  const items = limit ? faqs.slice(0, limit) : faqs;
  return (
    <ul className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q.en}>
            <h3>
              <button
                onClick={() => setOpen(on ? null : i)}
                aria-expanded={on}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-start font-display text-[17px] font-semibold text-[#022B47] hover:bg-slate-50"
              >
                {L(f.q, lang)}
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg transition-all ${on ? 'rotate-45 border-[#FD9D35] bg-[#FD9D35] text-[#022B47]' : 'border-slate-300 text-slate-500'}`} aria-hidden="true">
                  +
                </span>
              </button>
            </h3>
            <div className={`grid transition-all duration-500 ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <p className="overflow-hidden px-6 text-[15.5px] leading-relaxed text-slate-600">
                <span className="block pb-6">{L(f.a, lang)}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
