import React from 'react';
import { Target, Eye } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { vision, mission, slogan, promise } from '@/data/profile';
import { Reveal, CtaLink } from '@/components/site/primitives';
import { PageHero, ContactBand } from '@/components/site/sections';
import { WhyPioneers } from '@/components/site/blocks';
import { Industries, ExpertNetwork } from '@/components/site/more';
import {
  CompanyStory,
  FounderStory,
  CoreValues,
  GrowthTimeline,
  Methodology,
  Accreditations,
  CsrAndInsights,
  PromiseBand,
  ProfileDownload,
} from '@/components/site/profile';
import { TeamSection } from '@/components/site/resources';
import { VideoStrip } from '@/components/site/VideoBits';

const About: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';

  return (
    <Layout>
      <PageHero
        crumb={ar ? 'من نحن' : 'About Us'}
        eyebrow={ar ? 'من نحن' : 'About Pioneers'}
        title={
          ar ? (
            <>
              نحن <span className="text-orange-grad">شريكك للنجاح</span>
            </>
          ) : (
            <>
              We are your <span className="text-orange-grad">partner for success</span>
            </>
          )
        }
        desc={L(slogan, lang)}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <CtaLink to="/contact">{ar ? 'تواصل معنا' : 'Contact Us'}</CtaLink>
          <ProfileDownload variant="outline-light" />
        </div>
      </PageHero>

      <CompanyStory />
      <FounderStory />
      <TeamSection />
      <VideoStrip
        ids={['choose-consultant', 'exhibition']}
        tone="mist"
        eyebrow={{ en: 'In Dr. Wael’s words', ar: 'بكلمات د. وائل' }}
        title={{ en: 'How we think, and where you’ve seen us', ar: 'كيف بنفكّر، ووين شفتونا' }}
      />

      {/* Vision & mission */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="rounded-[2rem] border border-slate-200 bg-white p-10">
            <Eye className="h-9 w-9 text-[#FD9D35]" aria-hidden="true" />
            <h2 className="mt-5 font-display text-3xl font-bold text-[#022B47]">{ar ? 'رؤيتنا' : 'Our Vision'}</h2>
            <p className="mt-4 text-xl leading-relaxed text-slate-700">{L(vision, lang)}</p>
          </Reveal>
          <Reveal delay={100} className="bg-brand-hero rounded-[2rem] p-10 text-white">
            <Target className="h-9 w-9 text-[#FFB460]" aria-hidden="true" />
            <h2 className="mt-5 font-display text-3xl font-bold">{ar ? 'رسالتنا' : 'Our Mission'}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{L(mission, lang)}</p>
          </Reveal>
        </div>
      </section>

      <CoreValues />
      <GrowthTimeline />
      <Methodology />
      <Accreditations tone="mist" />
      <Industries />
      <ExpertNetwork />
      <CsrAndInsights />
      <WhyPioneers />
      <PromiseBand text={L(promise, lang)} />
      <ContactBand />
    </Layout>
  );
};

export default About;
