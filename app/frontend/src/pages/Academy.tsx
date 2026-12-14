import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/contexts/AuthContext';
import { client } from '@/lib/api';
import { Clock, Users, BarChart3, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const ACADEMY_IMG = 'https://mgx-backend-cdn.metadl.com/generate/images/1346505/2026-06-15/qtfnruqcaiba/academy-training-session.png';

interface Course {
  id: number;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  category: string;
  duration: string;
  level: string;
  price: number;
  instructor: string;
  is_published: boolean;
}

const Academy: React.FC = () => {
  const { t, lang } = useI18n();
  const { user, login } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([]);
  const [enrollingId, setEnrollingId] = useState<number | null>(null);

  useEffect(() => {
    fetchCourses();
    if (user) fetchEnrollments();
  }, [user]);

  const fetchCourses = async () => {
    try {
      const response = await client.entities.courses.query({
        query: { is_published: true },
        sort: '-created_at',
        limit: 20,
      });
      setCourses(response.data?.items || []);
    } catch {
      // Silent fail for public data
    } finally {
      setLoading(false);
    }
  };

  const fetchEnrollments = async () => {
    try {
      const response = await client.entities.course_enrollments.query({
        query: {},
        limit: 50,
      });
      const ids = (response.data?.items || []).map((e: { course_id: number }) => e.course_id);
      setEnrolledCourses(ids);
    } catch {
      // Silent fail
    }
  };

  const handleEnroll = async (courseId: number) => {
    if (!user) {
      login();
      return;
    }
    setEnrollingId(courseId);
    try {
      await client.entities.course_enrollments.create({
        data: { course_id: courseId, status: 'enrolled', progress: 0 },
      });
      setEnrolledCourses([...enrolledCourses, courseId]);
      toast.success(lang === 'ar' ? 'تم التسجيل بنجاح!' : 'Successfully enrolled!');
    } catch {
      toast.error(lang === 'ar' ? 'فشل التسجيل' : 'Enrollment failed');
    } finally {
      setEnrollingId(null);
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-500/10 text-green-400';
      case 'intermediate': return 'bg-yellow-500/10 text-yellow-400';
      case 'advanced': return 'bg-red-500/10 text-red-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <Layout tone="dark">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src={ACADEMY_IMG} alt="Academy" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#022B47]/80 to-[#022B47]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">{t('academy.title')}</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">{t('academy.subtitle')}</p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center text-gray-400 py-20">{t('common.loading')}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => {
              const isEnrolled = enrolledCourses.includes(course.id);
              return (
                <div key={course.id} className="bg-[#0B3B5C]/50 border border-white/5 rounded-2xl overflow-hidden hover:border-[#FD9D35]/30 transition-all duration-300">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs bg-[#FD9D35]/10 text-[#FD9D35] px-3 py-1 rounded-full font-medium">
                        {course.category}
                      </span>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${getLevelColor(course.level)}`}>
                        {course.level}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">
                      {lang === 'ar' ? course.title_ar || course.title_en : course.title_en}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                      {lang === 'ar' ? course.description_ar || course.description_en : course.description_en}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>{course.instructor}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <span className="text-[#FD9D35] font-bold text-lg">${course.price}</span>
                      {isEnrolled ? (
                        <Button size="sm" disabled className="bg-green-600/20 text-green-400 border-green-500/30">
                          {t('academy.enrolled')}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleEnroll(course.id)}
                          disabled={enrollingId === course.id}
                          className="bg-[#FD9D35] text-[#022B47] hover:bg-[#FFB460] font-semibold"
                        >
                          {enrollingId === course.id
                            ? '...'
                            : user
                              ? t('academy.enroll')
                              : t('academy.loginRequired')}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Academy;