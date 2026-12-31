import React from 'react';
import { Clock } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { articles } from '@/data/content';
import { PageHero, ContactBand } from '@/components/site/sections';
import { Reveal } from '@/components/site/primitives';
import { ReadinessBand } from '@/components/site/resources';
import { VideoLibrary } from '@/components/site/VideoBits';

const Insights: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <Layout>
      <PageHero
        crumb={ar ? 'المقالات' : 'Insights'}
        eyebrow={ar ? 'مقالات ورؤى' : 'Insights'}
        title={ar ? <>معرفة عملية من <span className="text-orange-grad">الميدان</span></> : <>Practical knowledge <span className="text-orange-grad">from the field</span></>}
        desc={ar ? 'إرشادات واضحة حول شهادات الأيزو والتطبيق والتميّز المؤسسي، من فريق رواد الفكر.' : 'Clear guidance on ISO certification, implementation and business excellence from the Pioneers team.'}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.id} delay={i * 80}>
                <button onClick={() => go(a.id)} className="card-lift flex h-full w-full flex-col rounded-3xl border border-slate-200 bg-white p-7 text-start">
                  <span className="w-fit rounded-full bg-[#FD9D35]/15 px-3 py-1 text-xs font-semibold text-[#EF8616]">{L(a.tag, lang)}</span>
                  <span className="mt-4 font-display text-xl font-bold leading-snug text-[#022B47]">{L(a.title, lang)}</span>
                  <span className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{L(a.summary, lang)}</span>
                  <span className="mt-5 flex items-center gap-1.5 text-sm text-slate-500">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {a.minutes} {ar ? 'دقائق قراءة' : 'min read'}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VideoLibrary />

      {articles.map((a, i) => (
        <article key={a.id} id={a.id} className={`scroll-mt-24 py-16 sm:py-20 ${i % 2 === 0 ? 'bg-[#F4F7FA]' : ''}`}>
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <span className="rounded-full bg-[#014068] px-3 py-1 text-xs font-semibold text-white">{L(a.tag, lang)}</span>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-[#022B47] sm:text-4xl text-balance">{L(a.title, lang)}</h2>
              <p className="mt-4 text-lg text-slate-500">{L(a.summary, lang)}</p>
            </Reveal>
            <div className="mt-8 space-y-6">
              {a.body.map((b, j) => (
                <Reveal key={j}>
                  {b.h && <h3 className="mb-2 font-display text-xl font-bold text-[#014068]">{L(b.h, lang)}</h3>}
                  <p className="text-[17px] leading-[1.8] text-slate-700">{L(b.p, lang)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </article>
      ))}

      <ReadinessBand />
      <ContactBand />
    </Layout>
  );
};

export default Insights;
