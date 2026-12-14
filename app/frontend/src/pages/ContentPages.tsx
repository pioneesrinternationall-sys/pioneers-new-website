import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { client } from '@/lib/api';
import { Clock, ArrowRight, MapPin, Briefcase, Building, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

// ============ INSIGHTS PAGE ============
interface Insight {
  id: number;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  category: string;
  read_time: number;
  is_published: boolean;
  created_at: string;
}

export const Careers: React.FC = () => {
  const { t, lang } = useI18n();
  const { user, login } = useAuth();
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await client.entities.job_listings.query({
        query: { is_active: true },
        sort: '-created_at',
        limit: 20,
      });
      setJobs(response.data?.items || []);
    } catch {
      // Silent fail
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (jobId: number) => {
    if (!user) {
      login();
      return;
    }
    try {
      await client.entities.job_applications.create({
        data: {
          job_listing_id: jobId,
          full_name: user.name || user.email,
          email: user.email,
          status: 'submitted',
        },
      });
      toast.success(lang === 'ar' ? 'تم تقديم طلبك بنجاح!' : 'Application submitted successfully!');
    } catch {
      toast.error(lang === 'ar' ? 'فشل تقديم الطلب' : 'Application failed');
    }
  };

  return (
    <Layout tone="dark">
      <section className="py-24 bg-gradient-to-b from-[#0B3B5C]/50 to-[#022B47]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">{t('careers.title')}</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">{t('careers.subtitle')}</p>
        </div>
      </section>

      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center text-gray-400 py-20">{t('common.loading')}</div>
        ) : (
          <div className="space-y-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-[#0B3B5C]/50 border border-white/5 rounded-2xl p-6 hover:border-[#FD9D35]/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {lang === 'ar' ? job.title_ar || job.title_en : job.title_en}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Building className="w-4 h-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleApply(job.id)}
                    className="bg-[#FD9D35] text-[#022B47] hover:bg-[#FFB460] font-semibold whitespace-nowrap"
                  >
                    {t('careers.apply')}
                  </Button>
                </div>
                {selectedJob?.id === job.id && (
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <p className="text-gray-300 text-sm mb-3">
                      {lang === 'ar' ? job.description_ar || job.description_en : job.description_en}
                    </p>
                    <p className="text-gray-400 text-sm">
                      <strong className="text-white">{lang === 'ar' ? 'المتطلبات:' : 'Requirements:'}</strong>{' '}
                      {lang === 'ar' ? job.requirements_ar || job.requirements_en : job.requirements_en}
                    </p>
                  </div>
                )}
                <button
                  onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
                  className="mt-3 text-[#FD9D35] text-sm hover:underline"
                >
                  {selectedJob?.id === job.id
                    ? (lang === 'ar' ? 'إخفاء التفاصيل' : 'Hide Details')
                    : (lang === 'ar' ? 'عرض التفاصيل' : 'View Details')}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

// ============ CONTACT PAGE ============
