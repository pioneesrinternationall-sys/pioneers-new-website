import React from 'react';
import { FileSearch, Globe2, Building2, ShieldCheck, ExternalLink } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { PageHero, ContactBand } from '@/components/site/sections';
import { Reveal } from '@/components/site/primitives';
import { DisclaimerNote } from '@/components/site/profile';

const Verify: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const steps = [
    { icon: FileSearch, t: ar ? 'اقرأ بيانات الشهادة' : 'Read the certificate details', d: ar ? 'اسم جهة المنح، ورقم الشهادة، والمعيار، والنطاق، وتواريخ الإصدار والانتهاء، وشعار جهة الاعتماد.' : 'Certification body name, certificate number, standard, scope, issue and expiry dates, and the accreditation body logo.' },
    { icon: Globe2, t: ar ? 'ابحث في IAF CertSearch' : 'Search IAF CertSearch', d: ar ? 'قاعدة البيانات العالمية للشهادات المعتمدة التابعة للمنتدى الدولي للاعتماد. ابحث باسم المؤسسة أو رقم الشهادة.' : 'The International Accreditation Forum’s global database of accredited certificates. Search by organisation name or certificate number.' },
    { icon: Building2, t: ar ? 'تحقق لدى جهة المنح' : 'Check with the certification body', d: ar ? 'معظم جهات المنح توفر صفحة تحقق على موقعها، أو تؤكد صلاحية الشهادة عند مراسلتها.' : 'Most certification bodies offer a verification page on their website or will confirm validity by email.' },
    { icon: ShieldCheck, t: ar ? 'تأكد من اعتماد الجهة' : 'Confirm the body is accredited', d: ar ? 'تأكد أن جهة المنح معتمدة من جهة اعتماد عضو في IAF، فهذا ما يمنح الشهادة الاعتراف الدولي.' : 'Make sure the certification body is accredited by an IAF-member accreditation body — that is what gives the certificate international recognition.' },
  ];
  const links = [
    { href: 'https://www.iafcertsearch.org/', t: 'IAF CertSearch', d: ar ? 'قاعدة الشهادات المعتمدة العالمية' : 'Global database of accredited certificates' },
    { href: 'https://www.tuvuk.com/', t: 'TUV for Quality Management', d: ar ? 'جهة شريكة، كما هو مطبوع على شهاداتها' : 'Partner body, as printed on its certificates' },
    { href: 'https://www.arscert.com/', t: 'Ars Assessment', d: ar ? 'جهة شريكة، كما هو مطبوع على شهاداتها' : 'Partner body, as printed on its certificates' },
  ];
  return (
    <Layout>
      <PageHero
        crumb={ar ? 'التحقق من شهادة' : 'Verify a certificate'}
        eyebrow={ar ? 'التحقق من الشهادات' : 'Certificate verification'}
        title={ar ? <>كيف تتحقق من <span className="text-orange-grad">صحة شهادة أيزو</span></> : <>How to verify <span className="text-orange-grad">an ISO certificate</span></>}
        desc={ar ? 'أربع خطوات بسيطة للتأكد من أن الشهادة صادرة عن جهة معتمدة وما زالت سارية.' : 'Four simple steps to confirm a certificate was issued by an accredited body and is still valid.'}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal as="li" key={i} delay={i * 80} className="rounded-3xl border border-slate-200 bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#014068] text-white"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="font-display text-4xl font-extrabold text-[#FD9D35]/25">0{i + 1}</span>
                  </div>
                  <h2 className="mt-6 font-display text-lg font-bold text-[#022B47]">{s.t}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.d}</p>
                </Reveal>
              );
            })}
          </ol>
          <Reveal className="mt-12">
            <h2 className="font-display text-2xl font-bold text-[#022B47]">{ar ? 'روابط مفيدة' : 'Useful links'}</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="card-lift flex h-full items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6">
                    <span>
                      <span className="block font-display font-bold text-[#014068]">{l.t}</span>
                      <span className="mt-1 block text-sm text-slate-600">{l.d}</span>
                    </span>
                    <ExternalLink className="h-5 w-5 shrink-0 text-[#FD9D35]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <DisclaimerNote className="mt-10" />
        </div>
      </section>
      <ContactBand title={ar ? 'تحتاج مساعدة في التحقق؟' : 'Need help verifying a certificate?'} desc={ar ? 'أرسل لنا صورة الشهادة وسنساعدك في معرفة جهة المنح وطريقة التحقق.' : 'Send us a copy of the certificate and we will help you identify the issuing body and how to verify it.'} />
    </Layout>
  );
};

export default Verify;
