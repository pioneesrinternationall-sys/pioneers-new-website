import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, Mail, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { company } from '@/data/company';
import { Reveal, Eyebrow, CtaLink, GlobeArcs } from './primitives';
import { track } from '@/lib/analytics';

/** Dark navy page header used on every inner page. */
export const PageHero: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  crumb: string;
  children?: React.ReactNode;
}> = ({ eyebrow, title, desc, crumb, children }) => {
  const { lang } = useI18n();
  return (
    <section className="bg-brand-hero relative isolate overflow-hidden pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div className="grid-lines absolute inset-0 -z-10" />
      <GlobeArcs className="pointer-events-none absolute -end-32 -top-24 -z-10 h-[34rem] w-[34rem] opacity-70" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-slate-400">
            <Link to="/" className="transition-colors hover:text-white">
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
            <span className="text-slate-200">{crumb}</span>
          </nav>
          <Eyebrow tone="dark" className="mb-6">
            {eyebrow}
          </Eyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl text-balance">
            {title}
          </h1>
          {desc && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 text-pretty">{desc}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
};

/** Closing conversion band: contact form, WhatsApp, phone, email. */
export const ContactBand: React.FC<{ title?: React.ReactNode; desc?: React.ReactNode }> = ({ title, desc }) => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <Reveal className="bg-brand-hero relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-14 sm:px-14 sm:py-16">
        <GlobeArcs className="pointer-events-none absolute -bottom-40 -end-24 -z-10 h-[30rem] w-[30rem] opacity-80" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow tone="dark" className="mb-5">
              {ar ? 'تواصل مع فريقنا' : 'Talk to our team'}
            </Eyebrow>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl text-balance">
              {title ?? (ar ? 'جاهزون لنبدأ معك الخطوة التالية.' : 'Ready when you are to take the next step.')}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-slate-300">
              {desc ??
                (ar
                  ? 'أخبرنا عن الشهادة أو النظام الذي تحتاجه، وسيتواصل معك مستشار خلال يوم عمل.'
                  : 'Tell us about the certification or system you need and a consultant will get back to you within one business day.')}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink to="/contact">{ar ? 'تواصل مع فريقنا' : 'Contact Our Team'}</CtaLink>
              <CtaLink to={company.whatsappHref} variant="outline-light" arrow={false}>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {ar ? 'واتساب' : 'WhatsApp'}
              </CtaLink>
            </div>
          </div>
          <div className="grid gap-3">
            <a href={company.phoneHref} onClick={() => track('phone_click', { from: 'contact_band' })} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FD9D35] text-[#022B47]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-label text-slate-400">{ar ? 'اتصل بنا' : 'Call us'}</span>
                <span className="font-semibold text-white" dir="ltr">
                  {company.phoneDisplay}
                </span>
              </span>
            </a>
            <a href={`mailto:${company.email}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#FFB460]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-label text-slate-400">{ar ? 'راسلنا' : 'Email us'}</span>
                <span className="font-semibold text-white">{company.email}</span>
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

/** Floating WhatsApp button shown on every page. */
export const WhatsAppFab: React.FC = () => {
  const { lang } = useI18n();
  return (
    <a
      href={company.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { from: 'floating_button' })}
      aria-label={lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
      className="fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C9 3 3.3 8.7 3.3 15.73c0 2.25.6 4.45 1.72 6.38L3.2 29l7.08-1.79a12.7 12.7 0 0 0 5.76 1.4h.01c7.03 0 12.74-5.7 12.74-12.74C28.79 8.7 23.08 3 16.04 3Zm0 23.3h-.01a10.57 10.57 0 0 1-5.38-1.47l-.39-.23-4.2 1.06 1.12-4.09-.25-.42a10.53 10.53 0 0 1-1.62-5.62c0-5.83 4.75-10.57 10.6-10.57 2.83 0 5.48 1.1 7.48 3.1a10.5 10.5 0 0 1 3.1 7.48c0 5.84-4.75 10.58-10.45 10.76Zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.56-1.58-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.6c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.52 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
};
