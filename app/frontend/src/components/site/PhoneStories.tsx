import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Instagram, Pause, Play } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { company, L } from '@/data/company';
import { projects, type ProjectPhoto } from '@/data/projects';
import { certificatesHeadline } from '@/data/certifiedClients';
import { Reveal, Eyebrow, DirArrow } from '@/components/site/primitives';

/** Portrait handover photos, in the order they play on the phone. */
const STORY_SLUGS = [
  'medline-iso9001-1',
  'alarabia-iso45001',
  'panorama-certificate',
  'alhaffer-certificate',
  'education-centre-2',
  'iso9001-handover-1',
  'certificate-handover-3',
  'certificate-handover-4',
  'certificate-handover-5',
  'appreciation-plaque',
  'partnership-handshake',
];

const stories: ProjectPhoto[] = STORY_SLUGS.map((s) => projects.find((p) => p.slug === s)).filter(
  (p): p is ProjectPhoto => Boolean(p),
);

const DURATION = 4500; // ms per story

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return reduced;
};

/** A phone that plays certificate handovers like stories. */
const PhoneStories: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const reduced = usePrefersReducedMotion();

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const phoneRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);

  const go = useCallback((i: number) => {
    setIndex(((i % stories.length) + stories.length) % stories.length);
    elapsedRef.current = 0;
    setProgress(0);
  }, []);

  // Only play while the phone is on screen.
  useEffect(() => {
    const el = phoneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    startRef.current = performance.now() - elapsedRef.current;
    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      elapsedRef.current = elapsed;
      if (elapsed >= DURATION) {
        go(index + 1);
        return;
      }
      setProgress(elapsed / DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, index, go]);

  // Warm the next image so the switch is instant.
  useEffect(() => {
    const next = stories[(index + 1) % stories.length];
    const img = new Image();
    img.src = `/projects/${next.slug}.webp`;
  }, [index]);

  const onTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const back = ar ? x > 0.67 : x < 0.33;
    go(back ? index - 1 : index + 1);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(ar ? index - 1 : index + 1);
    else if (e.key === 'ArrowLeft') go(ar ? index + 1 : index - 1);
    else if (e.key === ' ') {
      e.preventDefault();
      setPaused((p) => !p);
    }
  };

  const story = stories[index];
  const bubbles = stories.map((s, i) => ({ s, i })).filter(({ s }) => s.client).slice(0, 5);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="stories-heading">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_45%,rgba(253,157,53,0.10),transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-0 lg:px-8">
        {/* Text: heading (on phones this comes before the phone) */}
        <div className="lg:self-end">
          <Reveal>
            <Eyebrow>{ar ? 'من أعمالنا' : 'Our work'}</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="stories-heading" className="font-display text-3xl font-extrabold leading-tight text-[#022B47] sm:text-[2.6rem]">
              {ar ? (
                <>
                  كل شهادة <span className="text-orange-grad">قصة نجاح</span>
                </>
              ) : (
                <>
                  Every certificate is a <span className="text-orange-grad">success story</span>
                </>
              )}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              {ar
                ? 'لحظات حقيقية من تسليم الشهادات مع عملائنا، يسلّمها د. وائل الخطيب وفريق رواد الفكر بعد رحلة جاهزية كاملة.'
                : 'Real moments from certificate handovers with our clients — presented by Dr. Wael Alkhatib and the Pioneers team at the end of a complete readiness journey.'}
            </p>
          </Reveal>
        </div>

        {/* Phone */}
        <Reveal delay={120} className="relative mx-auto lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(1,64,104,0.18),transparent)] blur-2xl" />
          <div
            ref={phoneRef}
            className="relative w-[280px] rounded-[3.1rem] bg-[#0B1622] p-[11px] shadow-[0_50px_90px_-30px_rgba(1,29,49,0.55),inset_0_0_0_2px_rgba(255,255,255,0.08)] sm:w-[310px]"
          >
            {/* side buttons */}
            <span className="absolute -start-[3px] top-28 h-12 w-[3px] rounded-s bg-[#1d2a38]" aria-hidden="true" />
            <span className="absolute -start-[3px] top-44 h-16 w-[3px] rounded-s bg-[#1d2a38]" aria-hidden="true" />
            <span className="absolute -end-[3px] top-36 h-20 w-[3px] rounded-e bg-[#1d2a38]" aria-hidden="true" />

            <div
              className="relative aspect-[9/19.3] cursor-pointer select-none overflow-hidden rounded-[2.5rem] bg-black outline-none focus-visible:ring-4 focus-visible:ring-[#FD9D35]/60"
              onClick={onTap}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onKeyDown={onKey}
              tabIndex={0}
              role="region"
              aria-roledescription={ar ? 'عرض صور' : 'carousel'}
              aria-label={ar ? 'صور تسليم الشهادات' : 'Certificate handover photos'}
            >
              {/* photos */}
              {stories.map((s, i) => (
                <img
                  key={s.slug}
                  src={i === index || i === (index + 1) % stories.length || i === 0 ? `/projects/${s.slug}.webp` : undefined}
                  alt={i === index ? `${s.client ? L(s.client, lang) + ' — ' : ''}${L(s.caption, lang)}` : ''}
                  aria-hidden={i !== index}
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
                  style={
                    i === index && !reduced
                      ? { transform: `scale(${1.04 + progress * 0.06})`, transition: 'opacity 700ms, transform 120ms linear' }
                      : { transform: 'scale(1.04)' }
                  }
                />
              ))}

              {/* top shade + dynamic island */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
              <div className="pointer-events-none absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />

              {/* progress */}
              <div className="pointer-events-none absolute inset-x-3 top-11 flex gap-1">
                {stories.map((s, i) => (
                  <span key={s.slug} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
                    <span
                      className="block h-full rounded-full bg-white"
                      style={{ width: i < index ? '100%' : i === index ? `${(reduced ? 1 : progress) * 100}%` : '0%' }}
                    />
                  </span>
                ))}
              </div>

              {/* header */}
              <div className="pointer-events-none absolute inset-x-3 top-[3.6rem] flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white p-1 ring-2 ring-[#FD9D35]">
                  <img src="/brand/pioneers-mark.png" alt="" className="h-full w-full object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-[13px] font-semibold text-white" dir="ltr">
                    pioneers_consulting <BadgeCheck className="h-3.5 w-3.5 text-[#FFB460]" aria-hidden="true" />
                  </span>
                  <span className="block text-[11px] text-white/75">{ar ? 'تسليم شهادة' : 'Certificate handover'}</span>
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPaused((p) => !p);
                  }}
                  className="pointer-events-auto ms-auto flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur"
                  aria-label={paused ? (ar ? 'تشغيل' : 'Play') : ar ? 'إيقاف مؤقت' : 'Pause'}
                >
                  {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              </div>

              {/* caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pb-7 pt-24">
                {story.client && (
                  <div className="text-[11px] font-semibold uppercase tracking-label text-[#FFB460]">{L(story.client, lang)}</div>
                )}
                <div className="mt-1.5 text-[15px] font-semibold leading-snug text-white">{L(story.caption, lang)}</div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#FFB460]" aria-hidden="true" />
                    {ar ? 'شهادة معتمدة' : 'Certified'}
                  </span>
                  <span className="text-[11px] text-white/70" dir="ltr">
                    {index + 1} / {stories.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* floating chip */}
          <div className="absolute -start-32 top-[46%] hidden rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(1,64,104,0.45)] ring-1 ring-slate-100 sm:block animate-float">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FD9D35] text-white">
                <BadgeCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-sm font-bold text-[#022B47]">{ar ? 'تم التسليم' : 'Delivered'}</span>
                <span className="block text-[11px] text-slate-500">{ar ? 'شهادات ISO لعملائنا' : 'ISO certificates to clients'}</span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Text: figures, bubbles, buttons (on phones this comes after the phone) */}
        <div className="lg:col-start-1 lg:row-start-2">
          <Reveal delay={200} className="flex flex-wrap gap-8 lg:mt-8">
            <div>
              <div className="font-display text-3xl font-extrabold text-[#014068]">{certificatesHeadline}</div>
              <div className="text-sm text-slate-500">{ar ? 'شهادة منذ 2023' : 'certificates since 2023'}</div>
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold text-[#014068]">120+</div>
              <div className="text-sm text-slate-500">{ar ? 'شركة خدمناها' : 'companies served'}</div>
            </div>
          </Reveal>

          {/* Story bubbles */}
          <Reveal delay={260} className="mt-10">
            <div className="text-xs font-semibold uppercase tracking-label text-slate-500">{ar ? 'تسليمات حديثة' : 'Recent handovers'}</div>
            <div className="mt-4 flex flex-wrap gap-4">
              {bubbles.map(({ s, i }) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => go(i)}
                  className="group flex w-[4.5rem] flex-col items-center gap-2 text-center"
                  aria-label={s.client ? L(s.client, lang) : L(s.caption, lang)}
                >
                  <span
                    className={`rounded-full p-[3px] transition-transform group-hover:scale-105 ${
                      i === index ? 'bg-gradient-to-tr from-[#FD9D35] via-[#EF8616] to-[#014068]' : 'bg-slate-200'
                    }`}
                  >
                    <span className="block rounded-full bg-white p-[2px]">
                      <img src={`/projects/${s.slug}.webp`} alt="" loading="lazy" className="h-14 w-14 rounded-full object-cover" />
                    </span>
                  </span>
                  <span className="line-clamp-2 text-[11px] font-medium leading-tight text-slate-600">{s.client ? L(s.client, lang).split(' ').slice(0, 2).join(' ') : ''}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={320} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#014068] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#022B47]"
            >
              {ar ? `شاهد جميع الصور (${projects.length})` : `View all ${projects.length} photos`}
              <DirArrow className="h-4 w-4" />
            </Link>
            <a
              href={company.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 text-[15px] font-semibold text-[#022B47] transition-colors hover:border-[#014068]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {ar ? 'تابعنا على إنستغرام' : 'Follow us on Instagram'}
            </a>
          </Reveal>
        </div>

      </div>
    </section>
  );
};

export default PhoneStories;
