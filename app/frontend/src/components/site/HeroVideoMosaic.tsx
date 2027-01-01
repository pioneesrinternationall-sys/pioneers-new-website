import React, { useEffect, useRef, useState } from 'react';

const CLIPS = ['bg-exhibition', 'bg-office', 'bg-studio'];

/** Three slow, muted columns of real Pioneers footage behind the hero, tinted to the brand. */
const HeroVideoMosaic: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const small = !window.matchMedia('(min-width: 768px)').matches; // phones: skip, it shows small behind the phone mockup
    if (reduced || saveData || small) return;
    setOn(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !on) return;
    const vids = Array.from(el.querySelectorAll('video'));
    const io = new IntersectionObserver(([e]) => vids.forEach((v) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [on]);

  if (!on) return null;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 grid grid-cols-2 gap-3 opacity-[0.55] sm:grid-cols-3">
        {CLIPS.map((c, i) => (
          <div key={c} className={`relative overflow-hidden ${i === 2 ? 'hidden sm:block' : ''}`} style={{ transform: `translateY(${[-6, 4, -2][i]}%)` }}>
            <video
              src={`/videos/${c}.mp4`}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              className="hero-video-drift h-[112%] w-full object-cover grayscale contrast-125"
              style={{ animationDelay: `${i * -6}s` }}
            />
          </div>
        ))}
      </div>
      {/* brand tint and fade toward the text */}
      <div className="absolute inset-0 bg-[#022B47]/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#011D31] via-[#011D31]/70 to-transparent rtl:bg-gradient-to-l" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#011D31] to-transparent" />
    </div>
  );
};

export default HeroVideoMosaic;
