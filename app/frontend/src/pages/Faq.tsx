import React, { useEffect } from 'react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { faqs } from '@/data/content';
import { PageHero, ContactBand } from '@/components/site/sections';
import { FaqList, ReadinessBand } from '@/components/site/resources';

const Faq: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';

  // FAQ structured data for search engines
  useEffect(() => {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.id = 'faq-jsonld';
    s.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q.en, acceptedAnswer: { '@type': 'Answer', text: f.a.en } })),
    });
    document.head.appendChild(s);
    return () => s.remove();
  }, []);

  return (
    <Layout>
      <PageHero
        crumb={ar ? 'الأسئلة الشائعة' : 'FAQ'}
        eyebrow={ar ? 'الأسئلة الشائعة' : 'Frequently asked questions'}
        title={ar ? <>كل ما تريد معرفته عن <span className="text-orange-grad">شهادات الأيزو</span></> : <>Everything you want to know about <span className="text-orange-grad">ISO certification</span></>}
        desc={ar ? 'إجابات واضحة على أكثر الأسئلة التي تصلنا من الشركات والمصانع والمؤسسات.' : 'Clear answers to the questions we hear most from companies, factories and institutions.'}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <FaqList />
        </div>
      </section>
      <ReadinessBand />
      <ContactBand title={ar ? 'لم تجد إجابتك؟' : 'Didn’t find your answer?'} />
    </Layout>
  );
};

export default Faq;
