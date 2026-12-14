import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { projects, projectCategories, projectSrc, type ProjectPhoto, type ProjectCategory } from '@/data/projects';
import { L } from '@/data/company';
import { Reveal } from './primitives';

const Lightbox: React.FC<{ items: ProjectPhoto[]; index: number; onClose: () => void; onMove: (i: number) => void }> = ({
  items,
  index,
  onClose,
  onMove,
}) => {
  const { lang } = useI18n();
  const p = items[index];
  const prev = useCallback(() => onMove((index - 1 + items.length) % items.length), [index, items.length, onMove]);
  const next = useCallback(() => onMove((index + 1) % items.length), [index, items.length, onMove]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') (lang === 'ar' ? prev : next)();
      if (e.key === 'ArrowLeft') (lang === 'ar' ? next : prev)();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next, lang]);

  if (!p) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={L(p.caption, lang)}
      className="animate-fade-in fixed inset-0 z-[70] flex flex-col bg-[#011D31]/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-4 text-sm text-slate-300 sm:px-8">
        <span>
          {index + 1} / {items.length}
        </span>
        <button onClick={onClose} className="rounded-full p-2 text-white hover:bg-white/10" aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}>
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
        <img
          key={p.slug}
          src={projectSrc(p)}
          alt={L(p.caption, lang)}
          className="animate-zoom-in max-h-[72vh] max-w-full rounded-xl object-contain shadow-2xl"
        />
        <button
          onClick={prev}
          className="absolute start-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:start-6"
          aria-label={lang === 'ar' ? 'السابق' : 'Previous'}
        >
          <ChevronLeft className="h-6 w-6 rtl:-scale-x-100" />
        </button>
        <button
          onClick={next}
          className="absolute end-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:end-6"
          aria-label={lang === 'ar' ? 'التالي' : 'Next'}
        >
          <ChevronRight className="h-6 w-6 rtl:-scale-x-100" />
        </button>
      </div>
      <div className="px-4 pb-8 pt-5 text-center" onClick={(e) => e.stopPropagation()}>
        {p.client && <div className="text-sm font-semibold uppercase tracking-label text-[#FFB460]">{L(p.client, lang)}</div>}
        <div className="mt-1 text-lg text-white">{L(p.caption, lang)}</div>
      </div>
    </div>
  );
};

/** Filterable masonry gallery with lightbox. `featuredOnly` shows the homepage selection. */
const ProjectGallery: React.FC<{ featuredOnly?: boolean; showFilters?: boolean }> = ({ featuredOnly = false, showFilters = true }) => {
  const { lang } = useI18n();
  const [cat, setCat] = useState<ProjectCategory | 'all'>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(() => {
    const base = featuredOnly ? projects.filter((p) => p.featured) : projects;
    return cat === 'all' ? base : base.filter((p) => p.category === cat);
  }, [cat, featuredOnly]);

  return (
    <div>
      {showFilters && (
        <div role="tablist" aria-label={lang === 'ar' ? 'تصنيف المشاريع' : 'Project categories'} className="mb-10 flex flex-wrap justify-center gap-2">
          {projectCategories.map((c) => {
            const count = c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length;
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  active ? 'bg-[#014068] text-white shadow-lg' : 'bg-[#F4F7FA] text-slate-600 hover:bg-[#E8EEF4] hover:text-[#014068]'
                }`}
              >
                {L(c.label, lang)} <span className={active ? 'text-[#FFB460]' : 'text-slate-400'}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className={featuredOnly ? 'grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3' : 'columns-2 gap-3 sm:gap-5 lg:columns-3 [&>*]:mb-3 sm:[&>*]:mb-5'}>
        {items.map((p, i) => (
          <Reveal key={p.slug} as="figure" delay={(i % 3) * 80} className="break-inside-avoid">
            <button
              onClick={() => setLightbox(i)}
              className="img-reveal group relative block w-full overflow-hidden rounded-xl bg-[#E8EEF4] text-start sm:rounded-2xl"
              aria-label={`${p.client ? L(p.client, lang) + ' — ' : ''}${L(p.caption, lang)}`}
            >
              <img
                src={projectSrc(p)}
                alt=""
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                className={`w-full transition-transform duration-700 group-hover:!scale-[1.04] ${featuredOnly ? 'aspect-[3/4] object-cover sm:aspect-[4/3.4]' : 'h-auto'}`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#011D31]/90 via-[#011D31]/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="absolute end-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#014068] opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-3 sm:p-5">
                {p.client && <span className="block text-[10px] font-semibold uppercase tracking-label text-[#FFB460] sm:text-xs">{L(p.client, lang)}</span>}
                <span className="mt-1 block text-xs font-medium leading-snug text-white sm:text-[15px]">{L(p.caption, lang)}</span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {lightbox !== null && <Lightbox items={items} index={lightbox} onClose={() => setLightbox(null)} onMove={setLightbox} />}
    </div>
  );
};

export default ProjectGallery;
