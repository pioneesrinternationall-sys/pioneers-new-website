import React from 'react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { L } from '@/data/company';
import { privacy, terms } from '@/data/content';
import { PageHero } from '@/components/site/sections';

const LegalPage: React.FC<{ kind: 'privacy' | 'terms' }> = ({ kind }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const items = kind === 'privacy' ? privacy : terms;
  const title = kind === 'privacy' ? (ar ? 'سياسة الخصوصية' : 'Privacy Policy') : ar ? 'شروط الاستخدام' : 'Terms of Use';
  return (
    <Layout>
      <PageHero crumb={title} eyebrow={ar ? 'معلومات قانونية' : 'Legal'} title={title} desc={ar ? 'آخر تحديث: 2026' : 'Last updated: 2026'} />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6">
          {items.map((s) => (
            <div key={s.h.en}>
              <h2 className="font-display text-xl font-bold text-[#022B47]">{L(s.h, lang)}</h2>
              <p className="mt-3 text-[17px] leading-[1.8] text-slate-700">{L(s.p, lang)}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export const Privacy: React.FC = () => <LegalPage kind="privacy" />;
export const Terms: React.FC = () => <LegalPage kind="terms" />;
