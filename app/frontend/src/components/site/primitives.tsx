import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** Fades/slides its children in the first time they scroll into view. */
export const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'figure' | 'article';
}> = ({ children, className = '', delay = 0, as = 'div' }) => {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'reveal-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
};

/** Counts up to the numeric part of `value` (e.g. "120+") when it enters the viewport. */
export const CountUp: React.FC<{ value: string; className?: string; duration?: number }> = ({
  value,
  className = '',
  duration = 1800,
}) => {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? parseInt(match[2], 10) : 0;
  const ref = useRef<HTMLSpanElement | null>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  if (!match) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className} aria-label={value}>
      {match[1]}
      {n.toLocaleString('en-US')}
      {match[3]}
    </span>
  );
};

type Tone = 'light' | 'dark';

export const Eyebrow: React.FC<{ children: React.ReactNode; className?: string; tone?: Tone }> = ({
  children,
  className = '',
  tone = 'light',
}) => (
  <div
    className={`inline-flex items-center gap-3 text-[12.5px] font-semibold uppercase tracking-label ${
      tone === 'dark' ? 'text-[#FFB460]' : 'text-[#EF8616]'
    } ${className}`}
  >
    <span className="h-[2px] w-7 rounded-full bg-[#FD9D35]" />
    {children}
  </div>
);

export const SectionHeading: React.FC<{
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  desc?: React.ReactNode;
  align?: 'center' | 'start';
  tone?: Tone;
  className?: string;
  as?: 'h1' | 'h2';
}> = ({ eyebrow, title, desc, align = 'center', tone = 'light', className = '', as = 'h2' }) => {
  const H = as;
  return (
    <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <Eyebrow tone={tone} className="mb-5">
          {eyebrow}
        </Eyebrow>
      )}
      <H
        className={`font-display text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.85rem] text-balance ${
          tone === 'dark' ? 'text-white' : 'text-[#022B47]'
        }`}
      >
        {title}
      </H>
      {desc && (
        <p className={`mt-5 text-lg leading-relaxed text-pretty ${tone === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>{desc}</p>
      )}
    </Reveal>
  );
};

/** Arrow that flips direction in RTL. */
export const DirArrow: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <ArrowRight
    aria-hidden="true"
    className={`${className} transition-transform duration-300 rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1`}
  />
);

const ctaStyles = {
  orange:
    'bg-[#FD9D35] text-[#022B47] shadow-[0_12px_30px_-12px_rgba(253,157,53,0.9)] hover:bg-[#FFB460] hover:-translate-y-0.5',
  navy: 'bg-[#014068] text-white shadow-[0_12px_30px_-14px_rgba(1,64,104,0.8)] hover:bg-[#022B47] hover:-translate-y-0.5',
  'outline-light': 'border border-white/25 text-white hover:border-white/60 hover:bg-white/[0.06]',
  'outline-dark': 'border border-[#014068]/25 text-[#014068] hover:border-[#014068] hover:bg-[#014068]/[0.04]',
};

export const CtaLink: React.FC<{
  to: string;
  children: React.ReactNode;
  variant?: keyof typeof ctaStyles;
  className?: string;
  external?: boolean;
  arrow?: boolean;
}> = ({ to, children, variant = 'orange', className = '', external = false, arrow = true }) => {
  const cls = `group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold transition-all duration-300 ${ctaStyles[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <DirArrow />}
    </>
  );
  if (external || /^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} className={cls} target={to.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {content}
    </Link>
  );
};

/** The official Pioneers logo. `variant="white"` is for dark backgrounds. */
export const BrandLogo: React.FC<{ variant?: 'color' | 'white'; className?: string }> = ({
  variant = 'color',
  className = 'h-12 w-auto',
}) => (
  <img
    src={variant === 'white' ? '/brand/pioneers-logo-white.png' : '/brand/pioneers-logo.png'}
    alt="Pioneers International for Business Consulting — رواد الفكر الدولية لاستشارات الأعمال"
    width={1000}
    height={496}
    className={className}
    decoding="async"
  />
);

/** Decorative rotating globe arcs, echoing the logo’s globe. */
export const GlobeArcs: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none">
    <g className="animate-spin-slow" style={{ transformOrigin: '200px 200px' }}>
      <circle cx="200" cy="200" r="190" stroke="rgba(253,157,53,0.35)" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="190" ry="70" stroke="rgba(253,157,53,0.25)" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="70" ry="190" stroke="rgba(253,157,53,0.25)" strokeWidth="1" />
      <ellipse cx="200" cy="200" rx="140" ry="190" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
    </g>
    <g className="animate-spin-slower" style={{ transformOrigin: '200px 200px' }}>
      <ellipse cx="200" cy="200" rx="190" ry="130" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <path d="M40 120 Q200 40 360 120" stroke="rgba(253,157,53,0.4)" strokeWidth="1.5" />
      <path d="M30 260 Q200 360 370 260" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
    </g>
  </svg>
);
