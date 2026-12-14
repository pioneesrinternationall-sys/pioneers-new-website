import React from 'react';
import { Factory, UtensilsCrossed, GraduationCap, HeartPulse, HardHat, Truck, Briefcase, Landmark } from 'lucide-react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { clients, clientSectors } from '@/data/clients';
import { Reveal } from '@/components/site/primitives';
import { PageHero, ContactBand } from '@/components/site/sections';
import ClientMarquee, { LogoTile } from '@/components/site/ClientMarquee';
import { SuccessPartners } from '@/components/site/more';
import { CertifiedClients, ThanksLetter } from '@/components/site/profile';

const icons: Record<string, React.ElementType> = {
  industry: Factory,
  food: UtensilsCrossed,
  education: GraduationCap,
  healthcare: HeartPulse,
  construction: HardHat,
  logistics: Truck,
  business: Briefcase,
  government: Landmark,
};

const Clients: React.FC = () => {
  const { lang } = useI18n();
  const ar = lang === 'ar';
  return (
    <Layout>
      <PageHero
        crumb={ar ? 'عملاؤنا' : 'Our Clients'}
        eyebrow={ar ? 'بناء الشراكات. تحقيق التميّز.' : 'Building Partnerships. Delivering Excellence.'}
        title={
          ar ? (
            <>
              موثوقون لدى الشركات <span className="text-orange-grad">في مختلف القطاعات</span>
            </>
          ) : (
            <>
              Trusted by Businesses <span className="text-orange-grad">Across Industries</span>
            </>
          )
        }
        desc={
          ar
            ? 'نعتز بكل مؤسسة اختارت العمل معنا، من المصانع والمدارس إلى المراكز الطبية وشركات اللوجستيات والمقاولات.'
            : 'We are proud of every organisation that chose to work with us — from factories and schools to medical centres, logistics and construction companies.'
        }
      />

      <section className="py-16">
        <ClientMarquee />
      </section>

      <CertifiedClients />
      <ThanksLetter />

      <section className="pb-12 pt-12">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {clientSectors.map((sec) => {
            const Icon = icons[sec.id] ?? Briefcase;
            const list = sec.slugs.map((s) => clients.find((c) => c.slug === s)).filter(Boolean) as typeof clients;
            return (
              <Reveal key={sec.id} as="section" className="grid gap-8 lg:grid-cols-[18rem_1fr]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#014068] text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold text-[#022B47]">{ar ? sec.ar : sec.en}</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {list.length} {ar ? 'عميل' : list.length === 1 ? 'client' : 'clients'}
                  </p>
                </div>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {list.map((c) => (
                    <li key={c.slug}>
                      <LogoTile c={c} color className="h-28 w-full" />
                      <p className="mt-2 text-center text-[13px] leading-snug text-slate-500">{ar ? c.ar : c.en}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </section>

      <SuccessPartners />
      <ContactBand title={ar ? 'انضم إلى عملائنا.' : 'Join our clients.'} />
    </Layout>
  );
};

export default Clients;
