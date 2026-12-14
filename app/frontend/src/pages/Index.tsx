import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { Reveal, SectionHeading, CtaLink, Eyebrow, GlobeArcs } from '@/components/site/primitives';
import { ContactBand } from '@/components/site/sections';
import { StatsBand, Divisions, IsoProcess, DigitalShowcase, WhyPioneers } from '@/components/site/blocks';
import ClientMarquee from '@/components/site/ClientMarquee';
import ProjectGallery from '@/components/site/ProjectGallery';
import { CompanyOverview } from '@/components/site/more';
import { ThanksLetter, Accreditations, ProfileDownload } from '@/components/site/profile';
import { ReadinessBand } from '@/components/site/resources';
import { clients } from '@/data/clients';
import { projects } from '@/data/projects';

const HeroPhoto: React.FC<{ src: string; alt: string; className?: string; delay?: number }> = ({ src, alt, className = '', delay = 0 }) => (
  <Reveal delay={delay} className={`img-reveal overflow-hidden rounded-3xl border border-white/15 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)] ${className}`}>
    <img src={src} alt={alt} className="h-full w-full object-cover" decoding="async" />
  </Reveal>
);

const Index: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';

  return (
    <Layout>
      {/* ═════════ HERO ═════════ */}
      <section className="bg-brand-hero relative isolate overflow-hidden pb-32 pt-36 sm:pt-44 lg:pb-40">
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
        <GlobeArcs className="pointer-events-none absolute -end-40 top-10 -z-10 h-[46rem] w-[46rem] opacity-60" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
          <div>
            <Reveal>
              <Eyebrow tone="dark">{ar ? 'استشارات الأيزو · التميّز المؤسسي · التحول الرقمي' : 'ISO consulting · Business excellence · Digital transformation'}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-7 font-display text-[2.5rem] font-extrabold leading-[1.08] text-white sm:text-[3.4rem] lg:text-[4rem] text-balance">
                {ar ? (
                  <>
                    نمكّن الأعمال بـ<span className="text-orange-grad">التميّز والابتكار</span> والتحول الرقمي.
                  </>
                ) : (
                  <>
                    Empowering Businesses Through <span className="text-orange-grad">Excellence, Innovation</span> &amp; Digital Transformation.
                  </>
                )}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl text-pretty">
                {ar
                  ? 'نقود التميّز المؤسسي من خلال أنظمة إدارة معترف بها دولياً، واستشارات مهنية، وحلول رقمية مبتكرة تساعد المؤسسات على النمو والأداء والريادة.'
                  : 'Pioneering business excellence through internationally recognized management systems, professional consulting, and innovative digital solutions that help organizations grow, perform, and lead.'}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap gap-4">
                <CtaLink to="/services">{ar ? 'استكشف خدماتنا' : 'Explore Our Services'}</CtaLink>
                <CtaLink to="/contact" variant="outline-light">
                  {ar ? 'تواصل مع فريقنا' : 'Contact Our Team'}
                </CtaLink>
              </div>
              <ProfileDownload variant="outline-light" className="mt-4 !border-0 !px-0 !py-1 text-[#FFB460] hover:!bg-transparent hover:underline" />
            </Reveal>
          </div>

          {/* Real handover photographs */}
          <div className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-3 sm:gap-4 lg:max-w-none">
            <HeroPhoto src="/projects/medline-iso9001-1.webp" alt={ar ? 'تسليم شهادة ISO 9001 لميدلاين' : 'ISO 9001 certificate handover at Medline'} className="row-span-2 h-full" />
            <HeroPhoto src="/projects/education-centre-2.webp" alt={ar ? 'تسليم شهادة في مركز تعليمي' : 'Certificate handover at an education centre'} className="aspect-[4/4.4]" delay={120} />
            <HeroPhoto src="/projects/panorama-agreement.webp" alt={ar ? 'شراكة مع مطابع بانوراما' : 'Partnership with Panorama Printing Press'} className="aspect-[4/4.4]" delay={220} />
            {/* Phones: the two highlights sit under the photos instead of floating over them */}
            <Reveal delay={320} className="col-span-2 mt-1 grid grid-cols-2 gap-3 sm:hidden">
              <div className="flex items-center gap-2.5 rounded-2xl bg-[#014068] px-3.5 py-3 ring-1 ring-white/10">
                <Award className="h-5 w-5 shrink-0 text-[#FFB460]" aria-hidden="true" />
                <span className="font-display text-sm font-bold leading-tight text-white">{ar ? '+120 شركة' : '120+ companies'}</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#EF8616]" aria-hidden="true" />
                <span className="font-display text-sm font-bold leading-tight text-[#022B47]">{ar ? 'تغطية 90% من معايير ISO' : '90% of ISO standards'}</span>
              </div>
            </Reveal>
            <Reveal delay={420} className="absolute -bottom-8 start-[-1.5rem] hidden sm:block">
              <div className="animate-float flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-2xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FD9D35] text-[#022B47]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[15px] font-bold text-[#022B47]">{ar ? 'تغطية 90% من معايير ISO' : '90% of ISO standards covered'}</span>
                  <span className="block text-xs text-slate-500">{ar ? 'بفريق داخلي من 9 مستشارين' : 'By our in-house team of 9 consultants'}</span>
                </span>
              </div>
            </Reveal>
            <Reveal delay={520} className="absolute -top-20 end-0 hidden sm:block">
              <div className="animate-float-delayed flex items-center gap-3 rounded-2xl bg-[#014068] px-5 py-4 shadow-2xl">
                <Award className="h-5 w-5 text-[#FFB460]" aria-hidden="true" />
                <span className="font-display text-[15px] font-bold text-white">{ar ? '+120 شركة' : '120+ companies'}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <StatsBand />

      {/* ═════════ CLIENTS ═════════ */}
      <section className="py-24 sm:py-32" aria-labelledby="clients-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="mb-5">{ar ? 'بناء الشراكات. تحقيق التميّز.' : 'Building Partnerships. Delivering Excellence.'}</Eyebrow>
            <h2 id="clients-heading" className="font-display text-3xl font-bold leading-[1.15] text-[#022B47] sm:text-4xl lg:text-[2.85rem] text-balance">
              {ar ? 'موثوقون لدى الشركات في مختلف القطاعات' : 'Trusted by Businesses Across Industries'}
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              {ar
                ? 'مصانع ومدارس ومراكز طبية وشركات لوجستيات ومقاولات وخدمات اختارت العمل معنا.'
                : 'Factories, schools, medical centres, logistics, construction and service companies that chose to work with us.'}
            </p>
          </Reveal>
        </div>
        <ClientMarquee className="mt-14" />
        <Reveal className="mt-12 text-center">
          <CtaLink to="/clients" variant="outline-dark">
            {ar ? `تعرّف على عملائنا (${clients.length})` : `Meet our ${clients.length} featured clients`}
          </CtaLink>
        </Reveal>
      </section>

      <CompanyOverview />
      <Divisions />
      <IsoProcess />
      <ReadinessBand />
      <DigitalShowcase />

      {/* ═════════ SUCCESS STORIES ═════════ */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={ar ? 'من أعمالنا' : 'Our work'}
            title={ar ? 'قصص نجاحنا وشراكاتنا مع العملاء' : 'Our Success Stories & Client Partnerships'}
            desc={
              ar
                ? 'لحظات حقيقية من تسليم الشهادات وتوقيع الاتفاقيات والزيارات الميدانية مع عملائنا.'
                : 'Real moments from certificate handovers, agreement signings and site visits with our clients.'
            }
          />
          <div className="mt-14">
            <ProjectGallery featuredOnly showFilters={false} />
          </div>
          <Reveal className="mt-6 text-center">
            <CtaLink to="/projects" variant="navy">
              {ar ? `شاهد جميع الصور (${projects.length})` : `View all ${projects.length} photos`}
            </CtaLink>
          </Reveal>
        </div>
      </section>

      <ThanksLetter />
      <Accreditations tone="mist" />
      <WhyPioneers />
      <ContactBand />
    </Layout>
  );
};

export default Index;
