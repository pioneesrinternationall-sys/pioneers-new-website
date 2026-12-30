import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { projects, type ProjectPhoto } from '@/data/projects';
import { Reveal } from '@/components/site/primitives';

const SLUGS = [
  'medline-iso9001-1',
  'panorama-certificate',
  'alhaffer-certificate',
  'blueray-certificate',
  'asas-plast-iso9001',
  'esnad-signing',
];
const slides: ProjectPhoto[] = SLUGS.map((s) => projects.find((p) => p.slug === s)).filter((p): p is ProjectPhoto => Boolean(p?.client));
const DURATION = 6000;

/** Big image on one side, the story on the other, with arrows and a progress bar. */
const FeaturedStories: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const go = useCallback((n: number) => setI(((n % slides.length) + slides.length) % slides.length), []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => go(i + 1), DURATION);
    return () => window.clearTimeout(t);
  }, [i, visible, paused, go]);

  const s = slides[i];
  const desc =
    s.category === 'certification'
      ? ar
        ? 'رافقنا المؤسسة في رحلة الجاهزية كاملة، من تحليل الفجوات وبناء الأنظمة والتدريب والتدقيق الداخلي، حتى حصولها على الشهادة من جهة مانحة معتمدة.'
        : 'We guided the organisation through the full readiness journey — gap analysis, system design, training and internal audit — until it was certified by an accredited certification body.'
      : ar
        ? 'شراكة مبنية على الثقة لتقديم قيمة أكبر لعملائنا في الأردن والمنطقة.'
        : 'A partnership built on trust, to bring more value to our clients in Jordan and the region.';

  return (
    <section className="bg-[#FBF9F6] py-24 sm:py-28" aria-labelledby="featured-stories-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="featured-stories-heading" className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#022B47] sm:text-5xl rtl:normal-case rtl:tracking-normal">
            {ar ? 'قصص نجاح مميّزة' : 'Featured success stories'}
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-slate-500">
            {ar
              ? 'لحظات حقيقية مع عملاء وثقوا برواد الفكر، من المستلزمات الطبية والمطابع إلى المقاولات والصناعة والتكنولوجيا.'
              : 'Real moments with clients who trusted Pioneers — from medical suppliers and printing presses to contracting, industry and technology.'}
          </p>
        </Reveal>

        <div
          ref={ref}
          className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* image */}
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-slate-200 shadow-[0_40px_80px_-40px_rgba(1,29,49,0.5)]">
            {slides.map((p, n) => {
              const src = n === i || n === (i + 1) % slides.length ? `/projects/${p.slug}.webp` : undefined;
              return (
                <div
                  key={p.slug}
                  aria-hidden={n !== i}
                  className={`absolute inset-0 transition-all duration-[1200ms] ease-out ${n === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
                >
                  {/* blurred fill, then the whole photo on top so nothing is cut off */}
                  <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-90" />
                  <img
                    src={src}
                    alt={n === i ? `${L(p.client!, lang)} — ${L(p.caption, lang)}` : ''}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </div>
              );
            })}
          </div>

          {/* story */}
          <div className="text-center" aria-live="polite">
            <div key={s.slug} className="animate-fade-in">
              <div className="flex items-center justify-center gap-4 text-[#EF8616]">
                <span className="h-px w-10 bg-current opacity-50" aria-hidden="true" />
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-label">{L(s.caption, lang)}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                <span className="h-px w-10 bg-current opacity-50" aria-hidden="true" />
              </div>
              <h3 className="mx-auto mt-6 max-w-md font-display text-2xl font-extrabold uppercase leading-snug tracking-wide text-[#022B47] sm:text-3xl rtl:normal-case rtl:tracking-normal">
                {L(s.client!, lang)}
              </h3>
              <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-slate-500">{desc}</p>
              <Link to="/projects" className="mt-7 inline-block text-sm font-semibold text-[#EF8616] underline decoration-[#EF8616]/40 underline-offset-[6px] hover:decoration-[#EF8616]">
                {ar ? 'شاهد المزيد من أعمالنا' : 'Explore more of our work'}
              </Link>
            </div>

            <div className="mt-10 flex items-center justify-center gap-4" dir="ltr">
              <button
                type="button"
                onClick={() => go(i - 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EF8616]/40 text-[#EF8616] transition-colors hover:bg-[#EF8616] hover:text-white"
                aria-label={ar ? 'السابق' : 'Previous'}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {slides.map((p, n) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => go(n)}
                    aria-label={`${n + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? 'w-10 bg-[#EF8616]' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(i + 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EF8616]/40 text-[#EF8616] transition-colors hover:bg-[#EF8616] hover:text-white"
                aria-label={ar ? 'التالي' : 'Next'}
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStories;
