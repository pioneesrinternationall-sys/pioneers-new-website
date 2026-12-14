import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import { Menu, X, Globe, Mail, MapPin, Phone, Linkedin, Instagram, Facebook } from 'lucide-react';
import { BrandLogo, CtaLink } from '@/components/site/primitives';
import { WhatsAppFab } from '@/components/site/sections';
import { profileUrl, slogan } from '@/data/profile';
import { Download } from 'lucide-react';
import { track } from '@/lib/analytics';
import { company, L } from '@/data/company';
import { isoStandards, digitalServices, consultingServices } from '@/data/services';

export const useNavLinks = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return [
    { path: '/', label: ar ? 'الرئيسية' : 'Home' },
    { path: '/about', label: ar ? 'من نحن' : 'About Us' },
    { path: '/iso-consulting', label: ar ? 'الأيزو والاستشارات' : 'ISO & Business Consulting' },
    { path: '/digital-solutions', label: ar ? 'الحلول الرقمية' : 'Digital Solutions' },
    { path: '/projects', label: ar ? 'مشاريعنا' : 'Our Projects' },
    { path: '/clients', label: ar ? 'عملاؤنا' : 'Our Clients' },
  ];
};

const Header: React.FC = () => {
  const { lang, setLang } = useI18n();
  const ar = lang === 'ar';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const links = useNavLinks();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (p: string) => (p === '/' ? location.pathname === '/' : location.pathname.startsWith(p));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-white/95 shadow-[0_8px_30px_-18px_rgba(1,64,104,0.45)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-6 transition-all duration-500 ${solid ? 'h-[72px]' : 'h-24'}`}>
          <Link to="/" className="shrink-0" aria-label={L(company.name, lang)}>
            <BrandLogo variant={solid ? 'color' : 'white'} className={`w-auto transition-all duration-500 ${solid ? 'h-12' : 'h-16'}`} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                aria-current={isActive(l.path) ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium transition-colors ${
                  solid
                    ? isActive(l.path)
                      ? 'text-[#014068]'
                      : 'text-slate-600 hover:text-[#014068]'
                    : isActive(l.path)
                      ? 'text-white'
                      : 'text-white/75 hover:text-white'
                }`}
              >
                {l.label}
                {isActive(l.path) && <span className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#FD9D35]" />}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(ar ? 'en' : 'ar')}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                solid ? 'text-[#014068] hover:bg-[#014068]/5' : 'text-white hover:bg-white/10'
              }`}
              aria-label={ar ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              {ar ? 'EN' : 'عربي'}
            </button>
            <CtaLink to="/contact" className="!hidden !px-6 !py-3 !text-sm sm:!inline-flex">
              {ar ? 'تواصل معنا' : 'Contact Us'}
            </CtaLink>
            <button
              onClick={() => setOpen(!open)}
              className={`rounded-full p-2.5 xl:hidden ${solid ? 'text-[#014068] hover:bg-[#014068]/5' : 'text-white hover:bg-white/10'}`}
              aria-label={ar ? 'القائمة' : 'Menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-100 bg-white xl:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-4 py-6 sm:px-6">
            {links.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`flex items-center justify-between border-b border-slate-100 py-4 font-display text-xl font-semibold ${
                  isActive(l.path) ? 'text-[#EF8616]' : 'text-[#022B47]'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-8 grid gap-3">
              <CtaLink to="/contact">{ar ? 'تواصل معنا' : 'Contact Us'}</CtaLink>
              <CtaLink to={company.whatsappHref} variant="outline-dark" arrow={false}>
                {ar ? 'واتساب' : 'WhatsApp'} · <span dir="ltr">{company.phoneDisplay}</span>
              </CtaLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const links = useNavLinks();
  const linkCls = 'text-[15px] text-slate-300 transition-colors hover:text-[#FFB460]';

  return (
    <footer className="bg-[#011D31] text-white">
      <div className="h-1 bg-gradient-to-r from-[#014068] via-[#FD9D35] to-[#014068]" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <BrandLogo variant="white" className="h-16 w-auto" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-slate-400">
              {ar
                ? 'استشارات أعمال وأنظمة إدارة أيزو وحلول رقمية للشركات والمصانع والمؤسسات، من عمّان إلى المنطقة.'
                : 'Business consulting, ISO management systems and digital solutions for companies, factories and institutions — from Amman to the region.'}
            </p>
            <a href={profileUrl} onClick={() => track('profile_download', { from: 'footer' })} download="Pioneers-Company-Profile.pdf" target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FD9D35] px-5 py-2.5 text-sm font-semibold text-[#022B47] hover:bg-[#FFB460]">
              <Download className="h-4 w-4" aria-hidden="true" />
              {ar ? 'الملف التعريفي (PDF)' : 'Company profile (PDF)'}
            </a>
            <div className="mt-6 flex gap-2">
              {[
                { href: company.social.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: company.social.instagram, icon: Instagram, label: 'Instagram' },
                { href: company.social.facebook, icon: Facebook, label: 'Facebook' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[#FD9D35] hover:text-[#FFB460]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-label text-[#FFB460]">{ar ? 'الموقع' : 'Company'}</h3>
            <ul className="space-y-3">
              {links.slice(1).map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className={linkCls}>
                  {ar ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-label text-[#FFB460]">{ar ? 'الخدمات' : 'Services'}</h3>
            <ul className="space-y-3">
              {isoStandards.slice(0, 3).map((s) => (
                <li key={s.id}>
                  <Link to={`/iso-consulting#${s.id}`} className={linkCls}>
                    {s.code} · {L(s.name, lang)}
                  </Link>
                </li>
              ))}
              {consultingServices.slice(0, 2).map((s) => (
                <li key={s.id}>
                  <Link to={`/iso-consulting#${s.id}`} className={linkCls}>
                    {L(s.title, lang)}
                  </Link>
                </li>
              ))}
              {digitalServices.slice(0, 3).map((s) => (
                <li key={s.id}>
                  <Link to={`/digital-solutions#${s.id}`} className={linkCls}>
                    {L(s.title, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-label text-[#FFB460]">{ar ? 'موارد' : 'Resources'}</h3>
            <ul className="space-y-3">
              {[
                { to: '/iso-readiness', l: ar ? 'تقييم الجاهزية للأيزو' : 'ISO readiness check' },
                { to: '/faq', l: ar ? 'الأسئلة الشائعة' : 'FAQ' },
                { to: '/insights', l: ar ? 'المقالات' : 'Insights' },
                { to: '/verify-certificate', l: ar ? 'التحقق من شهادة' : 'Verify a certificate' },
                { to: '/privacy', l: ar ? 'سياسة الخصوصية' : 'Privacy policy' },
                { to: '/terms', l: ar ? 'شروط الاستخدام' : 'Terms of use' },
              ].map((x) => (
                <li key={x.to}>
                  <Link to={x.to} className={linkCls}>
                    {x.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-label text-[#FFB460]">{ar ? 'تواصل' : 'Contact'}</h3>
            <ul className="space-y-4 text-[15px] text-slate-300">
              <li>
                <a href={company.mapHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#FD9D35]" aria-hidden="true" />
                  {L(company.address, lang)}
                </a>
              </li>
              <li>
                <a href={company.phoneHref} className="flex gap-3 hover:text-white">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[#FD9D35]" aria-hidden="true" />
                  <span dir="ltr">{company.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex gap-3 hover:text-white">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#FD9D35]" aria-hidden="true" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {L(company.name, lang)}. {ar ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <p>{L(slogan, lang)}</p>
        </div>
        <p className="mt-6 max-w-4xl text-xs leading-relaxed text-slate-500">
          {ar
            ? 'لا تُصدر رواد الفكر الدولية شهادات أنظمة الإدارة؛ إذ تصدر جميع شهادات الأيزو حصرياً عن جهات منح مستقلة ومعتمدة.'
            : 'Pioneers International does not issue management-system certificates; all ISO certificates are issued exclusively by independent accredited certification bodies.'}
        </p>
      </div>
    </footer>
  );
};

interface LayoutProps {
  children: React.ReactNode;
  /** 'dark' gives older pages a navy canvas so their light text stays readable. */
  tone?: 'light' | 'dark';
  /** Kept for backwards compatibility with older pages. */
  bleed?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, tone = 'light' }) => (
  <div className={`min-h-screen overflow-x-clip ${tone === 'dark' ? 'bg-[#022B47] text-white' : 'bg-white'}`}>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[#014068]"
    >
      Skip to content
    </a>
    <Header />
    <main id="main" className={tone === 'dark' ? 'pt-24' : ''}>
      {children}
    </main>
    <Footer />
    <WhatsAppFab />
  </div>
);

export default Layout;
