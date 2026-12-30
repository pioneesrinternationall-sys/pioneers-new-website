import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { clients, clientLogoSrc } from '@/data/clients';
import { DirArrow } from '@/components/site/primitives';

const FACES = ['medline', 'panorama-press', 'alhaffer-contracting', 'asas-plast', 'blueray'];

/** Hero call to action: one clear button, a "how we work" link and real client logos. */
const HeroTrust: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const faces = FACES.map((slug) => clients.find((c) => c.slug === slug)).filter(Boolean) as typeof clients;

  const toProcess = (e: React.MouseEvent) => {
    const el = document.getElementById('how-we-work');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link
          to="/contact"
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#FD9D35] px-7 py-4 text-[15px] font-bold text-[#022B47] shadow-[0_18px_40px_-15px_rgba(253,157,53,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#FFB460]"
        >
          {ar ? 'احجز استشارة مجانية' : 'Book a free consultation'}
          <DirArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
        </Link>
        <a href="#how-we-work" onClick={toProcess} className="group inline-flex items-center gap-3 text-[15px] font-semibold text-white">
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur transition-colors group-hover:bg-white/20">
            <span className="absolute inset-0 animate-ping rounded-full border border-white/20 [animation-duration:2.4s]" aria-hidden="true" />
            <Play className="h-4 w-4 translate-x-[1px] fill-current" aria-hidden="true" />
          </span>
          {ar ? 'شوف كيف نشتغل' : 'See how we work'}
        </a>
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex" aria-hidden="true">
          {faces.map((c, n) => (
            <span
              key={c.slug}
              className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[#022B47] bg-white p-1 shadow-lg sm:h-12 sm:w-12 sm:p-1.5 ${n ? '-ms-3' : ''}`}
              style={{ zIndex: faces.length - n }}
            >
              <img src={clientLogoSrc(c)} alt="" loading="lazy" className="h-full w-full object-contain" />
            </span>
          ))}
          <span className="-ms-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#022B47] bg-[#FD9D35] text-[11px] font-extrabold text-[#022B47] shadow-lg sm:h-12 sm:w-12" dir="ltr">
            +115
          </span>
        </div>
        <div>
          <div className="font-display text-base font-bold text-white">{ar ? '+120 شركة وثقت فينا' : 'Trusted by 120+ companies'}</div>
          <div className="hidden text-[13px] text-white/65 sm:block">{ar ? 'مصانع · مدارس · مراكز طبية · مقاولات' : 'Factories · Schools · Medical centres · Contractors'}</div>
        </div>
      </div>
    </div>
  );
};

export default HeroTrust;
