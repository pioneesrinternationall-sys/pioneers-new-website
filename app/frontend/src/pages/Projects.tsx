import React from 'react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { PageHero, ContactBand } from '@/components/site/sections';
import ProjectGallery from '@/components/site/ProjectGallery';
import { CertificationAnnouncements } from '@/components/site/more';
import { CaseStudies } from '@/components/site/profile';

const Projects: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <Layout>
      <PageHero
        crumb={ar ? 'مشاريعنا' : 'Our Projects'}
        eyebrow={ar ? 'مشاريعنا' : 'Our projects'}
        title={
          ar ? (
            <>
              قصص نجاحنا <span className="text-orange-grad">وشراكاتنا مع العملاء</span>
            </>
          ) : (
            <>
              Our Success Stories <span className="text-orange-grad">&amp; Client Partnerships</span>
            </>
          )
        }
        desc={
          ar
            ? 'صور حقيقية من تسليم شهادات الأيزو، وتوقيع الاتفاقيات، والاجتماعات، والزيارات الميدانية والفعاليات.'
            : 'Real photographs from ISO certificate handovers, agreement signings, client meetings, site visits and events.'
        }
      />
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectGallery />
        </div>
      </section>
      <CaseStudies />
      <CertificationAnnouncements />
      <ContactBand
        title={ar ? 'لنصنع قصة النجاح التالية معاً.' : 'Let’s create the next success story together.'}
      />
    </Layout>
  );
};

export default Projects;
