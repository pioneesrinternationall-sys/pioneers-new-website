import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Play, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { askVideos, videoTopics, type AskVideo } from '@/data/askVideos';
import { Reveal, SectionHeading } from '@/components/site/primitives';
import { track } from '@/lib/analytics';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const byId = (id: string) => askVideos.find((v) => v.id === id);

/* ───────── player modal ───────── */

const PlayerCtx = createContext<(id: string) => void>(() => {});

const modalSize: Record<AskVideo['shape'], string> = {
  portrait: 'h-[min(82vh,760px)] aspect-[9/16]',
  square: 'w-[min(90vw,640px)] aspect-square',
  landscape: 'w-[min(92vw,960px)] aspect-video',
};

export const VideoPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang } = useI18n();
  const [id, setId] = useState<string | null>(null);
  const v = id ? byId(id) : undefined;

  const open = useCallback((vid: string) => {
    setId(vid);
    track('video_open', { video: vid });
  }, []);

  useEffect(() => {
    if (!v) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setId(null);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [v]);

  return (
    <PlayerCtx.Provider value={open}>
      {children}
      {v && (
        <div
          className="fixed inset-0 z-[80] flex animate-fade-in items-center justify-center bg-[#011D31]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={L(v.question, lang)}
          onClick={() => setId(null)}
        >
          <div className="flex max-h-full flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex w-full items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3">
                <img src="/brand/founder-portrait.webp" alt="" className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-[#FD9D35]" />
                <div>
                  <div className="font-display text-[15px] font-bold leading-tight">{L(v.question, lang)}</div>
                  <div className="text-xs text-white/60">{lang === 'ar' ? 'د. وائل الخطيب' : 'Dr. Wael Alkhatib'}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setId(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <video
              key={v.file}
              src={`/videos/${v.file}.mp4`}
              poster={`/videos/${v.file}.webp`}
              controls
              autoPlay
              playsInline
              className={`max-h-[82vh] max-w-full rounded-2xl bg-black shadow-2xl ${modalSize[v.shape]}`}
            />
          </div>
        </div>
      )}
    </PlayerCtx.Provider>
  );
};

export const useVideoPlayer = () => useContext(PlayerCtx);

/* ───────── card ───────── */

export const VideoCard: React.FC<{ id: string; tone?: 'light' | 'dark'; showSummary?: boolean }> = ({ id, tone = 'light', showSummary }) => {
  const { lang } = useI18n();
  const open = useVideoPlayer();
  const v = byId(id);
  if (!v) return null;
  const topic = videoTopics.find((t) => t.id === v.topic);
  const dark = tone === 'dark';
  return (
    <button
      type="button"
      onClick={() => open(v.id)}
      className={`card-lift group flex h-full w-full flex-col overflow-hidden rounded-3xl text-start ${
        dark ? 'bg-white/[0.06] ring-1 ring-white/10' : 'border border-slate-200 bg-white'
      }`}
    >
      <span className="relative block aspect-[4/5] overflow-hidden bg-[#022B47]">
        <img src={`/videos/${v.file}.webp`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#011D31]/85 via-transparent to-transparent" />
        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FD9D35] text-[#022B47] shadow-[0_15px_40px_-10px_rgba(253,157,53,0.9)] transition-transform group-hover:scale-110">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#FD9D35]/40 [animation-duration:2.2s]" aria-hidden="true" />
          <Play className="relative h-6 w-6 translate-x-[2px] fill-current" aria-hidden="true" />
        </span>
        <span className="absolute bottom-3 end-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur" dir="ltr">
          {fmt(v.seconds)}
        </span>
        {topic && (
          <span className="absolute start-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#022B47]">{L(topic.label, lang)}</span>
        )}
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className={`font-display text-lg font-bold leading-snug ${dark ? 'text-white' : 'text-[#022B47]'}`}>{L(v.question, lang)}</span>
        {showSummary && <span className={`mt-2 text-sm leading-relaxed ${dark ? 'text-white/65' : 'text-slate-600'}`}>{L(v.summary, lang)}</span>}
        <span className="mt-auto pt-4 text-sm font-semibold text-[#EF8616]">{lang === 'ar' ? 'شاهد جواب د. وائل' : 'Watch Dr. Wael’s answer'}</span>
      </span>
    </button>
  );
};

/* ───────── small inline chip ───────── */

export const VideoChip: React.FC<{ id: string }> = ({ id }) => {
  const { lang } = useI18n();
  const open = useVideoPlayer();
  const v = byId(id);
  if (!v) return null;
  return (
    <button
      type="button"
      onClick={() => open(v.id)}
      className="group inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white py-1.5 pe-4 ps-1.5 text-start text-sm font-semibold text-[#022B47] transition-colors hover:border-[#FD9D35]"
    >
      <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
        <img src={`/videos/${v.file}.webp`} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white">
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span>
        <span className="block text-[11px] font-medium text-slate-500">{lang === 'ar' ? 'شاهد د. وائل' : 'Watch Dr. Wael'}</span>
        {L(v.question, lang)}
      </span>
    </button>
  );
};

/* ───────── strip of cards ───────── */

export const VideoStrip: React.FC<{ ids: string[]; eyebrow: { en: string; ar: string }; title: { en: string; ar: string }; tone?: 'white' | 'mist' }> = ({
  ids,
  eyebrow,
  title,
  tone = 'white',
}) => {
  const { lang } = useI18n();
  return (
    <section className={`py-20 sm:py-24 ${tone === 'mist' ? 'bg-[#F4F7FA]' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading
            align="start"
            eyebrow={L(eyebrow, lang)}
            title={L(title, lang)}
            desc={lang === 'ar' ? 'أجوبة قصيرة من د. وائل الخطيب، المؤسس والرئيس التنفيذي.' : 'Short answers from Dr. Wael Alkhatib, our founder and CEO.'}
          />
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {ids.map((id, i) => (
              <Reveal key={id} delay={i * 100}>
                <VideoCard id={id} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────── full library with topic filter ───────── */

export const VideoLibrary: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [topic, setTopic] = useState<string>('all');
  const list = useMemo(() => (topic === 'all' ? askVideos : askVideos.filter((v) => v.topic === topic)), [topic]);
  const chips = [{ id: 'all', label: { en: 'All videos', ar: 'كل الفيديوهات' } }, ...videoTopics];

  return (
    <section id="videos" className="scroll-mt-24 bg-[#011D31] py-24 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-label text-[#FFB460]">
            <span className="h-px w-10 bg-[#FFB460]" aria-hidden="true" />
            {ar ? 'مكتبة الفيديو' : 'Video library'}
          </div>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            {ar ? 'أفكار عملية من د. وائل الخطيب' : 'Practical insights from Dr. Wael Alkhatib'}
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={topic === c.id}
              onClick={() => setTopic(c.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                topic === c.id ? 'bg-[#FD9D35] text-[#022B47]' : 'bg-white/[0.07] text-white/80 ring-1 ring-white/10 hover:bg-white/[0.12]'
              }`}
            >
              {L(c.label, lang)}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {list.map((v) => (
            <VideoCard key={v.id} id={v.id} tone="dark" showSummary />
          ))}
        </div>
      </div>
    </section>
  );
};
