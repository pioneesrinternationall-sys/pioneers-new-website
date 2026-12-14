import React from 'react';
import { clients, clientLogoSrc, type Client } from '@/data/clients';
import { useI18n } from '@/lib/i18n';

export const LogoTile: React.FC<{ c: Client; className?: string; color?: boolean }> = ({ c, className = '', color = false }) => {
  const { lang } = useI18n();
  const name = lang === 'ar' ? c.ar : c.en;
  return (
    <div className={`logo-tile ${color ? 'logo-tile-color' : ''} ${className}`} style={c.bg ? { background: c.bg, borderColor: 'transparent' } : undefined} title={name}>
      <img
        src={clientLogoSrc(c)}
        alt={name}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`h-full w-full object-contain ${c.bg ? 'p-1' : 'p-3 sm:p-4'}`}
      />
    </div>
  );
};

const Row: React.FC<{ items: Client[]; reverse?: boolean; speed: number }> = ({ items, reverse, speed }) => (
  // Forced LTR so the loop maths is identical in Arabic.
  <div className="marquee-mask relative overflow-hidden" dir="ltr">
    <div
      className={`marquee-track flex w-max gap-4 py-2 sm:gap-6 ${reverse ? 'marquee-reverse' : ''}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {[...items, ...items].map((c, i) => (
        <div key={`${c.slug}-${i}`} aria-hidden={i >= items.length ? true : undefined}>
          <LogoTile c={c} className="h-20 w-40 sm:h-24 sm:w-48" />
        </div>
      ))}
    </div>
  </div>
);

/** Infinite, hover-pausable logo carousel; rows move in opposite directions. */
const ClientMarquee: React.FC<{ rows?: 1 | 2 | 3; className?: string }> = ({ rows = 2, className = '' }) => {
  if (clients.length === 0) return null;
  const size = Math.ceil(clients.length / rows);
  const groups = Array.from({ length: rows }, (_, r) => clients.slice(r * size, (r + 1) * size)).filter((g) => g.length);
  return (
    <div className={`space-y-4 sm:space-y-6 ${className}`}>
      {groups.map((g, i) => (
        <Row key={i} items={g} speed={g.length * 3.6} reverse={i % 2 === 1} />
      ))}
    </div>
  );
};

export default ClientMarquee;
