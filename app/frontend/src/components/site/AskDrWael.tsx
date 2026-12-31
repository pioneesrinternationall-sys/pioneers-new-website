import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { askVideos } from '@/data/askVideos';
import { Reveal } from '@/components/site/primitives';
import { track } from '@/lib/analytics';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const frameSize: Record<string, string> = {
  portrait: 'w-[280px] sm:w-[330px] aspect-[9/16]',
  square: 'w-[300px] sm:w-[400px] aspect-square',
  landscape: 'w-full max-w-[560px] aspect-video',
};

/** "Ask Dr. Wael": pick a question, and Dr. Wael answers it on video, like a chat. */
const AskDrWael: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';

  const [active, setActive] = useState(0);
  const [typing, setTyping] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [listened, setListened] = useState(false); // the visitor has turned the sound on at least once
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const v = askVideos[active];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Muted preview while on screen; pause when scrolled away.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || typing) return;
    if (visible && (!reduced || listened)) video.play().catch(() => {});
    else video.pause();
  }, [visible, typing, active, reduced, listened]);

  const choose = useCallback(
    (i: number) => {
      setActive(i);
      setProgress(0);
      setTyping(true);
      track('ask_dr_wael', { question: askVideos[i].id });
      window.setTimeout(() => setTyping(false), 900);
    },
    [],
  );

  const listen = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setMuted(false);
    setListened(true);
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (muted && !listened) return listen();
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section ref={sectionRef} id="ask-dr-wael" className="relative overflow-hidden bg-[#011D31] py-24 text-white sm:py-32" aria-labelledby="ask-heading">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 end-[-8%] h-[32rem] w-[32rem] rounded-full bg-[#FD9D35] opacity-[0.10] blur-[120px]" />
        <div className="absolute -bottom-40 start-[-10%] h-[34rem] w-[34rem] rounded-full bg-[#014068] opacity-70 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-label text-[#FFB460]">
            <span className="h-px w-10 bg-[#FFB460]" aria-hidden="true" />
            {ar ? 'اسأل د. وائل' : 'Ask Dr. Wael'}
          </div>
          <h2 id="ask-heading" className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            {ar ? (
              <>
                عندك سؤال؟ <span className="text-orange-grad">د. وائل بجاوبك</span> بدقيقة
              </>
            ) : (
              <>
                Got a question? <span className="text-orange-grad">Dr. Wael answers</span> in a minute
              </>
            )}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            {ar
              ? 'اختر سؤالك، وشوف جواب د. وائل الخطيب، المؤسس والرئيس التنفيذي، بخبرة أكثر من 30 سنة.'
              : 'Pick your question and hear the answer from Dr. Wael Alkhatib, our founder and CEO, drawing on 30+ years of experience.'}
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          {/* questions, as chat bubbles */}
          <Reveal delay={120} className="order-2 lg:order-1">
            <ul className="space-y-3" role="list">
              {askVideos.map((q, i) => {
                const on = i === active;
                return (
                  <li key={q.id}>
                    <button
                      type="button"
                      onClick={() => choose(i)}
                      aria-pressed={on}
                      className={`group flex w-full items-center gap-4 rounded-2xl rounded-ee-md px-5 py-4 text-start transition-all duration-300 ${
                        on
                          ? 'bg-[#FD9D35] text-[#022B47] shadow-[0_20px_40px_-20px_rgba(253,157,53,0.8)]'
                          : 'bg-white/[0.06] text-white ring-1 ring-white/10 hover:bg-white/[0.11]'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          on ? 'bg-[#022B47] text-[#FFB460]' : 'bg-white/10 text-white/70'
                        }`}
                      >
                        {on && playing && !muted ? (
                          <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                            {[0, 1, 2].map((b) => (
                              <span key={b} className="w-[3px] animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-current" style={{ animationDelay: `${b * 0.15}s` }} />
                            ))}
                          </span>
                        ) : (
                          String(i + 1).padStart(2, '0')
                        )}
                      </span>
                      <span className="flex-1 text-[15px] font-semibold leading-snug sm:text-base">{L(q.question, lang)}</span>
                      <span className={`text-xs tabular-nums ${on ? 'text-[#022B47]/70' : 'text-white/45'}`} dir="ltr">
                        {fmt(q.seconds)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* the answer */}
          <Reveal delay={60} className="order-1 mx-auto flex flex-col items-center lg:order-2 lg:sticky lg:top-28">
            {/* chat header */}
            <div className="mb-4 flex w-full items-center gap-3 self-start">
              <img src="/brand/founder-portrait.webp" alt="" className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-[#FD9D35]" />
              <div>
                <div className="font-display text-[15px] font-bold">{ar ? 'د. وائل الخطيب' : 'Dr. Wael Alkhatib'}</div>
                <div className="flex items-center gap-1.5 text-xs text-white/60">
                  {typing ? (
                    <>
                      <span className="flex gap-1" aria-hidden="true">
                        {[0, 1, 2].map((d) => (
                          <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FFB460]" style={{ animationDelay: `${d * 0.12}s` }} />
                        ))}
                      </span>
                      {ar ? 'عم يجاوب…' : 'answering…'}
                    </>
                  ) : (
                    <>
                      <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                      {ar ? 'المؤسس والرئيس التنفيذي' : 'Founder & CEO'}
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* question bubble */}
            <div key={`q-${v.id}`} className="mb-4 max-w-[90%] animate-fade-in self-end rounded-2xl rounded-ee-md bg-white px-4 py-2.5 text-sm font-semibold text-[#022B47] shadow-lg">
              {L(v.question, lang)}
            </div>

            {/* video */}
            <div
              className={`relative overflow-hidden rounded-[1.75rem] bg-black shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.12)] transition-[width] duration-500 ${frameSize[v.shape]}`}
            >
              <video
                key={v.file}
                ref={videoRef}
                src={`/videos/${v.file}.mp4`}
                poster={`/videos/${v.file}.webp`}
                muted={muted}
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => {
                  const t = e.currentTarget;
                  if (t.duration) setProgress(t.currentTime / t.duration);
                }}
                onEnded={() => {
                  if (listened) window.setTimeout(() => choose((active + 1) % askVideos.length), 1200);
                  else videoRef.current?.play().catch(() => {});
                }}
                onClick={toggle}
                className={`h-full w-full cursor-pointer object-cover transition-opacity duration-300 ${typing ? 'opacity-30' : 'opacity-100'}`}
                aria-label={L(v.question, lang)}
              />

              {/* tap for sound */}
              {muted && !typing && (
                <button
                  type="button"
                  onClick={listen}
                  className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-black/80 to-transparent pb-6 pt-16 text-sm font-bold"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FD9D35] px-5 py-2.5 text-[#022B47] shadow-xl">
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    {ar ? 'اضغط لتسمع الجواب' : 'Tap to hear the answer'}
                  </span>
                </button>
              )}

              {/* controls */}
              {!muted && (
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-10" dir="ltr">
                  <button type="button" onClick={toggle} className="text-white" aria-label={playing ? (ar ? 'إيقاف مؤقت' : 'Pause') : ar ? 'تشغيل' : 'Play'}>
                    {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                  </button>
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                    <div className="h-full rounded-full bg-[#FD9D35]" style={{ width: `${progress * 100}%` }} />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const video = videoRef.current;
                      if (video) video.muted = !video.muted;
                      setMuted((m) => !m);
                    }}
                    className="text-white"
                    aria-label={ar ? 'كتم الصوت' : 'Mute'}
                  >
                    {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </button>
                </div>
              )}

              {/* answering overlay */}
              {typing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex gap-2 rounded-full bg-white/15 px-5 py-3 backdrop-blur" aria-hidden="true">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-2.5 w-2.5 animate-bounce rounded-full bg-white" style={{ animationDelay: `${d * 0.12}s` }} />
                    ))}
                  </span>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AskDrWael;
