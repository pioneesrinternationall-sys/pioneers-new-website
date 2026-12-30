import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BadgeCheck, Pause, Play } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { projects, type ProjectPhoto } from '@/data/projects';

/** Portrait handover photos, in the order they play on the phone. */
const STORY_SLUGS = [
  'medline-iso9001-1',
  'iso9001-handover-2',
  'panorama-certificate',
  'alhaffer-certificate',
  'education-centre-2',
  'blueray-certificate',
  'certificate-handover-4',
  'esnad-signing',
  'certificate-handover-5',
  'appreciation-plaque',
  'partnership-handshake',
];

/** Wide photos get a taller crop made for the phone screen. */
const STORY_CROPS: Record<string, string> = {
  'blueray-certificate': 'blueray-certificate-story',
  'esnad-signing': 'esnad-signing-story',
};
const storySrc = (slug: string) => `/projects/${STORY_CROPS[slug] ?? slug}.webp`;

export const stories: ProjectPhoto[] = STORY_SLUGS.map((s) => projects.find((p) => p.slug === s)).filter(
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

type Props = {
  /** 'dark' when the phone sits on the navy hero. */
  tone?: 'light' | 'dark';
  className?: string;
};

/** A phone that plays certificate handover photos like stories. */
const StoryPhone: React.FC<Props> = ({ tone = 'light', className = '' }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const reduced = usePrefersReducedMotion();

  const [index, setIndex] = useState(0);
  // 3D tilt: a resting angle, and it leans toward the cursor on desktops.
  const restY = ar ? 7 : -7;
  const [tilt, setTilt] = useState({ x: 3, y: restY });
  const [hovering, setHovering] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const phoneRef = useRef<HTMLDivElement>(null);
  const startRef = useRef(0);
  const elapsedRef = useRef(0);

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
    setTilt({ x: 3, y: restY });
    if (reduced || !visible || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = phoneRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
        setTilt({ x: 3 - dy * 7, y: restY * 0.4 + dx * 12 });
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reduced, visible, restY]);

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

  // Warm the next photo so the switch is instant.
  useEffect(() => {
    const img = new Image();
    img.src = storySrc(stories[(index + 1) % stories.length].slug);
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
  const frameShadow =
    tone === 'dark'
      ? 'shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.16)]'
      : 'shadow-[0_50px_90px_-30px_rgba(1,29,49,0.55),inset_0_0_0_2px_rgba(255,255,255,0.08)]';

  return (
    <div className={`relative ${className}`}>
      <div
        className={`pointer-events-none absolute -inset-10 -z-10 rounded-full blur-2xl ${
          tone === 'dark' ? 'bg-[radial-gradient(closest-side,rgba(253,157,53,0.22),transparent)]' : 'bg-[radial-gradient(closest-side,rgba(1,64,104,0.18),transparent)]'
        }`}
      />
      <div className={reduced ? '' : 'animate-phone-float'}>
      <div style={{ perspective: '1400px' }}>
      <div
        ref={phoneRef}
        className={`relative w-[270px] rounded-[3.1rem] bg-[#0B1622] p-[11px] sm:w-[300px] ${frameShadow}`}
        style={
          reduced
            ? undefined
            : {
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${hovering ? 'scale(1.02)' : ''}`,
                transition: 'transform 600ms cubic-bezier(.2,.8,.2,1)',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }
        }
      >
        {/* side buttons */}
        <span className="absolute -start-[3px] top-28 h-12 w-[3px] rounded-s bg-[#1d2a38]" aria-hidden="true" />
        <span className="absolute -start-[3px] top-44 h-16 w-[3px] rounded-s bg-[#1d2a38]" aria-hidden="true" />
        <span className="absolute -end-[3px] top-36 h-20 w-[3px] rounded-e bg-[#1d2a38]" aria-hidden="true" />

        <div
          className="relative aspect-[9/19.3] cursor-pointer select-none overflow-hidden rounded-[2.5rem] bg-black outline-none focus-visible:ring-4 focus-visible:ring-[#FD9D35]/60"
          onClick={onTap}
          onMouseEnter={() => {
            setPaused(true);
            setHovering(true);
          }}
          onMouseLeave={() => {
            setPaused(false);
            setHovering(false);
          }}
          onKeyDown={onKey}
          tabIndex={0}
          role="region"
          aria-roledescription={ar ? 'عرض صور' : 'carousel'}
          aria-label={ar ? 'صور تسليم الشهادات' : 'Certificate handover photos'}
        >
          {stories.map((s, i) => {
            const load = i === index || i === (index + 1) % stories.length || i === 0;
            const src = load ? storySrc(s.slug) : undefined;
            return (
              <div
                key={s.slug}
                aria-hidden={i !== index}
                className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
              >
                {/* blurred copy fills the tall screen */}
                <img src={src} alt="" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-[0.55]" />
                {/* the whole photo, uncropped */}
                <img
                  src={src}
                  alt={i === index ? `${s.client ? L(s.client, lang) + ' — ' : ''}${L(s.caption, lang)}` : ''}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain"
                  style={
                    i === index && !reduced
                      ? { transform: `scale(${1.07 - progress * 0.07})`, transition: 'transform 120ms linear' }
                      : undefined
                  }
                />
              </div>
            );
          })}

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
              <span className="block text-[11px] text-white/75">
                {story.category === 'certification' ? (ar ? 'تسليم شهادة' : 'Certificate handover') : ar ? 'شراكة' : 'Partnership'}
              </span>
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
            {story.client && <div className="text-[11px] font-semibold uppercase tracking-label text-[#FFB460]">{L(story.client, lang)}</div>}
            <div className="mt-1.5 text-[15px] font-semibold leading-snug text-white">{L(story.caption, lang)}</div>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
                <BadgeCheck className="h-3.5 w-3.5 text-[#FFB460]" aria-hidden="true" />
                {story.category === 'certification' ? (ar ? 'شهادة معتمدة' : 'Certified') : ar ? 'شراكة نجاح' : 'Partnership'}
              </span>
              <span className="text-[11px] text-white/70" dir="ltr">
                {index + 1} / {stories.length}
              </span>
            </div>
          </div>
          {/* moving glare */}
          {!reduced && (
            <div
              className="pointer-events-none absolute -inset-1/2 mix-blend-soft-light"
              style={{
                background: 'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.55) 48%, transparent 60%)',
                transform: `translateX(${tilt.y * 2.2}%) translateY(${-tilt.x * 1.5}%)`,
                transition: 'transform 600ms cubic-bezier(.2,.8,.2,1)',
              }}
            />
          )}
        </div>
      </div>
      </div>
      </div>
    </div>
  );
};

export default StoryPhone;
