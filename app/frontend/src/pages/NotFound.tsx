import React from 'react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { PageHero } from '@/components/site/sections';
import { CtaLink } from '@/components/site/primitives';

const NotFound: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <Layout>
      <PageHero
        crumb="404"
        eyebrow="404"
        title={ar ? 'الصفحة غير موجودة' : 'Page not found'}
        desc={ar ? 'ربما تغيّر عنوان الصفحة. يمكنك العودة إلى الرئيسية أو التواصل معنا.' : 'The page may have moved. Head back home or get in touch with our team.'}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <CtaLink to="/">{ar ? 'الصفحة الرئيسية' : 'Back to home'}</CtaLink>
          <CtaLink to="/contact" variant="outline-light">
            {ar ? 'تواصل معنا' : 'Contact us'}
          </CtaLink>
        </div>
      </PageHero>
    </Layout>
  );
};

export default NotFound;
