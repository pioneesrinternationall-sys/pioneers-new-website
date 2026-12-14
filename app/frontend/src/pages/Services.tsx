import React from 'react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { PageHero, ContactBand } from '@/components/site/sections';
import { Divisions, DigitalShowcase } from '@/components/site/blocks';
import { ConsultingServicesGrid, ExpertNetwork, Industries } from '@/components/site/more';

const Services: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <Layout>
      <PageHero
        crumb={ar ? 'خدماتنا' : 'Our Services'}
        eyebrow={ar ? 'خدماتنا' : 'Our services'}
        title={
          ar ? (
            <>
              كل ما تحتاجه مؤسستك لتتميّز، <span className="text-orange-grad">من شريك واحد</span>
            </>
          ) : (
            <>
              Everything your organisation needs to excel, <span className="text-orange-grad">from one partner</span>
            </>
          )
        }
        desc={
          ar
            ? 'قسمان يعملان معاً: استشارات الأعمال وأنظمة إدارة الأيزو، والحلول الرقمية والخدمات التقنية، مدعومان بشبكة من المستشارين المعتمدين.'
            : 'Two divisions working as one — business consulting & ISO management systems, and digital solutions & technology services — backed by a network of accredited consultants.'
        }
      />
      <Divisions />
      <ConsultingServicesGrid tone="mist" />
      <ExpertNetwork />
      <DigitalShowcase />
      <Industries />
      <ContactBand />
    </Layout>
  );
};

export default Services;
