import React, { useState } from 'react';
import { Mail, MapPin, Phone, MessageCircle, Send, CheckCircle2, Clock, Linkedin, Instagram, Facebook } from 'lucide-react';
import { toast } from 'sonner';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { company, L } from '@/data/company';
import { getQueryParam } from '@/lib/query';
import { serviceGroups, services } from '@/data/services';
import { Reveal } from '@/components/site/primitives';
import { PageHero } from '@/components/site/sections';
import { ProfileDownload } from '@/components/site/profile';
import { track } from '@/lib/analytics';

const empty = { name: '', email: '', phone: '', company: '', service_interest: '', message: '' };
const knownService = (id: string) => (id === 'other' || services.some((s) => s.id === id) ? id : '');

const Field: React.FC<{ label: string; htmlFor: string; children: React.ReactNode; required?: boolean }> = ({ label, htmlFor, children, required }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-[#022B47]">
      {label}
      {required && <span className="text-[#EF8616]"> *</span>}
    </label>
    {children}
  </div>
);

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#022B47] placeholder:text-slate-400 transition-colors focus:border-[#014068] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#014068]/10';

const Contact: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  const [form, setForm] = useState(() => ({ ...empty, service_interest: knownService(getQueryParam('service')) }));
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot, lang }),
      });
      const out = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !out.ok) throw new Error('send failed');
      setSubmitted(true);
      track('generate_lead', { form: 'contact', service: form.service_interest });
      setForm(empty);
    } catch {
      toast.error(ar ? 'تعذّر إرسال الرسالة. جرّب واتساب أو البريد الإلكتروني.' : 'Your message could not be sent. Please try WhatsApp or email.');
    } finally {
      setSubmitting(false);
    }
  };

  const channels = [
    { icon: MessageCircle, label: ar ? 'واتساب' : 'WhatsApp', value: company.phoneDisplay, href: company.whatsappHref, ltr: true, accent: true },
    { icon: Phone, label: ar ? 'الهاتف' : 'Telephone', value: company.phoneDisplay, href: company.phoneHref, ltr: true },
    { icon: MapPin, label: ar ? 'العنوان' : 'Office', value: L(company.address, lang), href: company.mapHref },
  ];

  return (
    <Layout>
      <PageHero
        crumb={ar ? 'تواصل معنا' : 'Contact Us'}
        eyebrow={ar ? 'تواصل معنا' : 'Contact us'}
        title={
          ar ? (
            <>
              لنبدأ <span className="text-orange-grad">الحديث</span>
            </>
          ) : (
            <>
              Let’s start a <span className="text-orange-grad">conversation</span>
            </>
          )
        }
        desc={
          ar
            ? 'سواء كنت تستعد لشهادة أيزو أو تخطط لنظام رقمي، فريقنا جاهز لمساعدتك. نرد عادةً خلال يوم عمل واحد.'
            : 'Whether you are preparing for ISO certification or planning a digital system, our team is ready to help. We usually reply within one business day.'
        }
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:px-8">
          <Reveal className="space-y-4">
            {channels.map(({ icon: Icon, label, value, href, ltr, accent }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="card-lift flex items-center gap-5 rounded-3xl border border-slate-200 bg-white p-6"
              >
                <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${accent ? 'bg-[#25D366] text-white' : 'bg-[#014068] text-white'}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-label text-slate-500">{label}</span>
                  <span className="mt-1 block text-[17px] font-semibold text-[#022B47]" dir={ltr ? 'ltr' : undefined}>
                    {value}
                  </span>
                </span>
              </a>
            ))}
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#014068] text-white">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="block text-xs font-semibold uppercase tracking-label text-slate-500">{ar ? 'البريد الإلكتروني للأقسام' : 'Department emails'}</span>
              </div>
              <ul className="mt-4 divide-y divide-slate-100">
                {company.departments.map((d) => (
                  <li key={d.email}>
                    <a href={`mailto:${d.email}`} className="group flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 py-3">
                      <span className="text-sm text-slate-600">{L(d.name, lang)}</span>
                      <span className="text-[15px] font-semibold text-[#022B47] transition-colors group-hover:text-[#EF8616]" dir="ltr">
                        {d.email}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <span className="block text-xs font-semibold uppercase tracking-label text-slate-500">{ar ? 'تابعنا' : 'Follow us'}</span>
              <div className="mt-4 flex flex-wrap gap-3">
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
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#022B47] transition-colors hover:border-[#014068] hover:bg-[#014068] hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="font-display font-bold text-[#022B47]">{ar ? 'تعرّف علينا أكثر' : 'Get to know us'}</div>
              <p className="mt-1 text-sm text-slate-600">{ar ? 'حمّل الملف التعريفي لرواد الفكر.' : 'Download the Pioneers company profile.'}</p>
              <ProfileDownload variant="navy" className="mt-4 w-full" />
            </div>
            <div className="flex items-center gap-3 rounded-3xl bg-[#F4F7FA] p-6 text-[15px] text-slate-600">
              <Clock className="h-5 w-5 shrink-0 text-[#EF8616]" aria-hidden="true" />
              {ar ? 'نرد على الاستفسارات عادةً خلال يوم عمل واحد.' : 'We usually respond to enquiries within one business day.'}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_30px_80px_-50px_rgba(1,64,104,0.6)] sm:p-10">
              {submitted ? (
                <div className="py-16 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-16 w-16 text-[#25A55F]" aria-hidden="true" />
                  <h2 className="mt-6 font-display text-2xl font-bold text-[#022B47]">{ar ? 'شكراً لتواصلك!' : 'Thank you for reaching out!'}</h2>
                  <p className="mt-3 text-slate-600">{ar ? 'وصلت رسالتك وسيتواصل معك أحد مستشارينا قريباً.' : 'Your message has arrived and one of our consultants will be in touch soon.'}</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 font-semibold text-[#014068] underline-offset-4 hover:underline">
                    {ar ? 'إرسال رسالة أخرى' : 'Send another message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                  {/* Spam trap: hidden from people, often filled in by bots */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </div>
                  <div className="sm:col-span-2">
                    <h2 className="font-display text-2xl font-bold text-[#022B47]">{ar ? 'أرسل لنا رسالة' : 'Send us a message'}</h2>
                  </div>
                  <Field label={ar ? 'الاسم الكامل' : 'Full name'} htmlFor="name" required>
                    <input id="name" required autoComplete="name" value={form.name} onChange={set('name')} className={inputCls} />
                  </Field>
                  <Field label={ar ? 'اسم الشركة' : 'Company'} htmlFor="company">
                    <input id="company" autoComplete="organization" value={form.company} onChange={set('company')} className={inputCls} />
                  </Field>
                  <Field label={ar ? 'البريد الإلكتروني' : 'Email'} htmlFor="email" required>
                    <input id="email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} className={inputCls} />
                  </Field>
                  <Field label={ar ? 'رقم الهاتف' : 'Phone'} htmlFor="phone">
                    <input id="phone" type="tel" autoComplete="tel" dir="ltr" value={form.phone} onChange={set('phone')} className={inputCls} />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label={ar ? 'الخدمة المطلوبة' : 'Service of interest'} htmlFor="service">
                      <select id="service" value={form.service_interest} onChange={set('service_interest')} className={inputCls}>
                        <option value="">{ar ? 'اختر خدمة' : 'Select a service'}</option>
                        {serviceGroups.map((g) => (
                          <optgroup key={g.label.en} label={L(g.label, lang)}>
                            {g.items.map((s) => (
                              <option key={s.id} value={s.id}>
                                {L(s.title, lang)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                        <option value="other">{ar ? 'أخرى' : 'Other'}</option>
                      </select>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label={ar ? 'رسالتك' : 'Message'} htmlFor="message" required>
                      <textarea id="message" required rows={5} value={form.message} onChange={set('message')} className={inputCls} />
                    </Field>
                  </div>
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FD9D35] px-8 py-3.5 font-semibold text-[#022B47] shadow-[0_12px_30px_-12px_rgba(253,157,53,0.9)] transition-all hover:bg-[#FFB460] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      {submitting ? (ar ? 'جارٍ الإرسال…' : 'Sending…') : ar ? 'إرسال الرسالة' : 'Send message'}
                    </button>
                    <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#014068] hover:underline">
                      {ar ? 'تفضّل المحادثة؟ راسلنا على واتساب' : 'Prefer to chat? Message us on WhatsApp'}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
